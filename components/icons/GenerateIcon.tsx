
import React from 'react';

export const GenerateIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 3-1.9 1.9a10 10 0 0 0-5.2 8.3 10 10 0 0 0 8.3 5.2 10 10 0 0 0 5.2-8.3c0-1.2-.2-2.3-.7-3.4" />
    <path d="M8 12h8" />
    <path d="M12 8v8" />
    <path d="M3 12h2" />
    <path d="m4.9 4.9 1.4 1.4" />
    <path d="M12 3V1" />
  </svg>
);
