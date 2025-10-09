import React from 'react';

interface IconProps {
    className?: string;
}

export const ThermostatIcon: React.FC<IconProps> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 11.25a3 3 0 100-5.625 3 3 0 000 5.625zM12 11.25V18" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75H8.25" />
    </svg>
);
