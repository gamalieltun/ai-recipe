
import React from 'react';
import { CloseIcon } from './icons/CloseIcon';

interface PillProps {
  text: string;
  onRemove: () => void;
}

export const Pill: React.FC<PillProps> = ({ text, onRemove }) => {
  return (
    <div className="flex items-center bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1.5 rounded-full">
      <span>{text}</span>
      <button
        onClick={onRemove}
        className="ml-2 -mr-1 p-0.5 rounded-full hover:bg-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        aria-label={`Remove ${text}`}
      >
        <CloseIcon className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
