import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Recipe, DietType, Difficulty } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  const navigate = useNavigate();
  const encodedName = encodeURIComponent(recipe.name);
  
  // OPTIMIZATION:
  // 1. "cooked dish {name} close up" for extremely specific relevance.
  // 2. Reduced dimensions (240x160) for lightning fast load on grid.
  // 3. Consistent seed based on name for caching.
  const imageUrl = `https://image.pollinations.ai/prompt/cooked%20dish%20${encodedName}%20close%20up%20food%20photo?width=240&height=160&nologo=true&seed=${encodedName}`;

  const getDiffColor = (d: Difficulty) => {
    switch(d) {
      case Difficulty.EASY: return 'bg-green-100 text-green-700';
      case Difficulty.MEDIUM: return 'bg-yellow-100 text-yellow-700';
      case Difficulty.HARD: return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div 
      className="bg-white rounded-2xl shadow-soft hover:shadow-soft-hover transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col h-full border border-gray-50"
      onClick={() => navigate(`/recipe/${encodeURIComponent(recipe.name)}`)}
    >
      <div className="relative h-40 overflow-hidden bg-gray-100">
        <img
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          src={imageUrl}
          alt={recipe.name}
          loading="eager" 
          decoding="async"
        />
        {/* subtle gradient overlay for text readability if needed */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
        
        <div className="absolute top-3 left-3 flex gap-2">
           <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-sm ${getDiffColor(recipe.difficulty || Difficulty.MEDIUM)}`}>
             {recipe.difficulty || 'Medium'}
           </span>
        </div>
      </div>
      
      <div className="p-5 flex flex-1 flex-col">
        <h3 className="font-serif text-lg font-bold text-text-dark mb-2 group-hover:text-pastel-orange-dark transition-colors line-clamp-2">
          {recipe.name}
        </h3>
        
        <div className="flex items-center space-x-4 mb-3 text-xs font-semibold text-gray-500">
           <span className="flex items-center">
             ⏱ {recipe.timeMinutes}m
           </span>
           <span className={`${
             recipe.diet === DietType.VEG ? 'text-green-600' : 
             recipe.diet === DietType.NON_VEG ? 'text-red-500' : 'text-yellow-600'
           }`}>
             {recipe.diet}
           </span>
        </div>

        <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-4 flex-1">
          {recipe.description}
        </p>

        <button className="w-full mt-auto py-2 rounded-xl bg-pastel-bg text-text-dark font-bold text-xs hover:bg-pastel-orange hover:text-white transition-colors uppercase tracking-wide">
          View Recipe
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;