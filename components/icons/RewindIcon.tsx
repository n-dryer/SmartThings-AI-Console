import React from 'react';

interface IconProps {
    className?: string;
}

export const RewindIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12.066 12.8a1 1 0 000-1.6L6.733 7.2A1 1 0 005 8v8a1 1 0 001.733.8l5.333-3.599z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.066 12.8a1 1 0 000-1.6l-5.333-3.6a1 1 0 00-1.733.8v8a1 1 0 001.733.8l5.333-3.599z" />
  </svg>
);
