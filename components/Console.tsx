import React, { useEffect, useRef } from 'react';
import type { Message } from '../types';
import { UserIcon, AIIcon } from './icons/index';
import { SyntaxHighlight } from './SyntaxHighlight';

interface ConsoleProps {
    messages: Message[];
}

export const Console: React.FC<ConsoleProps> = ({ messages }) => {
    const consoleEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="flex-1 p-4 overflow-y-auto">
            {messages.map((msg, index) => (
                <div key={index} className={`flex items-start mb-6 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                    {msg.sender === 'ai' && <AIIcon className="w-6 h-6 mr-3 text-accent-blue flex-shrink-0 mt-1" />}
                    <div className={`max-w-xl p-3 rounded-lg ${
                        msg.sender === 'user' 
                        ? 'bg-accent-blue text-dark-navy' 
                        : 'bg-dark-navy/40 text-text-cream'
                    }`}>
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                        {msg.toolCalls && (
                            <div className="mt-3 space-y-3 font-mono">
                                {msg.toolCalls.map((toolCall, idx) => (
                                    <div key={idx} className="bg-black/30 rounded-md p-2">
                                        <p className="text-xs text-muted">Tool: <span className="text-accent-blue font-semibold">{toolCall.name}</span></p>
                                        <div className="mt-1">
                                            <p className="text-xs text-muted mb-1">Arguments:</p>
                                            <SyntaxHighlight json={toolCall.args} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                     {msg.sender === 'user' && <UserIcon className="w-6 h-6 ml-3 text-text-cream flex-shrink-0 mt-1" />}
                </div>
            ))}
            <div ref={consoleEndRef} />
        </div>
    );
};
