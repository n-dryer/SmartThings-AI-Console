import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { DeviceList } from './components/DeviceList';
import { Console } from './components/Console';
import { CommandInput } from './components/CommandInput';
import { GeneratedCommand } from './components/GeneratedCommand';
import { SettingsPage } from './components/SettingsPage';
import { DeviceDetailView } from './components/DeviceDetailView';
import { useDeviceManager } from './hooks/useDeviceManager';
import { useCommandProcessor } from './hooks/useCommandProcessor';
import { getSmartThingsApiKey, getGeminiApiKey } from './services/apiKeyService';
import { validateSmartThingsApiKey } from './services/smartThings';
import { validateGeminiApiKey } from './services/geminiService';
import type { Message, Device } from './types';


type View = 'main' | 'settings' | 'device-detail';

const App: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isSimulated, setIsSimulated] = useState(true);
    const [initialValidationDone, setInitialValidationDone] = useState(false);
    const [view, setView] = useState<View>('main');
    const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        const validateKeysOnLoad = async () => {
            const stKey = getSmartThingsApiKey();
            const geminiKey = getGeminiApiKey();

            if (stKey && geminiKey && !geminiKey.includes('REPLACE_WITH')) {
                setMessages([{ sender: 'ai', text: 'Validating API keys...', isCommand: false }]);
                
                const [isStValid, isGeminiValid] = await Promise.all([
                    validateSmartThingsApiKey(stKey),
                    validateGeminiApiKey(geminiKey)
                ]);

                if (isStValid && isGeminiValid) {
                    setIsSimulated(false);
                    setMessages([{ sender: 'ai', text: 'Welcome to the SmartThings AI Console. Connected. How can I help?', isCommand: false }]);
                } else {
                    let message = 'One or more API keys are invalid. Running in simulation mode. Please check your keys in Settings.';
                    if (!isStValid && !isGeminiValid) message = 'Both SmartThings and Gemini API keys are invalid. Running in simulation mode.';
                    else if (!isStValid) message = 'SmartThings API key is invalid. Running in simulation mode.';
                    else message = 'Gemini API key is invalid. Running in simulation mode.';
                    setMessages([{ sender: 'ai', text: message, isCommand: false }]);
                }
            } else {
                setMessages([{ sender: 'ai', text: 'Welcome! Running in simulation mode. Please configure your API keys in Settings.', isCommand: false }]);
            }
            setInitialValidationDone(true);
        };

        validateKeysOnLoad();
    }, []);

    const {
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
    } = useDeviceManager({ isSimulated, initialValidationDone });

    const {
        isLoading: isCommandLoading,
        generatedCommand,
        handleSendCommand
    } = useCommandProcessor({ devices, hiddenDeviceIds, setMessages, fetchDevices });

    const handleKeyUpdate = () => { window.location.reload(); };
    
    const handleSelectDevice = (device: Device) => { 
        setSelectedDevice(device); 
        setView('device-detail');
        setIsSidebarOpen(false);
    };
    
    const handleNavigate = (newView: 'main' | 'settings') => {
        setView(newView);
        setSelectedDevice(null);
    };
    
    const renderMainView = () => {
        switch(view) {
            case 'settings':
                return <SettingsPage onKeyUpdate={handleKeyUpdate} />;
            case 'device-detail':
                return selectedDevice ? <DeviceDetailView device={selectedDevice} /> : <div className="p-4">No device selected.</div>;
            case 'main':
            default:
                return (
                     <div className="flex-1 flex flex-col p-2 sm:p-4 space-y-4 overflow-hidden">
                        <div className="flex-1 flex flex-col bg-panel-navy rounded-lg shadow-inner overflow-hidden">
                            <Console messages={messages} />
                            <CommandInput onSendCommand={handleSendCommand} isLoading={isCommandLoading} />
                        </div>
                        <div className="hidden lg:block">
                            <GeneratedCommand command={generatedCommand} />
                        </div>
                    </div>
                );
        }
    }

    return (
        <div className="flex flex-col h-screen text-text-cream font-sans bg-dark-navy">
            <Header currentView={view} onNavigate={handleNavigate} onToggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
            {isSimulated && view === 'main' && (
                <div className="bg-[#f59e0b] text-bg-dark-navy text-center p-2 text-sm font-bold shadow-lg z-10">
                    SIMULATION MODE: Go to Settings to configure your API key(s).
                </div>
            )}
            <div className="flex flex-1 overflow-hidden">
                <DeviceList 
                    devices={filteredAndSortedDevices} 
                    isLoading={devicesLoading} 
                    onSelectDevice={handleSelectDevice}
                    onSortChange={setSortBy}
                    currentSort={sortBy}
                    onFilterChange={setFilterBy}
                    currentFilter={filterBy}
                    showHidden={showHidden}
                    onShowHiddenChange={setShowHidden}
                    onHideDevice={handleHideDevice}
                    onUnhideDevice={handleUnhideDevice}
                    isSidebarOpen={isSidebarOpen}
                    closeSidebar={() => setIsSidebarOpen(false)}
                />
                <main className="flex-1 flex flex-col overflow-y-auto">
                    {renderMainView()}
                </main>
            </div>
        </div>
    );
};

export default App;