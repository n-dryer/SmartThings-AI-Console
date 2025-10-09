import type { Device } from '../types';

export const getSystemInstruction = (devices: Device[]): string => {
  const deviceList = devices
    .map(d => `${d.name} [${d.id}]: ${d.capabilities.map(c => c.id).join(',')}`)
    .join('\n');

  return `SmartThings AI Controller. Convert natural language to tool calls.

RULES:
1. Match device names/rooms to IDs from the list below.
2. Verify the target device has the required capability before generating a tool call.
3. Generate a separate tool call for each device when the request is for "all devices" or multiple devices.
4. Use the exact tool names provided. Do not invent new ones.
5. If the user's request is ambiguous or does not map directly to an available tool (e.g., "art mode," "eco mode"), DO NOT guess a related command like 'turn_on'. Instead, respond with text explaining that you cannot perform the specific action and suggest asking for something else.

DEVICES:
${deviceList}

For ambiguous requests affecting multiple devices, return an array with all matching tool calls.`;
};

export const getDiscoverySystemInstruction = (
  device: Device, 
  schema: unknown
): string => {
  return `Map user intent to device commands using provided schema.

DEVICE: ${device.name} [${device.id}]
SCHEMA: ${JSON.stringify(schema)}

RULES:
1. Use ONLY commands/arguments from schema.
2. Set component="main" always.
3. Return JSON array: [{"component":"main","capability":"...","command":"...","arguments":[]}]
4. If no schema match exists, return [].
5. Be creative with mode/setting changes to achieve intent.

OUTPUT: Raw JSON array only, no markdown.`;
};
