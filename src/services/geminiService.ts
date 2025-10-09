// FIX: Import FunctionCallingConfigMode to use the enum value
import { GoogleGenAI, FunctionCallingConfigMode } from '@google/genai';
import { getGeminiApiKey } from './apiKeyService';
import { CommandStepSchema, GeneratedToolCallSchema } from '../schemas';
// FIX: GeneratedToolCall type is exported from schemas.ts, not types.ts
import type { GeneratedToolCall, CommandStep } from '../schemas';
import type { Device, Result } from '../types';
import { ApiError } from '../types';
import { withRetry, isRetryableError, normalizeError } from '../utils/retry';
import { config } from '../../config/config';
import { getDeviceCommandSchema } from './smartThings';
import { SMARTTHINGS_TOOLS } from '../data/smartthingsTools';
import { getSystemInstruction, getDiscoverySystemInstruction } from './promptService';


const filterDevicesByPrompt = (prompt: string, devices: Device[]): Device[] => {
  if (!config.capabilities.preFilterDevices) return devices;
  
  const promptLower = prompt.toLowerCase();
  
  if (promptLower.includes('light') || promptLower.includes('dim') || promptLower.includes('bright')) {
    return devices.filter(d => 
      d.capabilities.some(c => c.id.includes('switch') || c.id.includes('Level') || c.id.includes('color'))
    );
  }
  
  if (promptLower.includes('volume') || promptLower.includes('tv') || promptLower.includes('sound') || promptLower.includes('channel') || promptLower.includes('input')) {
    return devices.filter(d =>
      d.capabilities.some(c => c.id.includes('audio') || c.id.includes('media') || c.id.includes('tv'))
    );
  }
  
  return devices;
};

// Extend the Result type to potentially include a text response
type GenerationResult = Result<GeneratedToolCall[], ApiError> & { text?: string };

export const generateSmartThingsCommand = async (prompt: string, devices: Device[]): Promise<GenerationResult> => {
    const geminiApiKey = getGeminiApiKey();
    if (!geminiApiKey) {
        return { success: false, error: new ApiError('Gemini API Key not configured', 'MISSING_API_KEY', false) };
    }
    const ai = new GoogleGenAI({ apiKey: geminiApiKey });
    const relevantDevices = filterDevicesByPrompt(prompt, devices);

    try {
        const response = await withRetry(
            () => ai.models.generateContent({
                model: config.gemini.model,
                contents: prompt,
                config: {
                    tools: [{ functionDeclarations: SMARTTHINGS_TOOLS }],
                    systemInstruction: getSystemInstruction(relevantDevices),
                    toolConfig: {
                        functionCallingConfig: { 
                            mode: FunctionCallingConfigMode.ANY,
                            allowedFunctionNames: SMARTTHINGS_TOOLS.map(t => t.name)
                        }
                    },
                    temperature: 0,
                },
            }),
            { shouldRetry: isRetryableError }
        );

        const functionCalls = response.functionCalls;
        
        if (!functionCalls || functionCalls.length === 0) {
            // If there are no tool calls, there might be a text response.
            return { success: true, data: [], text: response.text };
        }

        const validatedCalls: GeneratedToolCall[] = [];
        const errors: string[] = [];

        for (const fc of functionCalls) {
            const result = GeneratedToolCallSchema.safeParse(fc);
            if (!result.success) {
                errors.push(`Invalid tool call: ${result.error.message}`);
                continue;
            }
            validatedCalls.push(result.data);
        }

        if (errors.length > 0) {
            console.warn(`Some tool calls were invalid: ${errors.join('; ')}`);
        }

        if (errors.length > 0 && validatedCalls.length === 0) {
            return { success: false, error: new ApiError(`All tool calls invalid: ${errors.join('; ')}`, 'INVALID_TOOL_CALLS', false) };
        }

        return { success: true, data: validatedCalls, text: response.text };

    } catch (error) {
        return { success: false, error: normalizeError(error) };
    }
};

function extractJson(text: string): string | null {
  let cleaned = text.trim();
  
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (fenceMatch && fenceMatch[1]) {
    cleaned = fenceMatch[1].trim();
  }
  
  const arrayStart = cleaned.indexOf('[');
  const objectStart = cleaned.indexOf('{');
  
  if (arrayStart === -1 && objectStart === -1) return null;

  const startIdx = arrayStart !== -1 && (objectStart === -1 || arrayStart < objectStart)
    ? arrayStart
    : objectStart;
    
  if (startIdx === -1) return null;
  
  const isArray = cleaned[startIdx] === '[';
  const endIdx = isArray 
    ? cleaned.lastIndexOf(']')
    : cleaned.lastIndexOf('}');
    
  if (endIdx === -1 || endIdx < startIdx) return null;
  
  return cleaned.substring(startIdx, endIdx + 1);
}

export const discoverCommand = async (prompt: string, device: Device): Promise<Result<CommandStep[], ApiError>> => {
    const geminiApiKey = getGeminiApiKey();
    if (!geminiApiKey) {
        return { success: false, error: new ApiError('API key not configured', 'MISSING_API_KEY', false) };
    }
    const ai = new GoogleGenAI({ apiKey: geminiApiKey });
    const commandSchema = await getDeviceCommandSchema(device);

    try {
        const response = await withRetry(
            () => ai.models.generateContent({
                model: config.gemini.discoveryModel,
                contents: prompt,
                config: {
                    systemInstruction: getDiscoverySystemInstruction(device, commandSchema),
                    responseMimeType: "application/json",
                    temperature: 0.3
                }
            }),
            { maxAttempts: 2 }
        );

        const responseText = response.text;
        if (!responseText) {
            return { success: true, data: [] };
        }

        const jsonStr = extractJson(responseText);
        if (!jsonStr) {
            return { success: false, error: new ApiError('AI returned non-JSON response', 'INVALID_JSON_RESPONSE', true) };
        }

        const parsed = JSON.parse(jsonStr);
        const commands = Array.isArray(parsed) ? parsed : [parsed];
        
        const validatedCommands: CommandStep[] = [];
        for (const cmd of commands) {
            const result = CommandStepSchema.safeParse(cmd);
            if (result.success) {
                validatedCommands.push(result.data);
            } else {
                console.warn('Invalid command step from AI:', result.error);
            }
        }

        return { success: true, data: validatedCommands };

    } catch (error) {
        if (error instanceof SyntaxError) {
            return { success: false, error: new ApiError('AI returned malformed JSON', 'JSON_PARSE_ERROR', true) };
        }
        return { success: false, error: normalizeError(error) };
    }
};

export const validateGeminiApiKey = async (key: string): Promise<boolean> => {
    if (!key || key.includes('REPLACE_WITH')) return false;
    try {
        const ai = new GoogleGenAI({ apiKey: key });
        // Use a prompt that requires actual generation to reliably test the key.
        await ai.models.generateContent({
            model: config.gemini.model,
            contents: 'Tell me a one-sentence joke.',
        });
        return true;
    } catch (error) {
        console.error("Gemini API Key Validation Error:", error);
        return false;
    }
};
