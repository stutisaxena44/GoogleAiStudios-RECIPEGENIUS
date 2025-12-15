import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Recipe, DietType, BudgetLevel, Difficulty } from '../types';
import RecipeCard from '../components/RecipeCard';

// Static data for instant load
const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'rec_pizza',
    name: 'Classic Margherita Pizza',
    description: 'A simple yet delicious Italian staple with fresh basil, mozzarella, and tomato sauce.',
    timeMinutes: 45,
    budget: BudgetLevel.MEDIUM,
    diet: DietType.VEG,
    difficulty: Difficulty.MEDIUM,
    region: 'Italy',
    ingredients: ['Pizza Dough', 'Tomato Sauce', 'Fresh Mozzarella', 'Basil']
  },
  {
    id: 'rec_butter_chicken',
    name: 'Creamy Butter Chicken',
    description: 'Tender chicken in a rich, spiced tomato and butter sauce, perfect with naan.',
    timeMinutes: 40,
    budget: BudgetLevel.MEDIUM,
    diet: DietType.NON_VEG,
    difficulty: Difficulty.MEDIUM,
    region: 'India',
    ingredients: ['Chicken', 'Butter', 'Tomato Puree', 'Cream', 'Spices']
  },
  {
    id: 'rec_avocado',
    name: 'Avocado Toast with Poached Egg',
    description: 'Crispy sourdough topped with smashed avocado and a perfectly runny poached egg.',
    timeMinutes: 15,
    budget: BudgetLevel.LOW,
    diet: DietType.EGG,
    difficulty: Difficulty.EASY,
    region: 'Global',
    ingredients: ['Sourdough Bread', 'Avocado', 'Eggs', 'Chili Flakes']
  },
  {
    id: 'rec_tacos',
    name: 'Traditional Beef Tacos',
    description: 'Corn tortillas filled with seasoned beef, cilantro, onions, and lime.',
    timeMinutes: 30,
    budget: BudgetLevel.LOW,
    diet: DietType.NON_VEG,
    difficulty: Difficulty.EASY,
    region: 'Mexico',
    ingredients: ['Ground Beef', 'Corn Tortillas', 'Onion', 'Cilantro', 'Lime']
  },
  {
    id: 'rec_pad_thai',
    name: 'Vegetable Pad Thai',
    description: 'Stir-fried rice noodles with tofu, peanuts, bean sprouts, and tangy tamarind sauce.',
    timeMinutes: 35,
    budget: BudgetLevel.MEDIUM,
    diet: DietType.VEG,
    difficulty: Difficulty.MEDIUM,
    region: 'Thailand',
    ingredients: ['Rice Noodles', 'Tofu', 'Peanuts', 'Bean Sprouts', 'Tamarind Paste']
  },
  {
    id: 'rec_salmon',
    name: 'Grilled Salmon with Asparagus',
    description: 'Healthy and elegant pan-seared salmon served with roasted asparagus.',
    timeMinutes: 25,
    budget: BudgetLevel.HIGH,
    diet: DietType.NON_VEG,
    difficulty: Difficulty.MEDIUM,
    region: 'Global',
    ingredients: ['Salmon Fillet', 'Asparagus', 'Lemon', 'Olive Oil']
  }
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  // Initialize with static data immediately
  const [trendingRecipes, setTrendingRecipes] = useState<Recipe[]>(INITIAL_RECIPES);
  const [dietFilter, setDietFilter] = useState<'All' | DietType.VEG | DietType.NON_VEG>('All');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const filteredRecipes = trendingRecipes.filter(r => {
    if (dietFilter === 'All') return true;
    return r.diet === dietFilter;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[320px] flex items-center justify-center text-center overflow-hidden bg-gray-100">
        {/* Full width hero image - Matching Preload URL for instant display */}
        <div className="absolute inset-0">
          <img 
            src="https://image.pollinations.ai/prompt/realistic%20delicious%20food%20table%20spread%20feast%20photo?width=480&height=270&nologo=true&seed=hero_real" 
            className="w-full h-full object-cover opacity-90" 
            alt="Hero" 
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/40 to-pastel-bg"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 mt-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-text-dark mb-4 drop-shadow-sm">
            RecipeGenius
          </h1>
          <p className="text-xl md:text-2xl text-text-main font-medium mb-8 font-sans drop-shadow-sm">
            Simple. Fast. Creative.
          </p>
          
          <form onSubmit={handleSearch} className="relative max-w-xl mx-auto transform hover:scale-105 transition-transform duration-300">
            <input
              type="text"
              placeholder="Search ingredients or recipes..."
              className="w-full pl-6 pr-14 py-4 rounded-full border-none shadow-xl focus:ring-4 focus:ring-pastel-orange/50 text-gray-700 placeholder-gray-500 font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              type="submit"
              className="absolute right-2 top-2 bottom-2 bg-pastel-orange hover:bg-pastel-orange-dark text-white rounded-full w-10 h-10 flex items-center justify-center shadow-md transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
          </form>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {/* Card 1: Find Recipes */}
           <div onClick={() => navigate('/search')} className="bg-white p-6 rounded-3xl shadow-soft hover:shadow-2xl transition-all duration-300 cursor-pointer group text-center border border-white">
              <div className="w-16 h-16 mx-auto bg-pastel-yellow rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform overflow-hidden shadow-inner border-2 border-white">
                <img 
                    src="https://image.pollinations.ai/prompt/fresh%20raw%20vegetables%20ingredients%20food%20photo?width=100&height=100&nologo=true&seed=icon_search_real" 
                    className="w-full h-full object-cover"
                    alt="Search"
                    loading="eager"
                    decoding="async"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-text-dark mb-1">Find Recipes</h3>
              <p className="text-gray-500 text-xs">Discover dishes by ingredients.</p>
           </div>
           
           {/* Card 2: Mood Matcher */}
           <div onClick={() => navigate('/mood')} className="bg-white p-6 rounded-3xl shadow-soft hover:shadow-2xl transition-all duration-300 cursor-pointer group text-center border border-white">
              <div className="w-16 h-16 mx-auto bg-pastel-orange rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform overflow-hidden shadow-inner border-2 border-white">
                <img 
                    src="https://image.pollinations.ai/prompt/delicious%20pasta%20bowl%20comfort%20food%20photo?width=100&height=100&nologo=true&seed=icon_mood_real" 
                    className="w-full h-full object-cover"
                    alt="Mood"
                    loading="eager"
                    decoding="async"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-text-dark mb-1">Mood Matcher</h3>
              <p className="text-gray-500 text-xs">Let your mood decide.</p>
           </div>

           {/* Card 3: Plating Studio */}
           <div onClick={() => navigate('/plating')} className="bg-white p-6 rounded-3xl shadow-soft hover:shadow-2xl transition-all duration-300 cursor-pointer group text-center border border-white">
              <div className="w-16 h-16 mx-auto bg-pastel-green rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform overflow-hidden shadow-inner border-2 border-white">
                <img 
                    src="https://image.pollinations.ai/prompt/gourmet%20fine%20dining%20plated%20food%20photo?width=100&height=100&nologo=true&seed=icon_plating_real" 
                    className="w-full h-full object-cover"
                    alt="Plating"
                    loading="eager"
                    decoding="async"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-text-dark mb-1">Plating Studio</h3>
              <p className="text-gray-500 text-xs">Professional aesthetic tips.</p>
           </div>
        </div>
      </section>

      {/* Trending Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h2 className="font-serif text-3xl font-bold text-text-dark">
            Fresh from the Kitchen
          </h2>
          
          <div className="mt-4 md:mt-0 bg-white p-1 rounded-full shadow-sm border border-gray-100 flex">
            {[
              { label: 'All', value: 'All' },
              { label: 'Veg', value: DietType.VEG },
              { label: 'Non-Veg', value: DietType.NON_VEG }
            ].map(opt => (
              <button
                key={opt.label}
                onClick={() => setDietFilter(opt.value as any)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  dietFilter === opt.value 
                  ? 'bg-pastel-green-dark text-white shadow-md' 
                  : 'text-gray-500 hover:text-pastel-green-dark'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;