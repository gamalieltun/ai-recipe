import React, { useState, KeyboardEvent } from 'react';
import { CUISINE_OPTIONS, DIET_OPTIONS } from '../constants';
import { Pill } from './Pill';
import { GenerateIcon } from './icons/GenerateIcon';

interface RecipeFormProps {
  onGenerate: (ingredients: string[], cuisine: string, diet: string, servings: string) => void;
  isLoading: boolean;
}

export const RecipeForm: React.FC<RecipeFormProps> = ({ onGenerate, isLoading }) => {
  const [ingredients, setIngredients] = useState<string[]>(['Tomatoes', 'Onion', 'Garlic']);
  const [currentIngredient, setCurrentIngredient] = useState<string>('');
  const [cuisine, setCuisine] = useState<string>(CUISINE_OPTIONS[0]);
  const [diet, setDiet] = useState<string>(DIET_OPTIONS[0]);
  const [servings, setServings] = useState<string>('4');

  const handleAddIngredient = () => {
    if (currentIngredient.trim() && !ingredients.includes(currentIngredient.trim())) {
      setIngredients([...ingredients, currentIngredient.trim()]);
      setCurrentIngredient('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddIngredient();
    }
  };

  const removeIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter(ing => ing !== ingredientToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ingredients.length > 0) {
      onGenerate(ingredients, cuisine, diet, servings);
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-200">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="ingredients" className="block text-lg font-medium text-gray-700 mb-2">
            What ingredients do you have?
          </label>
          <div className="flex flex-col">
            <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-emerald-500 transition duration-200">
              <input
                id="ingredients"
                type="text"
                value={currentIngredient}
                onChange={(e) => setCurrentIngredient(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type an ingredient and press Enter..."
                className="flex-grow p-3 border-none focus:ring-0 rounded-l-lg"
              />
              <button
                type="button"
                onClick={handleAddIngredient}
                className="bg-emerald-500 text-white px-4 py-3 rounded-r-lg font-semibold hover:bg-emerald-600 transition-colors duration-200 disabled:bg-gray-300"
                disabled={!currentIngredient.trim()}
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {ingredients.map((ing, index) => (
                <Pill key={index} text={ing} onRemove={() => removeIngredient(ing)} />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label htmlFor="cuisine" className="block text-lg font-medium text-gray-700 mb-2">
              Cuisine Type
            </label>
            <select
              id="cuisine"
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
            >
              {CUISINE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="diet" className="block text-lg font-medium text-gray-700 mb-2">
              Dietary Restrictions
            </label>
            <select
              id="diet"
              value={diet}
              onChange={(e) => setDiet(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
            >
              {DIET_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="servings" className="block text-lg font-medium text-gray-700 mb-2">
              Servings
            </label>
            <input
              id="servings"
              type="number"
              value={servings}
              onChange={(e) => setServings(e.target.value)}
              min="1"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
              placeholder="e.g., 4"
            />
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading || ingredients.length === 0}
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white font-bold py-4 px-6 rounded-lg shadow-md hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
          >
            <GenerateIcon className="w-6 h-6"/>
            {isLoading ? 'Generating...' : 'Generate Recipe'}
          </button>
        </div>
      </form>
    </div>
  );
};