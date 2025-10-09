import { useState, useEffect, useMemo, useCallback } from 'react';
import type { DeviceWithStatus, SortKey, DeviceCategory } from '../types';
import { listDevices, getDeviceStatus } from '../services/smartThings';
import { getHiddenDeviceIds, saveHiddenDeviceIds } from '../services/deviceVisibilityService';
import { MOCK_DEVICES } from '../data/mockDevices';

interface UseDeviceManagerProps {
    isSimulated: boolean;
    initialValidationDone: boolean;
}

export const useDeviceManager = ({ isSimulated, initialValidationDone }: UseDeviceManagerProps) => {
    const [devices, setDevices] = useState<DeviceWithStatus[]>([]);
    const [devicesLoading, setDevicesLoading] = useState(true);
    const [sortBy, setSortBy] = useState<SortKey>('name');
    const [filterBy, setFilterBy] = useState<DeviceCategory>('all');
    const [hiddenDeviceIds, setHiddenDeviceIds] = useState<Set<string>>(new Set(getHiddenDeviceIds()));
    const [showHidden, setShowHidden] = useState(false);

    const fetchDevices = useCallback(async () => {
        setDevicesLoading(true);
        if (isSimulated) {
            const mockDevicesWithStatus: DeviceWithStatus[] = MOCK_DEVICES.map(d => {
                let status = 'Simulated: Ready';
                if (d.id === 'mock-tv-001') status = 'Simulated: Off';
                if (d.id === 'mock-light-001') status = 'Simulated: On, 50%';
                if (d.id === 'mock-speaker-001') status = 'Simulated: Muted';
                if (d.id === 'mock-light-002') status = 'Simulated: On, 100%';
                if (d.id === 'mock-light-003') status = 'Simulated: Off';
                if (d.id === 'mock-monitor-001') status = 'Simulated: On, HDMI 1';
                if (d.id === 'mock-plug-001') status = 'Simulated: On';
                if (d.id === 'mock-thermostat-001') status = 'Simulated: Cooling to 72°F';
                return { ...d, status };
            });
            setDevices(mockDevicesWithStatus);
            setDevicesLoading(false);
            return;
        }

        try {
            const fetchedDevices = await listDevices();
            const devicesWithStatus = await Promise.all(
                fetchedDevices.map(async (device) => {
                    const status = await getDeviceStatus(device.id);
                    return { ...device, status };
                })
            );
            setDevices(devicesWithStatus);
        } catch (error) {
            console.error("Failed to fetch devices:", error);
            setDevices([]);
        } finally {
            setDevicesLoading(false);
        }
    }, [isSimulated]);

    useEffect(() => {
        if(initialValidationDone) {
            fetchDevices();
        }
    }, [initialValidationDone, fetchDevices]);

    const handleHideDevice = useCallback((deviceId: string) => {
        const newHiddenIds = new Set(hiddenDeviceIds);
        newHiddenIds.add(deviceId);
        setHiddenDeviceIds(newHiddenIds);
        saveHiddenDeviceIds([...newHiddenIds]);
    }, [hiddenDeviceIds]);

    const handleUnhideDevice = useCallback((deviceId: string) => {
        const newHiddenIds = new Set(hiddenDeviceIds);
        newHiddenIds.delete(deviceId);
        setHiddenDeviceIds(newHiddenIds);
        saveHiddenDeviceIds([...newHiddenIds]);
    }, [hiddenDeviceIds]);
    
    const visibleDevices = useMemo(() => {
        return devices.filter(device => {
            const isHidden = hiddenDeviceIds.has(device.id);
            return showHidden ? isHidden : !isHidden;
        });
    }, [devices, hiddenDeviceIds, showHidden]);

    const filteredAndSortedDevices = useMemo(() => {
        const filtered = visibleDevices.filter(device => filterBy === 'all' || device.type === filterBy);
        return [...filtered].sort((a, b) => {
            if (sortBy === 'type') return a.type.localeCompare(b.type);
            if (sortBy === 'name') return a.name.localeCompare(b.name);
            if (sortBy === 'status') return (a.status || '').localeCompare(b.status || '');
            return 0;
        });
    }, [visibleDevices, sortBy, filterBy]);

    return {
        devices,
        filteredAndSortedDevices,
        devicesLoading,
        fetchDevices,
        sortBy, setSortBy,
        filterBy, setFilterBy,
        showHidden, setShowHidden,
        hiddenDeviceIds,
        handleHideDevice,
        handleUnhideDevice
    };
};