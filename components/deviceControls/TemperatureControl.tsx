import React, { useState, useEffect } from 'react';
import type { CommandStep } from '../../schemas';
import { ControlCard } from './ControlCard';

interface SingleTempControlProps {
    label: string;
    capability: 'thermostatCoolingSetpoint' | 'thermostatHeatingSetpoint';
    status: any;
    executingCmd: string | null;
    onExecute: (name: string, commands: CommandStep[]) => void;
}

const SingleTempControl: React.FC<SingleTempControlProps> = ({ label, capability, status, executingCmd, onExecute }) => {
    const isCooling = capability === 'thermostatCoolingSetpoint';
    const setpointKey = isCooling ? 'coolingSetpoint' : 'heatingSetpoint';
    const command = isCooling ? 'setCoolingSetpoint' : 'setHeatingSetpoint';
    const value = status?.[capability]?.[setpointKey]?.value;
    const unit = status?.[capability]?.[setpointKey]?.unit || '°F';
    const [currentValue, setCurrentValue] = useState(value);

    useEffect(() => {
        if (value !== undefined && value !== null) {
            setCurrentValue(value);
        }
    }, [value]);

    return (
        <div>
            <label htmlFor={`${capability}-input`} className="block text-sm font-medium text-muted mb-1">{label}</label>
            <div className="flex items-center">
                <input
                    id={`${capability}-input`}
                    type="number"
                    value={currentValue ?? ''}
                    onChange={(e) => setCurrentValue(e.target.value)}
                    disabled={!!executingCmd}
                    onBlur={() => onExecute(`Set ${label}`, [{
                        component: 'main',
                        capability: capability,
                        command: command,
                        arguments: [parseInt(String(currentValue))]
                    }] as CommandStep[])}
                    className="w-full bg-dark-navy text-text-cream border border-muted/30 rounded-md py-1.5 px-2 text-center focus:outline-none focus:ring-1 focus:ring-accent-blue transition"
                />
            </div>
            <p className="text-xs text-muted mt-1">Current: <span className="font-bold text-text-cream">{value ?? 'N/A'} {unit}</span></p>
        </div>
    );
};

interface TemperatureControlProps {
    status: any;
    onExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
    hasCooling: boolean;
    hasHeating: boolean;
}

export const TemperatureControl: React.FC<TemperatureControlProps> = ({ status, onExecute, executingCmd, hasCooling, hasHeating }) => (
    <ControlCard title="Temperature Setpoints">
        {hasCooling && (
            <SingleTempControl
                label="Cooling Target"
                capability="thermostatCoolingSetpoint"
                status={status}
                executingCmd={executingCmd}
                onExecute={onExecute}
            />
        )}
        {hasHeating && (
            <SingleTempControl
                label="Heating Target"
                capability="thermostatHeatingSetpoint"
                status={status}
                executingCmd={executingCmd}
                onExecute={onExecute}
            />
        )}
    </ControlCard>
);
