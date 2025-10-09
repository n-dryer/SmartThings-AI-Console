import type { DynamicControl } from '../types';

const DYNAMIC_CONTROLS_STORAGE_KEY = 'SMARTTHINGS_DYNAMIC_CONTROLS';

const getAllControls = (): DynamicControl[] => {
    const stored = localStorage.getItem(DYNAMIC_CONTROLS_STORAGE_KEY);
    if (!stored) return [];
    try {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.error("Failed to parse dynamic controls from localStorage", e);
        return [];
    }
};

const saveAllControls = (controls: DynamicControl[]): void => {
    try {
        localStorage.setItem(DYNAMIC_CONTROLS_STORAGE_KEY, JSON.stringify(controls));
    } catch (e) {
        console.error("Failed to save dynamic controls to localStorage", e);
    }
};

export const getDynamicControls = (deviceId: string): DynamicControl[] => {
    return getAllControls().filter(c => c.deviceId === deviceId).sort((a, b) => a.createdAt - b.createdAt);
};

export const saveDynamicControl = (control: DynamicControl): void => {
    const controls = getAllControls();
    const existingIndex = controls.findIndex(c => c.id === control.id);
    if (existingIndex > -1) {
        controls[existingIndex] = control;
    } else {
        controls.push(control);
    }
    saveAllControls(controls);
};

export const deleteDynamicControl = (controlId: string): void => {
    let controls = getAllControls();
    controls = controls.filter(c => c.id !== controlId);
    saveAllControls(controls);
};
