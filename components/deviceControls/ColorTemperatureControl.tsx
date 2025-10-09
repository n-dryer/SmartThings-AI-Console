import React from 'react';
import type { CommandStep } from '../../schemas';
import { ControlCard } from './ControlCard';

interface ColorTemperatureControlProps {
    status: any;
    onDebouncedExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
}

export const ColorTemperatureControl: React.FC<ColorTemperatureControlProps> = ({ status, onDebouncedExecute, executingCmd }) => {
    return (
        <ControlCard title="Color Temperature">
            <input
                type="range"
                min="2200"
                max="6500"
                step="100"
                aria-label="Color Temperature"
                defaultValue={status?.colorTemperature?.colorTemperature?.value || 4000}
                disabled={!!executingCmd}
                onChange={(e) => onDebouncedExecute('Set Temp', [{component: 'main', capability: 'colorTemperature', command: 'setColorTemperature', arguments: [parseInt(e.currentTarget.value)]}] as CommandStep[])}
                className="w-full h-2 bg-gradient-to-r from-yellow-300 to-blue-300 rounded-lg appearance-none cursor-pointer accent-accent-blue"
            />
             <p className="text-sm text-muted">Current: <span className="font-bold text-text-cream">{status?.colorTemperature?.colorTemperature?.value || 'N/A'}K</span></p>
        </ControlCard>
    );
};
