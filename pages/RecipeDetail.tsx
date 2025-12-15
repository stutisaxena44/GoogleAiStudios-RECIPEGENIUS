import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchRecipeDetails } from '../services/geminiService';
import { RecipeDetail } from '../types';

const RecipeDetailPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<RecipeDetail | null>(null);
  const [loading, setLoading] = useState(true);

  // Immediate Image Generation based on URL param. 
  // Updated to "realistic delicious food photo" style with optimized resolution (400x225).
  const displayName = name ? decodeURIComponent(name) : '';
  const imageUrl = `https://image.pollinations.ai/prompt/cooked%20dish%20${encodeURIComponent(displayName)}%20close%20up%20food%20photo?width=400&height=225&nologo=true`;

  useEffect(() => {
    if (displayName) {
      loadDetails(displayName);
    }
  }, [displayName]);

  const loadDetails = async (n: string) => {
    setLoading(true);
    const data = await fetchRecipeDetails(n);
    setRecipe(data);
    setLoading(false);
  };

  if (!displayName) {
      return <div>Invalid Recipe</div>;
  }

  return (
    <div className="min-h-screen bg-pastel-bg pb-20">
      {/* Hero Image Section - Renders IMMEDIATELY */}
      <div className="relative h-64 w-full bg-gray-200 overflow-hidden">
        <img 
            src={imageUrl} 
            className="w-full h-full object-cover" 
            alt={displayName} 
            loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 max-w-7xl mx-auto">
           <button 
             onClick={() => navigate(-1)} 
             className="mb-4 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white text-xs font-bold transition-colors"
           >
             ← Back
           </button>
           <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-md">{displayName}</h1>
           
           {/* Metadata badges */}
           <div className="flex flex-wrap gap-3 text-white font-medium text-xs">
              {recipe ? (
                  <>
                    <span className="bg-pastel-orange px-3 py-1 rounded-full shadow-sm">{recipe.difficulty}</span>
                    <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full shadow-sm">⏱ {recipe.timeMinutes} mins</span>
                    <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full shadow-sm">💰 {recipe.budget}</span>
                    <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full shadow-sm">🥗 {recipe.diet}</span>
                  </>
              ) : (
                  // Loading placeholders for badges
                  <>
                    <span className="bg-white/20 animate-pulse px-8 py-1 rounded-full"></span>
                    <span className="bg-white/20 animate-pulse px-8 py-1 rounded-full"></span>
                  </>
              )}
           </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        
        {loading ? (
             /* Loading Skeleton for Content */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-soft h-64 animate-pulse"></div>
                    <div className="bg-white p-8 rounded-3xl shadow-soft h-40 animate-pulse"></div>
                </div>
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-soft h-96 animate-pulse"></div>
                </div>
            </div>
        ) : recipe ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in-up">
                {/* Left Column: Ingredients & Utensils */}
                <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-50">
                    <h3 className="font-serif text-xl font-bold text-text-dark mb-4 flex items-center">
                        <span className="text-2xl mr-2">🥕</span> Ingredients
                    </h3>
                    <ul className="space-y-2 text-sm">
                        {(recipe.fullIngredients || []).map((ing, idx) => (
                        <li key={idx} className="flex items-start text-gray-600 leading-relaxed border-b border-gray-50 pb-2 last:border-0">
                            <span className="text-pastel-orange mr-2 font-bold">•</span>
                            {ing}
                        </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-50">
                    <h3 className="font-serif text-xl font-bold text-text-dark mb-4 flex items-center">
                        <span className="text-2xl mr-2">🥄</span> Utensils
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {(recipe.utensils || []).map((item, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-bold">
                            {item}
                        </span>
                        ))}
                    </div>
                </div>
                </div>

                {/* Right Column: Instructions & Tips */}
                <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-8 rounded-3xl shadow-soft border border-gray-50">
                    <h3 className="font-serif text-2xl font-bold text-text-dark mb-6 flex items-center">
                        <span className="text-2xl mr-3">👨‍🍳</span> Instructions
                    </h3>
                    <div className="space-y-6">
                        {(recipe.steps || []).map((step, idx) => (
                        <div key={idx} className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pastel-bg text-pastel-orange-dark font-bold flex items-center justify-center text-sm border border-pastel-orange-dark">
                            {idx + 1}
                            </div>
                            <p className="text-base text-gray-700 leading-relaxed pt-1">
                            {step}
                            </p>
                        </div>
                        ))}
                    </div>
                </div>

                {recipe.tips && recipe.tips.length > 0 && (
                    <div className="bg-pastel-yellow/30 p-6 rounded-3xl border border-pastel-yellow shadow-sm">
                        <h3 className="font-serif text-lg font-bold text-text-dark mb-3 flex items-center">
                        <span className="text-xl mr-2">💡</span> Chef's Tips
                        </h3>
                        <ul className="space-y-2">
                        {recipe.tips.map((tip, idx) => (
                            <li key={idx} className="flex items-start text-gray-700 italic text-sm">
                                <span className="mr-2">✨</span> {tip}
                            </li>
                        ))}
                        </ul>
                    </div>
                )}
                </div>
            </div>
        ) : (
            <div className="text-center py-20">
                <h3 className="text-xl text-gray-500">Could not load details.</h3>
            </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetailPage;