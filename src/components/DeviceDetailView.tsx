import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Device, DynamicControl } from '../types';
import type { CommandStep } from '../schemas';
import * as smartThings from '../services/smartThings';
import { getDynamicControls } from '../services/dynamicControlService';
import { CommandDiscoveryModal } from './CommandDiscoveryModal';
// FIX: Corrected icon import path to point to the index file within the icons directory.
import { CheckCircleIcon, XCircleIcon, LoaderIcon } from './icons/index';

import { PowerControl } from './deviceControls/PowerControl';
import { BrightnessControl } from './deviceControls/BrightnessControl';
import { VolumeControl } from './deviceControls/VolumeControl';
import { MuteControl } from './deviceControls/MuteControl';
import { InputSourceControl } from './deviceControls/InputSourceControl';
import { TvChannelControl } from './deviceControls/TvChannelControl';
import { MediaPlaybackControl } from './deviceControls/MediaPlaybackControl';
import { ThermostatModeControl } from './deviceControls/ThermostatModeControl';
import { TemperatureControl } from './deviceControls/TemperatureControl';
import { ColorTemperatureControl } from './deviceControls/ColorTemperatureControl';
import { ColorControl } from './deviceControls/ColorControl';
import { DynamicControls } from './deviceControls/DynamicControls';


interface DeviceDetailViewProps {
    device: Device;
}

type Feedback = {
    type: 'success' | 'error';
    message: string;
} | null;

export const DeviceDetailView: React.FC<DeviceDetailViewProps> = ({ device }) => {
    const [status, setStatus] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [feedback, setFeedback] = useState<Feedback>(null);
    const [executingCmd, setExecutingCmd] = useState<string | null>(null);
    
    const [dynamicControls, setDynamicControls] = useState<DynamicControl[]>([]);
    const [isDiscoveryModalOpen, setDiscoveryModalOpen] = useState(false);

    const fetchStatus = useCallback(async () => {
        setIsLoading(true);
        setFeedback(null);
        try {
            const rawStatus = await smartThings.getRawDeviceStatus(device.id);
            setStatus(rawStatus);
        } catch (error) {
            setFeedback({ type: 'error', message: 'Failed to fetch device status.' });
        } finally {
            setIsLoading(false);
        }
    }, [device.id]);

    const loadDynamicControls = useCallback(() => {
        setDynamicControls(getDynamicControls(device.id));
    }, [device.id]);

    useEffect(() => {
        fetchStatus();
        loadDynamicControls();
    }, [fetchStatus, loadDynamicControls]);

    useEffect(() => {
        if (feedback) {
            const timer = setTimeout(() => setFeedback(null), 4000);
            return () => clearTimeout(timer);
        }
    }, [feedback]);

    const handleExecute = useCallback(async (commandName: string, commands: CommandStep[]) => {
        setExecutingCmd(commandName);
        setFeedback(null);
        
        const result = await smartThings.executeCommands(device.id, commands);

        if (result.success) {
            setFeedback({ type: 'success', message: `Command '${commandName}' executed successfully!` });
            setTimeout(fetchStatus, 1000);
        } else if (result.success === false) {
            setFeedback({ type: 'error', message: result.error.message || 'Failed to execute command.' });
        }
        
        setExecutingCmd(null);
    }, [device.id, fetchStatus]);
    
    const debounceTimeoutRef = useRef<number | null>(null);
    const handleDebouncedExecute = useCallback((commandName: string, commands: CommandStep[]) => {
        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
        }
        debounceTimeoutRef.current = window.setTimeout(() => {
            handleExecute(commandName, commands);
        }, 400);
    }, [handleExecute]);

    const onDynamicControlChange = () => {
        loadDynamicControls();
    };
    
    const handleControlSaved = () => {
        setDiscoveryModalOpen(false);
        loadDynamicControls();
        setFeedback({ type: 'success', message: 'Custom control saved successfully!' });
    };

    const hasCapability = (capId: string) => device.capabilities.some(c => c.id === capId);

    const renderFeedback = () => {
        if (!feedback) return <div className="h-6 mb-4"></div>;
        const isError = feedback.type === 'error';
        return (
            <div className={`flex items-center text-sm p-2 rounded-md mb-4 ${isError ? 'bg-red-900/50 text-red-300' : 'bg-green-900/50 text-green-300'}`}>
                {isError ? <XCircleIcon className="w-5 h-5 mr-2" /> : <CheckCircleIcon className="w-5 h-5 mr-2" />}
                {feedback.message}
            </div>
        );
    };

    const renderControls = () => {
        if (isLoading) return <p className="text-muted">Loading device controls...</p>;
        if (!status) return <p className="text-red-400">Could not load device status. Controls are unavailable.</p>;

        const mainStatus = status.components?.main;

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <DynamicControls
                    controls={dynamicControls}
                    executingCmd={executingCmd}
                    onExecute={handleExecute}
                    onDelete={onDynamicControlChange}
                    onOpenDiscovery={() => setDiscoveryModalOpen(true)}
                />
                {hasCapability('switch') && <PowerControl status={mainStatus} onExecute={handleExecute} executingCmd={executingCmd} />}
                {hasCapability('mediaInputSource') && <InputSourceControl status={mainStatus} onExecute={handleExecute} executingCmd={executingCmd} />}
                {hasCapability('tvChannel') && <TvChannelControl status={mainStatus} onExecute={handleExecute} executingCmd={executingCmd} />}
                {hasCapability('mediaPlayback') && <MediaPlaybackControl status={mainStatus} onExecute={handleExecute} executingCmd={executingCmd} />}
                {hasCapability('thermostatMode') && <ThermostatModeControl status={mainStatus} onExecute={handleExecute} executingCmd={executingCmd} />}
                {(hasCapability('thermostatCoolingSetpoint') || hasCapability('thermostatHeatingSetpoint')) && (
                    <TemperatureControl status={mainStatus} onExecute={handleExecute} executingCmd={executingCmd} hasCooling={hasCapability('thermostatCoolingSetpoint')} hasHeating={hasCapability('thermostatHeatingSetpoint')} />
                )}
                {hasCapability('switchLevel') && <BrightnessControl status={mainStatus} onDebouncedExecute={handleDebouncedExecute} executingCmd={executingCmd} />}
                {hasCapability('audioVolume') && <VolumeControl status={mainStatus} onExecute={handleExecute} onDebouncedExecute={handleDebouncedExecute} executingCmd={executingCmd} />}
                {hasCapability('audioMute') && <MuteControl status={mainStatus} onExecute={handleExecute} executingCmd={executingCmd} />}
                {hasCapability('colorTemperature') && <ColorTemperatureControl status={mainStatus} onDebouncedExecute={handleDebouncedExecute} executingCmd={executingCmd} />}
                {hasCapability('colorControl') && <ColorControl status={mainStatus} onDebouncedExecute={handleDebouncedExecute} executingCmd={executingCmd} />}
            </div>
        );
    }
    
    return (
        <div className="flex-1 p-4 sm:p-6 bg-dark-navy overflow-y-auto">
             {isDiscoveryModalOpen && (
                <CommandDiscoveryModal
                    device={device}
                    onClose={() => setDiscoveryModalOpen(false)}
                    onControlSaved={handleControlSaved}
                />
            )}
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h2 className="text-2xl font-bold text-text-cream">{device.name}</h2>
                    <p className="text-sm text-muted capitalize">{device.type} Device</p>
                </div>
                {executingCmd && (
                    <div className="flex items-center space-x-2 text-sm text-yellow-400 p-2 bg-panel-navy rounded-md">
                        <LoaderIcon className="w-5 h-5 animate-spin" />
                        <span>Executing: {executingCmd}...</span>
                    </div>
                )}
            </div>
            
            {renderFeedback()}
            
            {renderControls()}

        </div>
    );
};