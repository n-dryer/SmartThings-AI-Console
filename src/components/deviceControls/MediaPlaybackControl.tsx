import React from 'react';
import type { CommandStep } from '@/schemas';
import { ControlCard } from './ControlCard';
// FIX: Corrected icon import path to point to the index file within the icons directory.
import { RewindIcon, StopIcon, PlayIcon, PauseIcon, FastForwardIcon } from '@/components/icons/index';

interface MediaPlaybackControlProps {
    status: any;
    onExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
}

export const MediaPlaybackControl: React.FC<MediaPlaybackControlProps> = ({ status, onExecute, executingCmd }) => {
    return (
        <ControlCard title="Media Controls">
            <div className="flex justify-around items-center">
                <button aria-label="Rewind" disabled={!!executingCmd} onClick={() => onExecute('Rewind', [{component: 'main', capability: 'mediaPlayback', command: 'rewind', arguments: []}] as CommandStep[])} className="p-2 rounded-full hover:bg-accent-blue/20 disabled:opacity-50 text-accent-blue"><RewindIcon className="w-6 h-6" /></button>
                <button aria-label="Stop" disabled={!!executingCmd} onClick={() => onExecute('Stop', [{component: 'main', capability: 'mediaPlayback', command: 'stop', arguments: []}] as CommandStep[])} className="p-2 rounded-full hover:bg-accent-blue/20 disabled:opacity-50 text-accent-blue"><StopIcon className="w-6 h-6" /></button>
                <button aria-label="Play" disabled={!!executingCmd} onClick={() => onExecute('Play', [{component: 'main', capability: 'mediaPlayback', command: 'play', arguments: []}] as CommandStep[])} className="p-3 rounded-full bg-accent-blue text-dark-navy hover:bg-opacity-80 disabled:opacity-50"><PlayIcon className="w-7 h-7" /></button>
                <button aria-label="Pause" disabled={!!executingCmd} onClick={() => onExecute('Pause', [{component: 'main', capability: 'mediaPlayback', command: 'pause', arguments: []}] as CommandStep[])} className="p-2 rounded-full hover:bg-accent-blue/20 disabled:opacity-50 text-accent-blue"><PauseIcon className="w-6 h-6" /></button>
                <button aria-label="Fast Forward" disabled={!!executingCmd} onClick={() => onExecute('Fast Forward', [{component: 'main', capability: 'mediaPlayback', command: 'fastForward', arguments: []}] as CommandStep[])} className="p-2 rounded-full hover:bg-accent-blue/20 disabled:opacity-50 text-accent-blue"><FastForwardIcon className="w-6 h-6" /></button>
            </div>
            <p className="text-sm text-center text-muted">Current: <span className="font-bold text-text-cream capitalize">{status?.mediaPlayback?.playbackStatus?.value || 'N/A'}</span></p>
        </ControlCard>
    );
};