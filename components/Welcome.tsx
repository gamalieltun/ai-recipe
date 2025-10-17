
import React from 'react';
import { ChefHatIcon } from './icons/ChefHatIcon';

export const Welcome: React.FC = () => {
  return (
    <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-200">
      <div className="flex justify-center mb-4">
        <ChefHatIcon className="w-16 h-16 text-emerald-500" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800">Welcome to the AI Recipe Generator</h2>
      <p className="mt-2 text-gray-600 max-w-md mx-auto">
        Don't know what to cook? Simply add the ingredients you have on hand, select your preferences, and let our AI chef whip up a unique recipe just for you!
      </p>
    </div>
  );
};
