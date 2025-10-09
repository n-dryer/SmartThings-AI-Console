import React, { useState } from 'react';
import type { CommandStep } from '../../schemas';
import { ControlCard } from './ControlCard';

interface TvChannelControlProps {
    status: any;
    onExecute: (name: string, commands: CommandStep[]) => void;
    executingCmd: string | null;
}

export const TvChannelControl: React.FC<TvChannelControlProps> = ({ status, onExecute, executingCmd }) => {
    const [channel, setChannel] = useState('');

    return (
        <ControlCard title="TV Channel">
            <div className="flex space-x-2">
                <input
                    type="text"
                    aria-label="Set TV Channel"
                    placeholder={status?.tvChannel?.tvChannel?.value || 'e.g., 5, CNN'}
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    disabled={!!executingCmd}
                    className="w-full bg-dark-navy text-text-cream border border-muted/30 rounded-md py-1.5 px-2 focus:outline-none focus:ring-1 focus:ring-accent-blue transition"
                />
                <button 
                    disabled={!!executingCmd || !channel.trim()}
                    onClick={() => onExecute(`Set Channel to ${channel}`, [{component: 'main', capability: 'tvChannel', command: 'setTvChannel', arguments: [channel]}] as CommandStep[])} 
                    className="px-4 py-1.5 border border-accent-blue/50 hover:bg-accent-blue/10 disabled:opacity-50 disabled:cursor-not-allowed text-accent-blue font-semibold rounded-md transition-colors"
                >
                    Set
                </button>
            </div>
            <div className="flex space-x-2">
                <button
                    disabled={!!executingCmd}
                    onClick={() => onExecute('Channel Down', [{component: 'main', capability: 'tvChannel', command: 'channelDown', arguments: []}] as CommandStep[])}
                    className="w-full border border-sky-500/50 hover:bg-sky-500/10 disabled:opacity-50 text-sky-400 font-semibold py-2 px-4 rounded-md transition-colors"
                >
                    Down
                </button>
                <button
                    disabled={!!executingCmd}
                    onClick={() => onExecute('Channel Up', [{component: 'main', capability: 'tvChannel', command: 'channelUp', arguments: []}] as CommandStep[])}
                    className="w-full border border-sky-500/50 hover:bg-sky-500/10 disabled:opacity-50 text-sky-400 font-semibold py-2 px-4 rounded-md transition-colors"
                >
                    Up
                </button>
            </div>
            <p className="text-sm text-muted">Current: <span className="font-bold text-text-cream capitalize">{status?.tvChannel?.tvChannelName?.value || status?.tvChannel?.tvChannel?.value || 'N/A'}</span></p>
        </ControlCard>
    );
};
