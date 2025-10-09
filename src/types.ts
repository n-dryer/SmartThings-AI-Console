import type { CommandStep } from '@/schemas';

export type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

export class ApiError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
export interface DeviceCapability {
    id: string;
    version: number;
}

export interface Device {
    id: string;
    name: string;
    type: 'tv' | 'light' | 'speaker' | 'thermostat' | 'other';
    capabilities: DeviceCapability[];
}

export interface DeviceWithStatus extends Device {
    status: string;
}

export interface Message {
    sender: 'user' | 'ai';
    text: string;
    isCommand: boolean;
    toolCalls?: { name: string; args: Record<string, any>; }[];
}

export type SortKey = 'name' | 'status' | 'type';
export type DeviceCategory = 'all' | 'tv' | 'light' | 'speaker' | 'thermostat' | 'other';

export interface UIConfig {
    type: 'button' | 'slider' | 'text_input';
    label: string;
    // for slider
    min?: number;
    max?: number;
    step?: number;
    // for text_input
    placeholder?: string;
}

export interface DynamicControl {
  id: string;
  deviceId: string;
  // Fix: Use CommandStep type to ensure 'component' is literal 'main'
  commands: CommandStep[];
  uiConfig: UIConfig;
  createdAt: number;
}

export type CommandExecutorResult = 
    | { type: 'message', message: string }
    | { type: 'device_list', devices: Device[] };