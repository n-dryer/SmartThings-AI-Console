import type { Device, Result } from '../../types';
import { ApiError } from '../../types';
import type { GeneratedToolCall } from '../../schemas';
import { getHeaders } from './api';

const API_BASE_URL = 'https://api.smartthings.com/v1';

export const validateSmartThingsApiKey = async (apiKey: string): Promise<boolean> => {
    if (!apiKey) return false;
    try {
        const response = await fetch(`${API_BASE_URL}/devices`, { headers: getHeaders(apiKey) });
        return response.ok;
    } catch (error) {
        return false;
    }
};

const capabilityMap: Record<string, string> = {
    'turn_tv_on_off': 'switch',
    'change_tv_volume': 'audioVolume',
    'mute_tv': 'audioMute',
    'change_tv_channel': 'tvChannel',
    'change_tv_input': 'mediaInputSource',
    'control_media_playback': 'mediaPlayback',
    'turn_light_on_off': 'switch',
    'set_light_level': 'switchLevel',
    'set_light_color': 'colorControl',
    'set_light_color_temperature': 'colorTemperature',
    'set_thermostat_mode': 'thermostatMode',
    'set_thermostat_temperature': 'thermostatCoolingSetpoint', // also heating
};

export const validateToolCallCapabilities = (toolCall: GeneratedToolCall, devices: Device[]): Result<GeneratedToolCall, ApiError> => {
    const { name, args } = toolCall;

    // Handle tools that don't need a device_id first.
    const deviceLessTools = ['list_devices', 'list_tv_devices'];
    if (deviceLessTools.includes(name)) {
        return { success: true, data: toolCall };
    }

    // All other tools require a device_id.
    const deviceId = args.device_id as string;
    if (!deviceId) {
        return { success: false, error: new ApiError(`Tool call '${name}' is missing the required 'device_id' argument.`, 'MISSING_DEVICE_ID', false) };
    }

    const device = devices.find(d => d.id === deviceId);
    if (!device) {
        return { success: false, error: new ApiError(`Device with ID '${deviceId}' not found for tool call '${name}'.`, 'DEVICE_NOT_FOUND', false) };
    }

    // Handle tools that need a device but no specific capability check.
    const noCapabilityCheckTools = ['get_device_info', 'get_device_status'];
    if (noCapabilityCheckTools.includes(name)) {
        return { success: true, data: toolCall };
    }

    // Perform capability check for all remaining tools.
    let requiredCapability = capabilityMap[name];
    if (name === 'set_thermostat_temperature' && args.mode === 'heat') {
        requiredCapability = 'thermostatHeatingSetpoint';
    }

    if (!requiredCapability) {
        return { success: false, error: new ApiError(`Unknown tool or no capability mapping found for: '${name}'`, 'UNKNOWN_TOOL', false) };
    }

    const hasCapability = device.capabilities.some(c => c.id === requiredCapability);
    if (!hasCapability) {
        return { success: false, error: new ApiError(`Device '${device.name}' lacks required capability '${requiredCapability}' for command '${name}'.`, 'MISSING_CAPABILITY', false) };
    }

    return { success: true, data: toolCall };
};


export const validateToolCallsBatch = (toolCalls: GeneratedToolCall[], devices: Device[]): Result<GeneratedToolCall[], ApiError[]> => {
    const validated: GeneratedToolCall[] = [];
    const errors: ApiError[] = [];

    for (const call of toolCalls) {
        const result = validateToolCallCapabilities(call, devices);
        if (result.success) {
            validated.push(result.data);
        } else {
            // FIX: Use explicit check to help TypeScript narrow the type
            if (result.success === false) {
                errors.push(result.error);
            }
        }
    }

    return errors.length > 0
        ? { success: false, error: errors }
        : { success: true, data: validated };
};
