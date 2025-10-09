import { type Result, ApiError } from '../../types';
import type { CommandStep } from '../../schemas';
import { getSmartThingsApiKey, isApiKeyConfigured } from '../apiKeyService';

const API_BASE_URL = 'https://api.smartthings.com/v1';

export const getHeaders = (key?: string) => {
    const apiKey = key || getSmartThingsApiKey();
    if (!apiKey) {
        throw new Error("SmartThings API Key not configured.");
    }
    return {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
    };
};

export const executeCommands = async (deviceId: string, commands: CommandStep[]): Promise<Result<any, ApiError>> => {
    if (!isApiKeyConfigured()) {
        console.log(`[SIMULATION] Executing commands on ${deviceId}: ${JSON.stringify(commands)}`);
        return Promise.resolve({ success: true, data: { results: commands.map(() => ({ id: 'simulated', status: 'COMPLETED' })) } });
    }

    const body = JSON.stringify({ commands });

    try {
        const response = await fetch(`${API_BASE_URL}/devices/${deviceId}/commands`, { method: 'POST', headers: getHeaders(), body });

        if (!response.ok) {
            const errorText = await response.text();
            throw new ApiError(errorText || `Request failed with status ${response.status}`, 'EXECUTION_FAILED');
        }
        
        const responseData = await response.json();
        const failedCommand = responseData.results?.find((r: any) => r.status === 'FAILED');
        if (failedCommand) {
             throw new ApiError(`A command failed. The device may be offline or not support this action.`, 'EXECUTION_FAILED');
        }
        return { success: true, data: responseData };
    } catch (error) {
        if (error instanceof ApiError) {
             return { success: false, error };
        }
        const message = (error as Error).message || 'An unknown error occurred.';
        return { success: false, error: new ApiError(message, 'EXECUTION_FAILED', false) };
    }
};

const capabilityCache = new Map<string, any>();

export const getCapabilityDefinition = async (capabilityId: string, version: number): Promise<any> => {
    const cacheKey = `${capabilityId}:v${version}`;
    if (capabilityCache.has(cacheKey)) return capabilityCache.get(cacheKey);
    if (!isApiKeyConfigured()) return null;

    try {
        const response = await fetch(`${API_BASE_URL}/capabilities/${capabilityId}/${version}`, { headers: getHeaders() });
        if (!response.ok) {
            capabilityCache.set(cacheKey, null);
            return null;
        }
        const data = await response.json();
        capabilityCache.set(cacheKey, data);
        return data;
    } catch (error) {
        capabilityCache.set(cacheKey, null);
        return null;
    }
};