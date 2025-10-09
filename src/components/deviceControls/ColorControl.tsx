import React, { useState, useEffect } from 'react';
import type { CommandStep } from '../../schemas';
import { ControlCard } from './ControlCard';

interface ColorControlProps {
    status: any;
    onDebouncedExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
}

export const ColorControl: React.FC<ColorControlProps> = ({ status, onDebouncedExecute, executingCmd }) => {
    const [colorState, setColorState] = useState({ 
        hue: status?.colorControl?.hue?.value || 0, 
        saturation: status?.colorControl?.saturation?.value || 0 
    });

    useEffect(() => {
        setColorState({
            hue: status?.colorControl?.hue?.value || 0,
            saturation: status?.colorControl?.saturation?.value || 0,
        });
    }, [status]);

    return (
        <ControlCard title="Color Control">
            <div>
                <label className="text-sm text-muted">Hue ({colorState.hue})</label>
                <input
                    type="range"
                    min="0"
                    max="100"
                    aria-label="Hue"
                    value={colorState.hue}
                    disabled={!!executingCmd}
                    onChange={(e) => {
                        const newHue = parseInt(e.target.value);
                        setColorState(prev => ({ ...prev, hue: newHue }));
                        onDebouncedExecute('Set Color', [{component: 'main', capability: 'colorControl', command: 'setColor', arguments: [{hue: newHue, saturation: colorState.saturation}]}] as CommandStep[]);
                    }}
                    className="w-full h-2 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-cyan-500 via-blue-500 to-purple-500 rounded-lg appearance-none cursor-pointer"
                />
            </div>
            <div>
                <label className="text-sm text-muted">Saturation ({colorState.saturation})</label>
                <input
                    type="range"
                    min="0"
                    max="100"
                    aria-label="Saturation"
                    value={colorState.saturation}
                    disabled={!!executingCmd}
                    onChange={(e) => {
                        const newSat = parseInt(e.target.value);
                        setColorState(prev => ({ ...prev, saturation: newSat }));
                        onDebouncedExecute('Set Color', [{component: 'main', capability: 'colorControl', command: 'setColor', arguments: [{hue: colorState.hue, saturation: newSat}]}] as CommandStep[]);
                    }}
                    className="w-full h-2 bg-gradient-to-r from-gray-400 to-blue-600 rounded-lg appearance-none cursor-pointer"
                />
            </div>
            <p className="text-sm text-muted">
                Current: 
                Hue <span className="font-bold text-text-cream">{status?.colorControl?.hue?.value ?? 'N/A'}</span>,
                Sat <span className="font-bold text-text-cream">{status?.colorControl?.saturation?.value ?? 'N/A'}</span>
            </p>
        </ControlCard>
    );
};
