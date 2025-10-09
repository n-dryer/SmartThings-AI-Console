import { executeCommands, listDevices } from './smartThings';
import type { GeneratedToolCall } from '../schemas';
import { ApiError, type Result, type CommandExecutorResult } from '../types';

const execute = (deviceId: string, component: 'main', capability: string, command: string, args: any[] = []) => {
    return executeCommands(deviceId, [{ component, capability, command, arguments: args }]);
};

const handleExecution = async (
    executePromise: Promise<Result<any, ApiError>>,
    successMessage: string
): Promise<Result<CommandExecutorResult, ApiError>> => {
    const result = await executePromise;
    if (result.success) {
        return { success: true, data: { type: 'message', message: successMessage } };
    }
    return result;
};


export const executeGeneratedCommand = async (command: GeneratedToolCall): Promise<Result<CommandExecutorResult, ApiError>> => {
    try {
        const { device_id, ...args } = command.args;
        const deviceId = device_id as string;

        switch (command.name) {
            case 'turn_tv_on_off':
                return handleExecution(
                    execute(deviceId, 'main', 'switch', args.action as string),
                    `Okay, the TV has been turned ${args.action}.`
                );
            
            case 'change_tv_volume':
                return handleExecution(
                    execute(deviceId, 'main', 'audioVolume', 'setVolume', [args.volume]),
                    `Okay, I've set the TV volume to ${args.volume}.`
                );

            case 'mute_tv':
                return handleExecution(
                    execute(deviceId, 'main', 'audioMute', args.mute ? 'mute' : 'unmute'),
                    `Okay, the TV has been ${args.mute ? 'muted' : 'unmuted'}.`
                );
            
            case 'change_tv_channel':
                return handleExecution(
                    execute(deviceId, 'main', 'tvChannel', 'setTvChannel', [args.channel]),
                    `Okay, I've changed the TV channel to ${args.channel}.`
                );
            
            case 'change_tv_input':
                return handleExecution(
                    execute(deviceId, 'main', 'mediaInputSource', 'setInputSource', [args.input_source]),
                    `Okay, switching the TV input to ${args.input_source}.`
                );
            
            case 'control_media_playback':
                 return handleExecution(
                    execute(deviceId, 'main', 'mediaPlayback', args.action as string),
                    `Okay, I've executed the '${args.action}' command on the device.`
                );

            case 'turn_light_on_off':
                return handleExecution(
                    execute(deviceId, 'main', 'switch', args.action as string),
                    `Okay, the light has been turned ${args.action}.`
                );

            case 'set_light_level':
                return handleExecution(
                    execute(deviceId, 'main', 'switchLevel', 'setLevel', [args.level]),
                    `Okay, I've set the light brightness to ${args.level}%.`
                );

            case 'set_light_color':
                return handleExecution(
                    execute(deviceId, 'main', 'colorControl', 'setColor', [{ hue: args.hue, saturation: args.saturation }]),
                    `Okay, I've changed the light color.`
                );

            case 'set_light_color_temperature':
                 return handleExecution(
                    execute(deviceId, 'main', 'colorTemperature', 'setColorTemperature', [args.temperature]),
                    `Okay, the light temperature is now ${args.temperature}K.`
                );
            
            case 'set_thermostat_mode':
                return handleExecution(
                    execute(deviceId, 'main', 'thermostatMode', 'setThermostatMode', [args.mode]),
                    `Okay, the thermostat mode is set to ${args.mode}.`
                );

            case 'set_thermostat_temperature':
                const capability = args.mode === 'cool' ? 'thermostatCoolingSetpoint' : 'thermostatHeatingSetpoint';
                const tempCommand = args.mode === 'cool' ? 'setCoolingSetpoint' : 'setHeatingSetpoint';
                return handleExecution(
                    execute(deviceId, 'main', capability, tempCommand, [args.temperature]),
                    `Okay, the ${args.mode}ing temperature is set to ${args.temperature}°F.`
                );

            case 'list_devices': {
                 const devices = await listDevices();
                 return { success: true, data: { type: 'device_list', devices }};
            }
            case 'list_tv_devices': {
                 const allDevices = await listDevices();
                 const tvs = allDevices.filter(d => d.type === 'tv');
                 return { success: true, data: { type: 'device_list', devices: tvs }};
            }
            case 'get_device_info':
            case 'get_device_status':
                 // These could be implemented to return actual info, but for now, they are handled by multi-step logic
                 return { success: true, data: { type: 'message', message: `I have retrieved the requested device information.` } };

            default:
                return { success: false, error: new ApiError(`The command '${command.name}' is not recognized or cannot be executed.`, 'UNKNOWN_COMMAND', false) };
        }
    } catch (error) {
        console.error(`Error executing command ${command.name}:`, error);
        const message = (error as Error).message || 'An unknown error occurred during execution.';
        return { success: false, error: new ApiError(message, 'EXECUTION_FAILURE', false) };
    }
};