import type { FunctionDeclaration } from '@google/genai';
import { Type } from '@google/genai';

export const SMARTTHINGS_TOOLS: FunctionDeclaration[] = [
    {
        name: "list_devices",
        description: "List all SmartThings devices",
        parameters: { type: Type.OBJECT, properties: {} }
    },
    {
        name: "list_tv_devices",
        description: "List all TV devices in SmartThings",
        parameters: { type: Type.OBJECT, properties: {} }
    },
    {
        name: "get_device_info",
        description: "Get detailed information about a specific device",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The device ID" }
            },
            required: ["device_id"]
        }
    },
    {
        name: "get_device_status",
        description: "Get the current status of a device",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The device ID" }
            },
            required: ["device_id"]
        }
    },
    {
        name: "turn_tv_on_off",
        description: "Turn Samsung TV on or off",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The TV device ID" },
                action: { type: Type.STRING, enum: ["on", "off"], description: "Turn the TV on or off" }
            },
            required: ["device_id", "action"]
        }
    },
    {
        name: "change_tv_volume",
        description: "Change Samsung TV volume",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The TV device ID" },
                volume: { type: Type.INTEGER, description: "Volume level (0-100)" }
            },
            required: ["device_id", "volume"]
        }
    },
    {
        name: "mute_tv",
        description: "Mute or unmute Samsung TV",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The TV device ID" },
                mute: { type: Type.BOOLEAN, description: "True to mute, False to unmute" }
            },
            required: ["device_id", "mute"]
        }
    },
    {
        name: "change_tv_channel",
        description: "Change Samsung TV channel",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The TV device ID" },
                channel: { type: Type.STRING, description: "Channel number or name" }
            },
            required: ["device_id", "channel"]
        }
    },
    {
        name: "change_tv_input",
        description: "Change Samsung TV input source",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The TV device ID" },
                input_source: { type: Type.STRING, description: "Input source (e.g., 'HDMI1')" }
            },
            required: ["device_id", "input_source"]
        }
    },
    {
        name: "control_media_playback",
        description: "Control media playback on a device (play, pause, stop, etc.)",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The media device ID" },
                action: { type: Type.STRING, enum: ["play", "pause", "stop", "fastForward", "rewind"], description: "The playback action to perform" }
            },
            required: ["device_id", "action"]
        }
    },
    {
        name: "turn_light_on_off",
        description: "Turn SmartThings light on or off",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The light device ID" },
                action: { type: Type.STRING, enum: ["on", "off"], description: "Turn the light on or off" }
            },
            required: ["device_id", "action"]
        }
    },
    {
        name: "set_light_level",
        description: "Set brightness level for a dimmable light",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The light device ID" },
                level: { type: Type.INTEGER, description: "Brightness level (0-100)" }
            },
            required: ["device_id", "level"]
        }
    },
    {
        name: "set_light_color",
        description: "Set color for a color-capable light",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The light device ID" },
                hue: { type: Type.INTEGER, description: "Hue value (0-100)" },
                saturation: { type: Type.INTEGER, description: "Saturation value (0-100)" }
            },
            required: ["device_id", "hue", "saturation"]
        }
    },
    {
        name: "set_light_color_temperature",
        description: "Set color temperature for a light",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The light device ID" },
                temperature: { type: Type.INTEGER, description: "Color temperature in Kelvin (e.g., 2200-6500)" }
            },
            required: ["device_id", "temperature"]
        }
    },
    {
        name: "set_thermostat_mode",
        description: "Set the operating mode of a thermostat.",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The thermostat device ID" },
                mode: { type: Type.STRING, enum: ["cool", "heat", "off", "auto", "fan only"], description: "The desired mode." }
            },
            required: ["device_id", "mode"]
        }
    },
    {
        name: "set_thermostat_temperature",
        description: "Set the target temperature for a thermostat.",
        parameters: {
            type: Type.OBJECT,
            properties: {
                device_id: { type: Type.STRING, description: "The thermostat device ID" },
                temperature: { type: Type.INTEGER, description: "The target temperature in Fahrenheit." },
                mode: { type: Type.STRING, enum: ["cool", "heat"], description: "The mode for which to set the temperature (cooling or heating)." }
            },
            required: ["device_id", "temperature", "mode"]
        }
    }
];
