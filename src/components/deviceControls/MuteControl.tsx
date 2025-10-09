import React from 'react';
import type { CommandStep } from '../../schemas';
import { ControlCard } from './ControlCard';

interface MuteControlProps {
    status: any;
    onExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
}

export const MuteControl: React.FC<MuteControlProps> = ({ status, onExecute, executingCmd }) => {
    return (
        <ControlCard title="Mute Control">
            <div className="flex space-x-2">
                <button 
                    disabled={!!executingCmd} 
                    onClick={() => onExecute('Mute', [{component: 'main', capability: 'audioMute', command: 'mute', arguments: []}] as CommandStep[])} 
                    className="w-full border border-yellow-500/50 hover:bg-yellow-500/10 disabled:opacity-50 text-yellow-400 font-semibold py-2 px-4 rounded-md transition-colors"
                >
                    Mute
                </button>
                <button 
                    disabled={!!executingCmd} 
                    onClick={() => onExecute('Unmute', [{component: 'main', capability: 'audioMute', command: 'unmute', arguments: []}] as CommandStep[])} 
                    className="w-full border border-accent-blue/50 hover:bg-accent-blue/10 disabled:opacity-50 text-accent-blue font-semibold py-2 px-4 rounded-md transition-colors"
                >
                    Unmute
                </button>
            </div>
            <p className="text-sm text-muted">Current: <span className="font-bold text-text-cream capitalize">{status?.audioMute?.mute?.value || 'N/A'}</span></p>
        </ControlCard>
    );
};
