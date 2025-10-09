import React, { useState } from 'react';
import type { Device, DynamicControl } from '../types';
import type { CommandStep } from '../schemas';
import { discoverCommand } from '../services/geminiService';
import { executeCommands } from '../services/smartThings';
import { saveDynamicControl } from '../services/dynamicControlService';
import { LoaderIcon, CheckCircleIcon, XCircleIcon, WandSparklesIcon } from './icons/index';
import { SyntaxHighlight } from './SyntaxHighlight';

interface CommandDiscoveryModalProps {
    device: Device;
    onClose: () => void;
    onControlSaved: () => void;
}

type Stage = 'input' | 'generating' | 'review' | 'testing' | 'save' | 'error';

export const CommandDiscoveryModal: React.FC<CommandDiscoveryModalProps> = ({ device, onClose, onControlSaved }) => {
    const [stage, setStage] = useState<Stage>('input');
    const [userInput, setUserInput] = useState('');
    const [generatedCommands, setGeneratedCommands] = useState<CommandStep[] | null>(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [controlLabel, setControlLabel] = useState('');

    const handleGenerate = async () => {
        if (!userInput.trim()) return;
        setStage('generating');
        setErrorMessage('');
        
        const result = await discoverCommand(userInput, device);

        if (result.success) {
            if (result.data && result.data.length > 0) {
                setGeneratedCommands(result.data);
                setControlLabel(userInput);
                setStage('review');
            } else {
                setErrorMessage('The AI could not determine a valid command. Please try rephrasing.');
                setStage('error');
            }
        } else if (result.success === false) {
            setErrorMessage(result.error.message || 'An unknown error occurred during command generation.');
            setStage('error');
        }
    };

    const handleTest = async () => {
        if (!generatedCommands) return;
        setStage('testing');
        setErrorMessage('');
        
        const result = await executeCommands(device.id, generatedCommands);
        
        if (result.success) {
            setStage('save');
        } else if (result.success === false) {
            setErrorMessage(result.error.message || 'The command failed to execute. The device may not support this action.');
            setStage('error');
        }
    };

    const handleSave = () => {
        if (!generatedCommands || !controlLabel.trim()) return;
        const newControl: DynamicControl = {
            id: `dyn_${device.id}_${Date.now()}`,
            deviceId: device.id,
            commands: generatedCommands,
            uiConfig: {
                type: 'button',
                label: controlLabel.trim(),
            },
            createdAt: Date.now(),
        };
        saveDynamicControl(newControl);
        onControlSaved();
    };

    const renderContent = () => {
        switch (stage) {
            case 'generating':
            case 'testing':
                return (
                    <div className="flex flex-col items-center justify-center p-8 space-y-3">
                        <LoaderIcon className="w-10 h-10 text-accent-blue animate-spin" />
                        <p className="text-lg text-text-cream">{stage === 'generating' ? 'AI is thinking...' : 'Testing command...'}</p>
                        <p className="text-sm text-muted">This may take a moment.</p>
                    </div>
                );

            case 'review':
                return (
                    <div>
                        <h3 className="text-lg font-semibold text-text-cream">Review Generated Command</h3>
                        <p className="text-sm text-muted mb-4">The AI generated the following command(s). Review and test them.</p>
                        <div className="bg-black/40 rounded-lg p-3 max-h-60 overflow-y-auto">
                            <SyntaxHighlight json={generatedCommands!} />
                        </div>
                        <div className="flex justify-end space-x-2 mt-6">
                            <button onClick={() => setStage('input')} className="px-4 py-2 bg-muted/50 hover:bg-muted/70 text-white font-semibold rounded-md transition-colors">Back</button>
                            <button onClick={handleTest} className="px-4 py-2 bg-accent-blue hover:bg-opacity-80 text-dark-navy font-semibold rounded-md transition-colors">Test Command</button>
                        </div>
                    </div>
                );
            
            case 'save':
                 return (
                    <div>
                        <div className="flex items-center text-green-400 mb-4">
                            <CheckCircleIcon className="w-6 h-6 mr-2" />
                            <h3 className="text-lg font-semibold">Test Successful!</h3>
                        </div>
                        <p className="text-sm text-muted mb-4">The command worked. Save it as a new button for easy access.</p>
                        <div>
                            <label htmlFor="control-label" className="block text-sm font-medium text-muted mb-1">Button Label</label>
                            <input
                                id="control-label"
                                type="text"
                                value={controlLabel}
                                onChange={(e) => setControlLabel(e.target.value)}
                                placeholder="e.g., Set movie mode"
                                className="w-full bg-dark-navy text-text-cream border border-muted/30 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-accent-blue"
                            />
                        </div>
                        <div className="flex justify-end space-x-2 mt-6">
                            <button onClick={onClose} className="px-4 py-2 bg-muted/50 hover:bg-muted/70 text-white font-semibold rounded-md transition-colors">Cancel</button>
                            <button onClick={handleSave} className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-md transition-colors">Save Control</button>
                        </div>
                    </div>
                );

            case 'error':
                 return (
                    <div className="text-center">
                        <div className="flex items-center justify-center text-red-400 mb-4">
                            <XCircleIcon className="w-6 h-6 mr-2" />
                            <h3 className="text-lg font-semibold">An Error Occurred</h3>
                        </div>
                        <p className="text-sm bg-red-900/40 text-red-300 rounded-md p-3 mb-4">{errorMessage}</p>
                        <button onClick={() => setStage('input')} className="px-4 py-2 bg-muted/50 hover:bg-muted/70 text-white font-semibold rounded-md transition-colors">Try Again</button>
                    </div>
                );

            case 'input':
            default:
                return (
                    <div>
                        <div className="flex items-center text-accent-blue mb-2">
                            <WandSparklesIcon className="w-6 h-6 mr-2" />
                            <h3 className="text-lg font-semibold">Create a Custom Control with AI</h3>
                        </div>
                        <p className="text-sm text-muted mb-4">Describe an action for your <span className="font-bold text-text-cream">{device.name}</span>. The AI will create a command for it.</p>
                        <div>
                            <label htmlFor="user-input" className="block text-sm font-medium text-muted mb-1">Action</label>
                            <textarea
                                id="user-input"
                                rows={3}
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                placeholder="e.g., Set the picture mode to 'Movie'"
                                className="w-full bg-dark-navy text-text-cream border border-muted/30 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-accent-blue"
                            />
                        </div>
                        <div className="flex justify-end space-x-2 mt-6">
                            <button onClick={onClose} className="px-4 py-2 bg-muted/50 hover:bg-muted/70 text-white font-semibold rounded-md transition-colors">Cancel</button>
                            <button onClick={handleGenerate} disabled={!userInput.trim()} className="px-4 py-2 bg-accent-blue hover:bg-opacity-80 disabled:opacity-50 disabled:cursor-not-allowed text-dark-navy font-semibold rounded-md transition-colors">Generate Command</button>
                        </div>
                    </div>
                );
        }
    }

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose} aria-modal="true" role="dialog">
            <div className="bg-panel-navy rounded-xl shadow-2xl w-full max-w-lg p-6 border border-muted/20" onClick={(e) => e.stopPropagation()}>
                {renderContent()}
            </div>
        </div>
    );
};