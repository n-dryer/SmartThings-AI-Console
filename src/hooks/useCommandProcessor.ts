import { useState, useCallback } from 'react';
import type { Message, DeviceWithStatus, ApiError, CommandExecutorResult } from '../types';
import type { GeneratedToolCall } from '../schemas';
import { generateSmartThingsCommand } from '../services/geminiService';
import { validateToolCallsBatch } from '../services/smartThings';
import { executeGeneratedCommand } from '../services/commandExecutor';

interface UseCommandProcessorProps {
    devices: DeviceWithStatus[];
    hiddenDeviceIds: Set<string>;
    setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
    fetchDevices: () => Promise<void>;
}

export const useCommandProcessor = ({ devices, hiddenDeviceIds, setMessages, fetchDevices }: UseCommandProcessorProps) => {
    const [isLoading, setIsLoading] = useState(false);
    const [generatedCommand, setGeneratedCommand] = useState<GeneratedToolCall[] | null>(null);

    const handleSendCommand = useCallback(async (initialCommand: string) => {
        if (!initialCommand.trim() || isLoading) return;
        setIsLoading(true);
        setGeneratedCommand(null);
        setMessages(prev => [...prev, { sender: 'user', text: initialCommand, isCommand: false }]);

        let currentPrompt = initialCommand;
        let isDone = false;
        const MAX_LOOPS = 5;
        let loopCount = 0;

        while (!isDone && loopCount < MAX_LOOPS) {
            loopCount++;

            const availableDevices = devices.filter(d => !hiddenDeviceIds.has(d.id));
            const generationResult = await generateSmartThingsCommand(currentPrompt, availableDevices);

            if (generationResult.success === false) {
                const errorMessage: Message = { sender: 'ai', text: `Error from AI: ${generationResult.error.message}`, isCommand: false };
                setMessages(prev => [...prev, errorMessage]);
                isDone = true;
                continue;
            }
            
            const toolCalls = generationResult.data;

            if (!toolCalls || toolCalls.length === 0) {
                 if (generationResult.text) {
                     setMessages(prev => [...prev, { sender: 'ai', text: generationResult.text, isCommand: false }]);
                 } else {
                     const noCommandMessage: Message = { sender: 'ai', text: "I couldn't determine any commands for that request. Could you rephrase?", isCommand: false };
                     setMessages(prev => [...prev, noCommandMessage]);
                 }
                isDone = true;
                continue;
            }

            setGeneratedCommand(toolCalls);
            setMessages(prev => [...prev, { sender: 'ai', text: "Okay, here are the commands I'll run:", isCommand: false, toolCalls }]);

            const validationResult = validateToolCallsBatch(toolCalls, availableDevices);
            if (validationResult.success === false) {
                const errorMessages = validationResult.error.map(e => `- ${e.message}`).join('\n');
                const validationErrorMsg: Message = { sender: 'ai', text: `There was a validation error. I cannot proceed:\n${errorMessages}`, isCommand: false };
                setMessages(prev => [...prev, validationErrorMsg]);
                isDone = true;
                continue;
            }

            const executionResults = await Promise.all(
                validationResult.data.map(tc => executeGeneratedCommand(tc))
            );

            const successfulResults = executionResults.filter((r): r is { success: true, data: CommandExecutorResult } => r.success);
            const failedResults = executionResults.filter((r): r is { success: false, error: ApiError } => !r.success);

            let needsFollowUp = false;
            let followUpPrompt = `The user's original request was: "${initialCommand}".\n`;
            const summaryMessages: string[] = [];
            let didPerformAction = false;

            for (const res of successfulResults) {
                if (res.data.type === 'device_list') {
                    needsFollowUp = true;
                    const deviceListStr = res.data.devices.map(d => `${d.name} (ID: ${d.id})`).join('; ') || 'none';
                    followUpPrompt += `I have found these devices: [${deviceListStr}]. Now, fulfill the user's original request using these devices. Generate the final command(s) to complete the task.`;
                } else {
                    summaryMessages.push(res.data.message);
                    didPerformAction = true;
                }
            }
            
            if (failedResults.length > 0) {
                const failedMessages = failedResults.map(r => r.error.message);
                summaryMessages.push(`Some commands failed: ${failedMessages.join(', ')}`);
            }
            
            if (summaryMessages.length > 0) {
                const summary = summaryMessages.join(' ');
                setMessages(prev => [...prev, { sender: 'ai', text: summary.trim(), isCommand: true }]);
            }
            
            if (didPerformAction) {
                fetchDevices();
            }

            if (needsFollowUp) {
                currentPrompt = followUpPrompt;
                setMessages(prev => [...prev, { sender: 'ai', text: "Okay, I've found the devices. Now figuring out the next step...", isCommand: false }]);
            } else {
                isDone = true;
            }
        }
        
        if (loopCount >= MAX_LOOPS) {
            setMessages(prev => [...prev, { sender: 'ai', text: "I seem to be stuck in a loop. Can you rephrase your request?", isCommand: false }]);
        }

        setIsLoading(false);
    }, [isLoading, devices, fetchDevices, hiddenDeviceIds, setMessages]);

    return { isLoading, generatedCommand, handleSendCommand };
};
