import React, { useState, KeyboardEvent } from 'react';
// FIX: Corrected icon import path to point to the index file within the icons directory.
import { SendIcon } from './icons/index';

interface CommandInputProps {
    onSendCommand: (command: string) => void;
    isLoading: boolean;
}

export const CommandInput: React.FC<CommandInputProps> = ({ onSendCommand, isLoading }) => {
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (input.trim() && !isLoading) {
            onSendCommand(input);
            setInput('');
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="p-4 border-t border-muted/20">
            <div className="relative">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="e.g., Turn on the living room TV"
                    disabled={isLoading}
                    className="w-full bg-transparent text-text-cream placeholder-muted/70 border-b border-muted/30 rounded-none py-2 pl-4 pr-12 focus:outline-none focus:border-accent-blue transition-all"
                    aria-label="Command input"
                />
                <button
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full enabled:hover:bg-accent-blue/20 disabled:cursor-not-allowed transition-colors"
                    aria-label="Send command"
                >
                    <SendIcon className={`w-5 h-5 transition-colors ${input.trim() ? 'text-accent-blue' : 'text-muted'}`} />
                </button>
            </div>
        </div>
    );
};