import React from 'react';
import type { Device, DeviceWithStatus, SortKey, DeviceCategory } from '../types';
// FIX: Corrected icon import path to point to the index file within the icons directory.
import { TVIcon, LightIcon, SpeakerIcon, ThermostatIcon, OtherDeviceIcon, EyeIcon, EyeSlashIcon, ListBulletIcon } from './icons/index';

interface DeviceListProps {
    devices: DeviceWithStatus[];
    isLoading: boolean;
    onSelectDevice: (device: Device) => void;
    onSortChange: (sortKey: SortKey) => void;
    currentSort: SortKey;
    onFilterChange: (category: DeviceCategory) => void;
    currentFilter: DeviceCategory;
    showHidden: boolean;
    onShowHiddenChange: (show: boolean) => void;
    onHideDevice: (deviceId: string) => void;
    onUnhideDevice: (deviceId: string) => void;
    isSidebarOpen: boolean;
    closeSidebar: () => void;
}

const DeviceIcon: React.FC<{ type: Device['type'] }> = ({ type }) => {
    const iconClasses = "w-5 h-5 mr-3 text-muted group-hover:text-accent-blue transition-colors flex-shrink-0";
    switch (type) {
        case 'tv':
            return <TVIcon className={iconClasses} />;
        case 'light':
            return <LightIcon className={iconClasses} />;
        case 'speaker':
            return <SpeakerIcon className={iconClasses} />;
        case 'thermostat':
            return <ThermostatIcon className={iconClasses} />;
        default:
            return <OtherDeviceIcon className={iconClasses} />;
    }
};

const filterCategories: { key: DeviceCategory; label: string; icon: React.FC<{className?: string}> }[] = [
    { key: 'all', label: 'All', icon: ListBulletIcon },
    { key: 'tv', label: 'TVs & Monitors', icon: TVIcon },
    { key: 'light', label: 'Lights', icon: LightIcon },
    { key: 'speaker', label: 'Speakers', icon: SpeakerIcon },
    { key: 'thermostat', label: 'Thermostats', icon: ThermostatIcon },
    { key: 'other', label: 'Other', icon: OtherDeviceIcon }
];


export const DeviceList: React.FC<DeviceListProps> = ({ 
    devices, 
    isLoading, 
    onSelectDevice, 
    onSortChange, 
    currentSort, 
    onFilterChange, 
    currentFilter,
    showHidden,
    onShowHiddenChange,
    onHideDevice,
    onUnhideDevice,
    isSidebarOpen,
    closeSidebar
}) => {
    const sidebarClasses = `
        w-80 bg-panel-navy p-4 flex flex-col overflow-hidden border-r border-dark-navy
        fixed inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 md:z-auto
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
    `;

    return (
        <>
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/60 z-30 md:hidden"
                    onClick={closeSidebar}
                    aria-hidden="true"
                ></div>
            )}
            <aside className={sidebarClasses}>
                <h2 className="text-lg font-semibold mb-2 text-text-cream tracking-wide">Available Devices</h2>
                <div className="mb-4">
                    <label className="block text-xs font-medium text-muted mb-2 uppercase tracking-wider">Filter by Category</label>
                    <div className="grid grid-cols-6 gap-1 p-1 rounded-lg">
                        {filterCategories.map(({ key, label, icon: Icon }) => (
                            <button
                                key={key}
                                onClick={() => onFilterChange(key)}
                                title={label}
                                aria-label={`Filter by ${label}`}
                                className={`p-3 rounded-md transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-panel-navy focus:ring-accent-blue ${
                                    currentFilter === key 
                                    ? 'bg-accent-blue text-dark-navy shadow-lg scale-110' 
                                    : 'bg-transparent hover:bg-dark-navy/50 text-muted hover:text-accent-blue'
                                }`}
                            >
                                <Icon className="w-5 h-5" />
                            </button>
                        ))}
                    </div>
                </div>
                <div className="mb-4">
                    <label htmlFor="sort-devices" className="block text-xs font-medium text-muted mb-1 uppercase tracking-wider">Sort by</label>
                    <select
                        id="sort-devices"
                        value={currentSort}
                        onChange={(e) => onSortChange(e.target.value as SortKey)}
                        className="w-full bg-dark-navy text-text-cream border border-muted/30 rounded-md py-1.5 px-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent-blue transition"
                        aria-label="Sort devices"
                    >
                        <option value="name">Name (A-Z)</option>
                        <option value="status">Status</option>
                        <option value="type">Category</option>
                    </select>
                </div>
                <div className="flex-1 overflow-y-auto -mr-4 pr-4">
                    {isLoading ? (
                        <div className="flex items-center justify-center pt-8">
                            <p className="text-muted">Loading devices...</p>
                        </div>
                    ) : (
                        <ul>
                            {devices.map((device) => (
                                <li key={device.id} className="mb-1 relative group">
                                    <div onClick={() => onSelectDevice(device)} className="flex items-center p-2 rounded-md group hover:bg-dark-navy/40 transition-colors cursor-pointer">
                                        <DeviceIcon type={device.type} />
                                        <div className="flex-1 overflow-hidden">
                                            <p className="text-sm text-text-cream truncate font-medium">{device.name}</p>
                                            <p className="text-xs text-muted truncate">{device.status}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => showHidden ? onUnhideDevice(device.id) : onHideDevice(device.id)}
                                        className="absolute top-1/2 right-2 -translate-y-1/2 p-1.5 rounded-full text-muted hover:text-text-cream hover:bg-dark-navy opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                                        aria-label={showHidden ? 'Unhide device' : 'Hide device'}
                                    >
                                        {showHidden ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                                    </button>
                                </li>
                            ))}
                            {devices.length === 0 && !isLoading && (
                                <div className="flex-1 flex items-center justify-center pt-8">
                                    <p className="text-muted text-center">
                                        {showHidden ? 'No hidden devices.' : 'No devices match the current filter.'}
                                    </p>
                                </div>
                            )}
                        </ul>
                    )}
                </div>
                <div className="mt-4 pt-4 border-t border-muted/20">
                    <label className="flex items-center justify-between cursor-pointer" htmlFor="show-hidden-toggle">
                        <span className="text-sm text-text-cream">Show Hidden Devices</span>
                        <div className="relative">
                            <input
                                type="checkbox"
                                id="show-hidden-toggle"
                                checked={showHidden}
                                onChange={(e) => onShowHiddenChange(e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-dark-navy rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-blue"></div>
                        </div>
                    </label>
                </div>
            </aside>
        </>
    );
};