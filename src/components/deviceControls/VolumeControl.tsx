import React from 'react';
import type { CommandStep } from '@/schemas';
import { ControlCard } from './ControlCard';
// FIX: Corrected icon import path to point to the index file within the icons directory.
import { MinusIcon, PlusIcon } from '@/components/icons/index';

interface VolumeControlProps {
    status: any;
    onExecute: (name: string, commands: CommandStep[]) => void;
    onDebouncedExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
}

export const VolumeControl: React.FC<VolumeControlProps> = ({ status, onExecute, onDebouncedExecute, executingCmd }) => {
    return (
        <ControlCard title="Volume">
           <div className="flex items-center space-x-2">
                <button
                   aria-label="Volume Down"
                   disabled={!!executingCmd}
                   onClick={() => onExecute('Volume Down', [{component: 'main', capability: 'audioVolume', command: 'volumeDown', arguments: []}] as CommandStep[])}
                   className="p-2 rounded-full border border-sky-500/50 hover:bg-sky-500/10 disabled:opacity-50 text-sky-400"
               >
                   <MinusIcon className="w-5 h-5" />
               </button>
               <input
                   type="range"
                   min="0"
                   max="100"
                   aria-label="Volume"
                   defaultValue={status?.audioVolume?.volume?.value || 30}
                   disabled={!!executingCmd}
                   onChange={(e) => onDebouncedExecute('Set Volume', [{component: 'main', capability: 'audioVolume', command: 'setVolume', arguments: [parseInt(e.currentTarget.value)]}] as CommandStep[])}
                   className="w-full h-2 bg-dark-navy rounded-lg appearance-none cursor-pointer accent-accent-blue"
               />
               <button
                   aria-label="Volume Up"
                   disabled={!!executingCmd}
                   onClick={() => onExecute('Volume Up', [{component: 'main', capability: 'audioVolume', command: 'volumeUp', arguments: []}] as CommandStep[])}
                   className="p-2 rounded-full border border-sky-500/50 hover:bg-sky-500/10 disabled:opacity-50 text-sky-400"
               >
                   <PlusIcon className="w-5 h-5" />
               </button>
           </div>
            <p className="text-sm text-center text-muted">Current: <span className="font-bold text-text-cream">{status?.audioVolume?.volume?.value || 'N/A'}%</span></p>
       </ControlCard>
    );
};