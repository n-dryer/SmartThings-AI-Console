import React from 'react';
import type { CommandStep } from '../../schemas';
import { ControlCard } from './ControlCard';

interface BrightnessControlProps {
    status: any;
    onDebouncedExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
}

export const BrightnessControl: React.FC<BrightnessControlProps> = ({ status, onDebouncedExecute, executingCmd }) => {
    return (
        <ControlCard title="Brightness">
            <input
                type="range"
                min="0"
                max="100"
                aria-label="Brightness"
                defaultValue={status?.switchLevel?.level?.value || 50}
                disabled={!!executingCmd}
                onChange={(e) => onDebouncedExecute('Set Brightness', [{component: 'main', capability: 'switchLevel', command: 'setLevel', arguments: [parseInt(e.currentTarget.value)]}] as CommandStep[])}
                className="w-full h-2 bg-dark-navy rounded-lg appearance-none cursor-pointer accent-accent-blue"
            />
             <p className="text-sm text-muted">Current: <span className="font-bold text-text-cream">{status?.switchLevel?.level?.value || 'N/A'}%</span></p>
        </ControlCard>
    );
};
