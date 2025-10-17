
import React from 'react';
import type { Recipe } from '../types';
import { ClockIcon } from './icons/ClockIcon';
import { UsersIcon } from './icons/UsersIcon';

interface RecipeDisplayProps {
  recipe: Recipe;
}

const InfoCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
    <div className="flex flex-col items-center justify-center bg-emerald-50 rounded-lg p-4 text-center">
        <div className="text-emerald-500">{icon}</div>
        <span className="text-sm font-medium text-gray-600 mt-1">{label}</span>
        <span className="text-lg font-bold text-gray-800">{value}</span>
    </div>
);


export const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden animate-fade-in">
      <div className="p-6 md:p-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">{recipe.recipeName}</h2>
        <p className="text-gray-600 mb-6">{recipe.description}</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            <InfoCard icon={<ClockIcon className="w-7 h-7" />} label="Prep Time" value={recipe.prepTime} />
            <InfoCard icon={<ClockIcon className="w-7 h-7" />} label="Cook Time" value={recipe.cookTime} />
            <InfoCard icon={<UsersIcon className="w-7 h-7" />} label="Servings" value={recipe.servings} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-emerald-500 pb-2">Ingredients</h3>
                <ul className="space-y-2 list-disc list-inside text-gray-700">
                    {recipe.ingredients.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-emerald-500 pb-2">Instructions</h3>
                <ol className="space-y-3 text-gray-700">
                    {recipe.instructions.map((step, index) => (
                        <li key={index} className="flex items-start">
                           <span className="flex-shrink-0 bg-emerald-500 text-white font-bold rounded-full h-6 w-6 text-sm flex items-center justify-center mr-3 mt-1">{index + 1}</span>
                           <span>{step}</span>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
      </div>
    </div>
  );
};
