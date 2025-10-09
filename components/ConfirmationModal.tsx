import React from 'react';

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    children: React.ReactNode;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, children }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" 
            onClick={onClose} 
            aria-modal="true" 
            role="dialog"
        >
            <div 
                className="bg-panel-navy rounded-xl shadow-2xl w-full max-w-md p-6 border border-red-500/30" 
                onClick={(e) => e.stopPropagation()}
            >
                <h3 className="text-lg font-semibold text-red-400 mb-4">{title}</h3>
                <div className="text-sm text-muted mb-6">
                    {children}
                </div>
                <div className="flex justify-end space-x-3">
                    <button 
                        onClick={onClose} 
                        className="px-4 py-2 bg-muted/50 hover:bg-muted/70 text-white font-semibold rounded-md transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={onConfirm} 
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition-colors"
                    >
                        Confirm &amp; Clear
                    </button>
                </div>
            </div>
        </div>
    );
};