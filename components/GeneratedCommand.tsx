import React from 'react';
import type { GeneratedToolCall } from '../schemas';
import { SyntaxHighlight } from './SyntaxHighlight';

interface GeneratedCommandProps {
    command: GeneratedToolCall[] | null;
}

export const GeneratedCommand: React.FC<GeneratedCommandProps> = ({ command }) => {
    return (
        <div className="h-48 bg-panel-navy rounded-lg shadow-inner p-4 flex flex-col">
            <h3 className="text-md font-semibold text-text-cream mb-2 border-b border-muted/20 pb-2">Generated Command(s)</h3>
            <div className="flex-1 overflow-auto text-sm font-mono">
                {command && command.length > 0 ? (
                    <div className="space-y-4">
                        {command.map((toolCall, index) => (
                             <div key={index}>
                                <p className="text-muted">Tool: <span className="text-accent-blue font-semibold">{toolCall.name}</span></p>
                                 <div className="mt-2 p-3 bg-black/30 rounded-md">
                                    <p className="text-muted mb-1">Arguments:</p>
                                    <SyntaxHighlight json={toolCall.args} />
                                 </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-muted">Awaiting command generation...</p>
                    </div>
                )}
            </div>
        </div>
    );
};
