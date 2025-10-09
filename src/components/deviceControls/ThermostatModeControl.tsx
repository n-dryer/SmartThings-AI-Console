import React from 'react';
import type { CommandStep } from '../../schemas';
import { ControlCard } from './ControlCard';

interface ThermostatModeControlProps {
    status: any;
    onExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
}

export const ThermostatModeControl: React.FC<ThermostatModeControlProps> = ({ status, onExecute, executingCmd }) => {
    return (
        <ControlCard title="Thermostat Mode">
            <div className="grid grid-cols-2 gap-2">
               {(['cool', 'heat', 'auto', 'off'] as const).map(mode => (
                    <button 
                        key={mode}
                        disabled={!!executingCmd} 
                        onClick={() => onExecute(`Set Mode to ${mode}`, [{component: 'main', capability: 'thermostatMode', command: 'setThermostatMode', arguments: [mode]}] as CommandStep[])} 
                        className="w-full border border-sky-500/50 hover:bg-sky-500/10 disabled:opacity-50 text-sky-400 font-semibold py-2 px-4 rounded-md transition-colors capitalize">
                        {mode}
                    </button>
               ))}
            </div>
            <p className="text-sm text-muted">Current: <span className="font-bold text-text-cream capitalize">{status?.thermostatMode?.thermostatMode?.value || 'N/A'}</span></p>
        </ControlCard>
    );
};
