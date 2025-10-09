import React from 'react';

interface SyntaxHighlightProps {
    json: object;
}

const escapeHtml = (unsafe: string): string => {
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}

export const SyntaxHighlight: React.FC<SyntaxHighlightProps> = ({ json }) => {
    const jsonString = JSON.stringify(json, null, 2);
    // Color palette: keys=accent-blue, strings=orange, numbers/bools=purple
    const highlighted = jsonString.replace(
        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
        (match) => {
            let cls = 'text-[#a78bfa]'; // number, boolean, null
            if (/^"/.test(match)) {
                if (/:$/.test(match)) {
                    cls = 'text-accent-blue'; // key
                } else {
                    cls = 'text-[#f59e0b]'; // string
                }
            }
            // Escape the raw match to prevent HTML injection before wrapping in a span
            return `<span class="${cls}">${escapeHtml(match)}</span>`;
        }
    );
    return <pre className="text-xs text-text-cream" dangerouslySetInnerHTML={{ __html: highlighted }} />;
};