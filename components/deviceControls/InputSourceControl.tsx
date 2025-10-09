import React, { useState } from 'react';
import type { CommandStep } from '../../schemas';
import { ControlCard } from './ControlCard';

interface InputSourceControlProps {
    status: any;
    onExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
}

export const InputSourceControl: React.FC<InputSourceControlProps> = ({ status, onExecute, executingCmd }) => {
    const [inputSource, setInputSource] = useState('');

    return (
        <ControlCard title="Input Source">
            <div className="flex space-x-2">
                <input
                    type="text"
                    aria-label="Set Input Source"
                    placeholder={status?.mediaInputSource?.inputSource?.value || 'e.g., HDMI1'}
                    value={inputSource}
                    onChange={(e) => setInputSource(e.target.value)}
                    disabled={!!executingCmd}
                    className="w-full bg-dark-navy text-text-cream border border-muted/30 rounded-md py-1.5 px-2 focus:outline-none focus:ring-1 focus:ring-accent-blue transition"
                />
                <button 
                    disabled={!!executingCmd || !inputSource.trim()}
                    onClick={() => onExecute(`Set Input to ${inputSource}`, [{component: 'main', capability: 'mediaInputSource', command: 'setInputSource', arguments: [inputSource]}] as CommandStep[])} 
                    className="px-4 py-1.5 border border-accent-blue/50 hover:bg-accent-blue/10 disabled:opacity-50 disabled:cursor-not-allowed text-accent-blue font-semibold rounded-md transition-colors"
                >
                    Set
                </button>
            </div>
            <p className="text-sm text-muted">Current: <span className="font-bold text-text-cream">{status?.mediaInputSource?.inputSource?.value || 'N/A'}</span></p>
        </ControlCard>
    );
};
