import React, { useState, useEffect, useCallback } from 'react';
import { 
    getSmartThingsApiKey, 
    setSmartThingsApiKey, 
    getGeminiApiKey, 
    setGeminiApiKey,
    clearAllApiKeys
} from '../services/apiKeyService';
import { validateSmartThingsApiKey } from '../services/smartThings';
import { validateGeminiApiKey } from '../services/geminiService';
import { CheckCircleIcon, XCircleIcon } from './icons/index';
import { ConfirmationModal } from './ConfirmationModal';

type ValidationStatus = 'idle' | 'validating' | 'valid' | 'invalid';

const StatusIndicator: React.FC<{ status: ValidationStatus; type: 'SmartThings' | 'Gemini' }> = ({ status, type }) => {
    switch (status) {
        case 'validating':
            return <p className="text-sm text-yellow-400">Validating...</p>;
        case 'valid':
            return <div className="flex items-center text-sm text-green-400"><CheckCircleIcon className="w-5 h-5 mr-1" /> {type} API Key is valid.</div>;
        case 'invalid':
            return <div className="flex items-center text-sm text-red-400"><XCircleIcon className="w-5 h-5 mr-1" /> {type} API Key is invalid or expired.</div>;
        default:
            return <p className="text-sm text-muted">Enter your key and click validate or save.</p>;
    }
};

export const SettingsPage: React.FC<{ onKeyUpdate: () => void }> = ({ onKeyUpdate }) => {
    const [stKeyInput, setStKeyInput] = useState(getSmartThingsApiKey() || '');
    const [geminiKeyInput, setGeminiKeyInput] = useState(getGeminiApiKey() || '');

    const [stValidationStatus, setStValidationStatus] = useState<ValidationStatus>('idle');
    const [geminiValidationStatus, setGeminiValidationStatus] = useState<ValidationStatus>('idle');
    const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);

    const handleValidate = useCallback(async (type: 'st' | 'gemini') => {
        if (type === 'st') {
            setStValidationStatus('validating');
            const isValid = await validateSmartThingsApiKey(stKeyInput);
            setStValidationStatus(isValid ? 'valid' : 'invalid');
        } else {
            setGeminiValidationStatus('validating');
            const isValid = await validateGeminiApiKey(geminiKeyInput);
            setGeminiValidationStatus(isValid ? 'valid' : 'invalid');
        }
    }, [stKeyInput, geminiKeyInput]);

    const handleSave = async () => {
        // Validate both keys before attempting to save and close.
        setStValidationStatus('validating');
        const isStValid = await validateSmartThingsApiKey(stKeyInput);
        setStValidationStatus(isStValid ? 'valid' : 'invalid');

        setGeminiValidationStatus('validating');
        const isGeminiValid = await validateGeminiApiKey(geminiKeyInput);
        setGeminiValidationStatus(isGeminiValid ? 'valid' : 'invalid');

        if (isStValid && isGeminiValid) {
            setSmartThingsApiKey(stKeyInput);
            setGeminiApiKey(geminiKeyInput);
            onKeyUpdate();
        }
    };
    
    const handleConfirmClearKeys = () => {
        clearAllApiKeys();
        setConfirmModalOpen(false);
        onKeyUpdate(); // This reloads the page, resetting the app to simulation mode
    };

    useEffect(() => {
        const stKey = getSmartThingsApiKey();
        if (stKey) {
            setStValidationStatus('validating');
            validateSmartThingsApiKey(stKey).then(isValid => {
                setStValidationStatus(isValid ? 'valid' : 'invalid');
            });
        }
        const geminiKey = getGeminiApiKey();
        if (geminiKey) {
            setGeminiValidationStatus('validating');
            validateGeminiApiKey(geminiKey).then(isValid => {
                setGeminiValidationStatus(isValid ? 'valid' : 'invalid');
            });
        }
    }, []);

    return (
        <div className="flex-1 p-6 bg-dark-navy overflow-y-auto">
            <h2 className="text-2xl font-bold text-text-cream mb-4">API Key Settings</h2>

            <div className="bg-yellow-900/40 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
                <strong className="font-bold">Security Warning!</strong>
                <span className="block sm:inline ml-2">Your API keys are stored in your browser's local storage. This is not secure for production environments. Do not use this application on a shared or untrusted computer.</span>
            </div>
            
            <div className="bg-panel-navy p-6 rounded-lg shadow-lg mb-6">
                <h3 className="text-lg font-semibold text-accent-blue mb-3">SmartThings API Key</h3>
                <p className="text-sm text-muted mb-4">
                    Generate a Personal Access Token (PAT) from your SmartThings account settings.
                </p>
                <div className="flex items-center space-x-2">
                    <input
                        type="password"
                        value={stKeyInput}
                        onChange={(e) => {
                            setStKeyInput(e.target.value);
                            setStValidationStatus('idle');
                        }}
                        placeholder="Enter your SmartThings PAT"
                        className="flex-grow w-full bg-dark-navy text-text-cream border border-muted/30 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-accent-blue"
                    />
                    <button onClick={() => handleValidate('st')} className="px-4 py-2 bg-muted/50 hover:bg-muted/70 text-white font-semibold rounded-md transition-colors whitespace-nowrap">
                        Validate
                    </button>
                </div>
                 <div className="mt-3 h-5">
                    <StatusIndicator status={stValidationStatus} type="SmartThings" />
                </div>
            </div>

            <div className="bg-panel-navy p-6 rounded-lg shadow-lg mb-6">
                <h3 className="text-lg font-semibold text-accent-blue mb-3">Gemini API Key</h3>
                <p className="text-sm text-muted mb-4">
                    Get your API key from Google AI Studio to enable AI features.
                </p>
                <div className="flex items-center space-x-2">
                    <input
                        type="password"
                        value={geminiKeyInput}
                        onChange={(e) => {
                            setGeminiKeyInput(e.target.value);
                            setGeminiValidationStatus('idle');
                        }}
                        placeholder="Enter your Gemini API Key"
                        className="flex-grow w-full bg-dark-navy text-text-cream border border-muted/30 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-accent-blue"
                    />
                    <button onClick={() => handleValidate('gemini')} className="px-4 py-2 bg-muted/50 hover:bg-muted/70 text-white font-semibold rounded-md transition-colors whitespace-nowrap">
                        Validate
                    </button>
                </div>
                 <div className="mt-3 h-5">
                    <StatusIndicator status={geminiValidationStatus} type="Gemini" />
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <button 
                    onClick={handleSave} 
                    className="px-6 py-2 bg-accent-blue hover:bg-opacity-80 text-dark-navy font-semibold rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={stValidationStatus === 'validating' || geminiValidationStatus === 'validating'}
                >
                    Save & Close
                </button>
            </div>

            <div className="bg-panel-navy p-6 rounded-lg shadow-lg mt-8 border border-red-500/30">
                 <h3 className="text-lg font-semibold text-red-400 mb-3">Danger Zone</h3>
                 <p className="text-sm text-muted mb-4">
                     This action will permanently remove your API keys from this browser's storage. You will need to re-enter them to connect to your devices.
                 </p>
                 <button 
                     onClick={() => setConfirmModalOpen(true)} 
                     className="px-4 py-2 bg-red-600/20 border border-red-500/50 hover:bg-red-600/40 text-red-300 font-semibold rounded-md transition-colors"
                 >
                     Clear Stored API Keys
                 </button>
            </div>
            
            <ConfirmationModal
                isOpen={isConfirmModalOpen}
                onClose={() => setConfirmModalOpen(false)}
                onConfirm={handleConfirmClearKeys}
                title="Confirm API Key Deletion"
            >
                <p>Are you sure you want to clear all stored API keys?</p>
                <p className="mt-2">This will remove them from your browser's storage and cannot be undone.</p>
            </ConfirmationModal>
        </div>
    );
};