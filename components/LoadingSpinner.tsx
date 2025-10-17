
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="w-12 h-12 border-4 border-t-4 border-gray-200 border-t-emerald-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-lg font-medium text-gray-600">Generating your culinary masterpiece...</p>
      <p className="text-sm text-gray-500">This might take a moment.</p>
    </div>
  );
};
