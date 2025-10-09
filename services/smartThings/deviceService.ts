import type { Device } from '../../types';
// FIX: Corrected import path for MOCK_DEVICES.
import { MOCK_DEVICES } from '../../data/mockDevices';
import { getHeaders, getCapabilityDefinition } from './api';
import { isApiKeyConfigured } from '../apiKeyService';

const API_BASE_URL = 'https://api.smartthings.com/v1';

const mapDeviceType = (stDevice: any): Device['type'] => {
    const label = (stDevice.label || '').toLowerCase();

    if (label.includes('tv') || label.includes('monitor')) return 'tv';
    if (label.includes('light') || label.includes('lamp')) return 'light';
    if (label.includes('speaker') || label.includes('soundbar')) return 'speaker';
    if (label.includes('thermostat')) return 'thermostat';
    
    if (stDevice.ocf?.ocfDeviceType === 'oic.d.tv') return 'tv';
    if (stDevice.components[0]?.categories[0]?.name === 'Light') return 'light';
    if (stDevice.components[0]?.categories[0]?.name === 'Speaker') return 'speaker';
    if (stDevice.components[0]?.categories[0]?.name === 'Thermostat') return 'thermostat';
    
    return 'other';
}

export const listDevices = async (): Promise<Device[]> => {
    if (!isApiKeyConfigured()) {
        return Promise.resolve(MOCK_DEVICES);
    }
    const response = await fetch(`${API_BASE_URL}/devices`, { headers: getHeaders() });
    if (!response.ok) {
        throw new Error('Failed to fetch SmartThings devices. This could be due to an invalid API key or browser CORS policy restrictions.');
    }
    const data = await response.json();
    return data.items.map((item: any) => ({
        id: item.deviceId,
        name: item.label,
        type: mapDeviceType(item),
        capabilities: item.components[0]?.capabilities.map((c: any) => ({ id: c.id, version: c.version })) || [],
    }));
};

const formatDeviceStatus = (rawStatus: any): string => {
    const main = rawStatus.components?.main;
    if (!main) return 'Status unknown';

    if (main.thermostatMode?.thermostatMode?.value) {
        const mode = main.thermostatMode.thermostatMode.value;
        let status = `Mode: ${mode.charAt(0).toUpperCase() + mode.slice(1)}`;
        if (mode === 'cool' && main.thermostatCoolingSetpoint?.coolingSetpoint?.value) {
            status += `, Cooling to ${main.thermostatCoolingSetpoint.coolingSetpoint.value}°F`;
        }
        if (mode === 'heat' && main.thermostatHeatingSetpoint?.heatingSetpoint?.value) {
            status += `, Heating to ${main.thermostatHeatingSetpoint.heatingSetpoint.value}°F`;
        }
        if (main.temperatureMeasurement?.temperature?.value) {
            status += ` (current: ${main.temperatureMeasurement.temperature.value}°F)`;
        }
        return status;
    }
    
    if (main.switch?.switch?.value) {
        const power = main.switch.switch.value;
        let status = `Power: ${power.charAt(0).toUpperCase() + power.slice(1)}`;
        if (power === 'on') {
            if (main.mediaInputSource?.inputSource?.value) status += `, Input: ${main.mediaInputSource.inputSource.value}`;
            if (main.tvChannel?.tvChannelName?.value) status += `, Ch: ${main.tvChannel.tvChannelName.value}`;
            else if (main.tvChannel?.tvChannel?.value) status += `, Ch: ${main.tvChannel.tvChannel.value}`;
        }
        if (power === 'on' && main.switchLevel?.level?.value !== undefined) status += `, Brightness: ${main.switchLevel.level.value}%`;
        if (power === 'on' && main.colorTemperature?.colorTemperature?.value) status += `, Temp: ${main.colorTemperature.colorTemperature.value}K`;
        return status;
    }

    if (main.audioVolume?.volume?.value !== undefined) {
        const volume = main.audioVolume.volume.value;
        const mute = main.audioMute?.mute?.value === 'muted';
        return `Volume: ${volume}${mute ? ' (Muted)' : ''}`;
    }

    return 'Ready';
};


export const getDeviceStatus = async (deviceId: string): Promise<string> => {
    if (!isApiKeyConfigured()) return "Simulated Status: OK";
    try {
        const data = await getRawDeviceStatus(deviceId);
        if (!data) return 'Status unavailable';
        return formatDeviceStatus(data);
    } catch (error) {
        return 'Error fetching status';
    }
};

export const getRawDeviceStatus = async (deviceId: string): Promise<any> => {
    if (!isApiKeyConfigured()) {
         return {
            components: {
                main: {
                    switch: { switch: { value: 'off' } }, switchLevel: { level: { value: 75, unit: '%' } },
                    audioVolume: { volume: { value: 30, unit: '%' } }, audioMute: { mute: { value: 'unmuted' } },
                    mediaInputSource: { inputSource: { value: 'HDMI1' } }, tvChannel: { tvChannel: { value: '3' }, tvChannelName: { value: 'NBC' } },
                    mediaPlayback: { playbackStatus: { value: 'stopped' } }, colorTemperature: { colorTemperature: { value: 4000, unit: 'K' } },
                    colorControl: { hue: { value: 60, saturation: { value: 70 } } }, thermostatMode: { thermostatMode: { value: 'cool' } },
                    thermostatCoolingSetpoint: { coolingSetpoint: { value: 72, unit: 'F' } }, thermostatHeatingSetpoint: { heatingSetpoint: { value: 68, unit: 'F' } },
                    temperatureMeasurement: { temperature: { value: 74, unit: 'F' } },
                }
            }
        };
    }
    try {
        const response = await fetch(`${API_BASE_URL}/devices/${deviceId}/status`, { headers: getHeaders() });
        if (!response.ok) return null;
        return await response.json();
    } catch (error) {
        console.error(`Error fetching raw status for ${deviceId}:`, error);
        return null;
    }
};

export const getDeviceCommandSchema = async (device: Device): Promise<any> => {
    const commandSchema: Record<string, any> = {};

    const definitions = await Promise.all(
        device.capabilities.map(cap => getCapabilityDefinition(cap.id, cap.version))
    );

    definitions.forEach((definition, index) => {
        if (definition && definition.commands) {
            const capId = device.capabilities[index].id;
            const simplifiedCommands: Record<string, any> = {};
            for (const cmdName in definition.commands) {
                simplifiedCommands[cmdName] = {
                    arguments: definition.commands[cmdName].arguments?.map((arg: any) => ({
                        name: arg.name, schema: arg.schema, optional: arg.optional,
                    })) || [],
                };
            }
            if (Object.keys(simplifiedCommands).length > 0) {
                 commandSchema[capId] = { commands: simplifiedCommands };
            }
        }
    });

    return commandSchema;
};