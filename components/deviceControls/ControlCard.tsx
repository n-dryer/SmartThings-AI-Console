import React from 'react';

interface ControlCardProps {
    title: string;
    children: React.ReactNode;
}

export const ControlCard: React.FC<ControlCardProps> = ({ title, children }) => (
    <div className="bg-panel-navy rounded-lg shadow-lg p-4">
        <h4 className="text-md font-semibold text-accent-blue mb-3 border-b border-muted/20 pb-2">{title}</h4>
        <div className="space-y-3">
            {children}
        </div>
    </div>
);
