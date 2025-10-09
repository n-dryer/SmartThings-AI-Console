const HIDDEN_DEVICES_STORAGE_KEY = 'SMARTTHINGS_HIDDEN_DEVICES';

export const getHiddenDeviceIds = (): string[] => {
    const storedIds = localStorage.getItem(HIDDEN_DEVICES_STORAGE_KEY);
    if (storedIds) {
        try {
            const parsed = JSON.parse(storedIds);
            if (Array.isArray(parsed)) {
                return parsed;
            }
        } catch (e) {
            console.error("Failed to parse hidden device IDs from localStorage", e);
            return [];
        }
    }
    return [];
};

export const saveHiddenDeviceIds = (deviceIds: string[]): void => {
    try {
        const idsToStore = JSON.stringify(deviceIds);
        localStorage.setItem(HIDDEN_DEVICES_STORAGE_KEY, idsToStore);
    } catch (e) {
        console.error("Failed to save hidden device IDs to localStorage", e);
    }
};
