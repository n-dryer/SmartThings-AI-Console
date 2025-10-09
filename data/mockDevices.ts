import type { Device } from '../types';

export const MOCK_DEVICES: Device[] = [
    {
        id: 'mock-tv-001',
        name: 'Living Room TV (Simulated)',
        type: 'tv',
        capabilities: [
            { id: 'switch', version: 1 },
            { id: 'audioVolume', version: 1 },
            { id: 'tvChannel', version: 1 },
            { id: 'mediaInputSource', version: 1 },
            { id: 'audioMute', version: 1 },
            { id: 'mediaPlayback', version: 1 }
        ]
    },
    {
        id: 'mock-light-001',
        name: 'Bedroom Lamp (Simulated)',
        type: 'light',
        capabilities: [
            { id: 'switch', version: 1 },
            { id: 'switchLevel', version: 1 },
            { id: 'colorControl', version: 1 },
            { id: 'colorTemperature', version: 1 }
        ]
    },
    {
        id: 'mock-speaker-001',
        name: 'Kitchen Speaker (Simulated)',
        type: 'speaker',
        capabilities: [
            { id: 'audioVolume', version: 1 },
            { id: 'audioMute', version: 1 }
        ]
    },
     {
        id: 'mock-light-002',
        name: 'Office Light (Simulated)',
        type: 'light',
        capabilities: [
            { id: 'switch', version: 1 },
            { id: 'switchLevel', version: 1 }
        ]
    },
    {
        id: 'mock-light-003',
        name: 'Hallway Light (Simulated)',
        type: 'light',
        capabilities: [{ id: 'switch', version: 1 }]
    },
    {
        id: 'mock-monitor-001',
        name: 'Office Smart Monitor (Simulated)',
        type: 'tv', // Categorized as 'tv' based on its name
        capabilities: [
            { id: 'switch', version: 1 },
            { id: 'mediaInputSource', version: 1 },
            { id: 'audioVolume', version: 1 },
            { id: 'mediaPlayback', version: 1 }
        ]
    },
    {
        id: 'mock-plug-001',
        name: 'Christmas Tree Lights (Simulated)',
        type: 'light', // A plug categorized as 'light' based on its name
        capabilities: [{ id: 'switch', version: 1 }]
    },
    {
        id: 'mock-thermostat-001',
        name: 'Main Floor Thermostat (Simulated)',
        type: 'thermostat',
        capabilities: [
            { id: 'thermostatMode', version: 1 },
            { id: 'thermostatCoolingSetpoint', version: 1 },
            { id: 'thermostatHeatingSetpoint', version: 1 },
            { id: 'temperatureMeasurement', version: 1 }
        ]
    }
];
