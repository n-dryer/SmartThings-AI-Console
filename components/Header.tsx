import React from 'react';
// FIX: Corrected icon import path to point to the index file within the icons directory.
import { SmartThingsIcon, SettingsIcon, ChevronLeftIcon, MenuIcon } from './icons/index';

type View = 'main' | 'settings' | 'device-detail';

interface HeaderProps {
    currentView: View;
    onNavigate: (view: 'main' | 'settings') => void;
    onToggleSidebar: () => void;
}


export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate, onToggleSidebar }) => {
    return (
        <header className="flex items-center justify-between p-4 bg-dark-navy shadow-md border-b border-panel-navy/50 z-20">
            <div className="flex items-center">
                 <button 
                    onClick={onToggleSidebar}
                    className="p-2 mr-2 rounded-full md:hidden hover:bg-panel-navy transition-colors"
                    aria-label="Toggle device list"
                >
                    <MenuIcon className="w-6 h-6 text-muted hover:text-accent-blue" />
                </button>
                <SmartThingsIcon className="w-8 h-8 mr-3 text-accent-blue" />
                <h1 className="text-xl font-bold tracking-wider text-text-cream">SmartThings AI Console</h1>
            </div>
            <div>
                {currentView === 'main' ? (
                    <button 
                        onClick={() => onNavigate('settings')} 
                        className="p-2 rounded-full hover:bg-panel-navy transition-colors"
                        aria-label="Open Settings"
                    >
                        <SettingsIcon className="w-6 h-6 text-muted hover:text-accent-blue" />
                    </button>
                ) : (
                    <button 
                        onClick={() => onNavigate('main')}
                        className="flex items-center px-3 py-2 rounded-md text-sm text-muted hover:bg-panel-navy hover:text-text-cream transition-colors"
                        aria-label="Back to Console"
                    >
                        <ChevronLeftIcon className="w-5 h-5 mr-1" />
                        Back to Console
                    </button>
                )}
            </div>
        </header>
    );
};