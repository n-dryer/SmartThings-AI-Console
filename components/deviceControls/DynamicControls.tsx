import React from 'react';
import type { DynamicControl } from '../../types';
import type { CommandStep } from '../../schemas';
import { ControlCard } from './ControlCard';
// FIX: Corrected icon import path to point to the index file within the icons directory.
import { TrashIcon, WandSparklesIcon } from '../icons/index';
import { deleteDynamicControl } from '../../services/dynamicControlService';

interface DynamicControlsProps {
    controls: DynamicControl[];
    executingCmd: string | null;
    onExecute: (name: string, commands: CommandStep[]) => void;
    onDelete: () => void;
    onOpenDiscovery: () => void;
}

export const DynamicControls: React.FC<DynamicControlsProps> = ({ controls, executingCmd, onExecute, onDelete, onOpenDiscovery }) => {
    
    const handleDelete = (controlId: string) => {
        deleteDynamicControl(controlId);
        onDelete();
    };
    
    return (
        <ControlCard title="Custom Controls">
            <div className="space-y-2">
                 {controls.map(control => (
                    <div key={control.id} className="flex items-center space-x-2">
                        <button 
                            onClick={() => onExecute(control.uiConfig.label, control.commands)}
                            disabled={!!executingCmd}
                            className="flex-grow text-left px-4 py-2 border border-purple-500/50 hover:bg-purple-500/10 disabled:opacity-50 text-purple-300 font-semibold rounded-md transition-colors"
                        >
                            {control.uiConfig.label}
                        </button>
                        <button 
                            onClick={() => handleDelete(control.id)}
                            aria-label={`Delete ${control.uiConfig.label}`}
                            className="p-2 text-red-400/60 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-colors"
                        >
                            <TrashIcon className="w-5 h-5" />
                        </button>
                    </div>
                 ))}
                 {controls.length === 0 && (
                    <p className="text-sm text-center text-muted py-2">No custom controls created yet.</p>
                 )}
                <button
                    onClick={onOpenDiscovery}
                    className="w-full flex items-center justify-center mt-2 px-4 py-2 border-2 border-dashed border-muted/30 hover:border-accent-blue hover:text-accent-blue text-muted font-semibold rounded-md transition-colors"
                >
                    <WandSparklesIcon className="w-5 h-5 mr-2" />
                    Create with AI
                </button>
            </div>
        </ControlCard>
    );
};