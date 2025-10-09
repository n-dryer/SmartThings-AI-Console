import React from 'react';
import type { CommandStep } from '../../schemas';
import { ControlCard } from './ControlCard';

interface PowerControlProps {
    status: any;
    onExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
}

export const PowerControl: React.FC<PowerControlProps> = ({ status, onExecute, executingCmd }) => {
    return (
        <ControlCard title="Power">
            <div className="flex space-x-2">
                <button 
                    disabled={!!executingCmd} 
                    onClick={() => onExecute('Turn On', [{component: 'main', capability: 'switch', command: 'on', arguments: []}] as CommandStep[])} 
                    className="w-full border border-green-500/50 hover:bg-green-500/10 disabled:opacity-50 text-green-400 font-semibold py-2 px-4 rounded-md transition-colors"
                >
                    On
                </button>
                <button 
                    disabled={!!executingCmd} 
                    onClick={() => onExecute('Turn Off', [{component: 'main', capability: 'switch', command: 'off', arguments: []}] as CommandStep[])} 
                    className="w-full border border-red-500/50 hover:bg-red-500/10 disabled:opacity-50 text-red-400 font-semibold py-2 px-4 rounded-md transition-colors"
                >
                    Off
                </button>
            </div>
            <p className="text-sm text-muted">Current: <span className="font-bold text-text-cream capitalize">{status?.switch?.switch?.value || 'N/A'}</span></p>
        </ControlCard>
    );
};
