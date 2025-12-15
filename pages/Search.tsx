import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchRecipes } from '../services/geminiService';
import { Recipe, DietType, BudgetLevel, SortOption, Difficulty } from '../types';
import RecipeCard from '../components/RecipeCard';

// Static data for instant load on Search page
const INITIAL_SEARCH_RECIPES: Recipe[] = [
  {
    id: 'search_pasta',
    name: 'Creamy Mushroom Risotto',
    description: 'Rich and creamy Italian rice dish with earthy mushrooms and parmesan.',
    timeMinutes: 40,
    budget: BudgetLevel.MEDIUM,
    diet: DietType.VEG,
    difficulty: Difficulty.MEDIUM,
    region: 'Italy',
    ingredients: ['Arborio Rice', 'Mushrooms', 'Vegetable Broth', 'Parmesan']
  },
  {
    id: 'search_burger',
    name: 'Classic Smash Burger',
    description: 'Juicy beef patty smashed thin with crispy edges, topped with melted cheese.',
    timeMinutes: 20,
    budget: BudgetLevel.MEDIUM,
    diet: DietType.NON_VEG,
    difficulty: Difficulty.EASY,
    region: 'USA',
    ingredients: ['Ground Beef', 'Cheese', 'Bun', 'Pickles']
  },
  {
    id: 'search_sushi',
    name: 'Spicy Tuna Roll',
    description: 'Fresh sushi roll with spicy tuna filling, cucumber, and sesame seeds.',
    timeMinutes: 45,
    budget: BudgetLevel.HIGH,
    diet: DietType.NON_VEG,
    difficulty: Difficulty.HARD,
    region: 'Japan',
    ingredients: ['Sushi Rice', 'Tuna', 'Nori', 'Spicy Mayo']
  },
  {
    id: 'search_salad',
    name: 'Greek Salad',
    description: 'Refreshing salad with cucumbers, tomatoes, olives, and feta cheese.',
    timeMinutes: 10,
    budget: BudgetLevel.LOW,
    diet: DietType.VEG,
    difficulty: Difficulty.EASY,
    region: 'Greece',
    ingredients: ['Cucumber', 'Tomato', 'Feta Cheese', 'Olives']
  },
  {
    id: 'search_curry',
    name: 'Thai Green Curry',
    description: 'Aromatic coconut curry with green chilies, thai basil, and bamboo shoots.',
    timeMinutes: 35,
    budget: BudgetLevel.MEDIUM,
    diet: DietType.VEG,
    difficulty: Difficulty.MEDIUM,
    region: 'Thailand',
    ingredients: ['Coconut Milk', 'Green Curry Paste', 'Bamboo Shoots', 'Basil']
  },
  {
    id: 'search_pancakes',
    name: 'Fluffy Blueberry Pancakes',
    description: 'Thick and soft pancakes filled with fresh bursting blueberries.',
    timeMinutes: 25,
    budget: BudgetLevel.LOW,
    diet: DietType.EGG,
    difficulty: Difficulty.EASY,
    region: 'Global',
    ingredients: ['Flour', 'Blueberries', 'Milk', 'Eggs']
  }
];

const Search: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  // Initialize with static data if no query, otherwise empty array to wait for fetch
  const [recipes, setRecipes] = useState<Recipe[]>(query ? [] : INITIAL_SEARCH_RECIPES);
  const [loading, setLoading] = useState(!!query);
  const [searchTerm, setSearchTerm] = useState(query);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filters State
  const [dietFilter, setDietFilter] = useState<DietType | 'All'>('All');
  const [budgetFilter, setBudgetFilter] = useState<BudgetLevel | 'All'>('All');
  const [diffFilter, setDiffFilter] = useState<Difficulty | 'All'>('All');
  const [sortOption, setSortOption] = useState<SortOption>(SortOption.TIME_ASC);

  useEffect(() => {
    if (query) {
      loadRecipes(query);
    } else {
      // If query is cleared, revert to initial static list
      setRecipes(INITIAL_SEARCH_RECIPES);
      setLoading(false);
    }
  }, [query]);

  const loadRecipes = async (q: string) => {
    setLoading(true);
    const results = await fetchRecipes(q);
    setRecipes(results);
    setLoading(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: searchTerm });
  };

  // Filter and Sort Logic
  const processedRecipes = recipes
    .filter(r => {
      if (dietFilter !== 'All' && r.diet !== dietFilter) return false;
      if (budgetFilter !== 'All' && r.budget !== budgetFilter) return false;
      if (diffFilter !== 'All' && r.difficulty !== diffFilter) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortOption) {
        case SortOption.TIME_ASC: return a.timeMinutes - b.timeMinutes;
        case SortOption.TIME_DESC: return b.timeMinutes - a.timeMinutes;
        case SortOption.BUDGET_ASC:
          const bVal = (l: BudgetLevel) => l === BudgetLevel.LOW ? 0 : l === BudgetLevel.MEDIUM ? 1 : 2;
          return bVal(a.budget) - bVal(b.budget);
        case SortOption.BUDGET_DESC:
          const bVal2 = (l: BudgetLevel) => l === BudgetLevel.LOW ? 0 : l === BudgetLevel.MEDIUM ? 1 : 2;
          return bVal2(b.budget) - bVal2(a.budget);
        default: return 0;
      }
    });

  return (
    <div className="min-h-screen bg-pastel-bg pt-8 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header & Search Bar */}
        <div className="flex flex-col items-center justify-center mb-10">
           <h1 className="font-serif text-4xl font-bold text-text-dark mb-6 text-center">
             {query ? `Results for "${query}"` : 'Discover Recipes'}
           </h1>
           
           <div className="w-full max-w-2xl flex flex-col sm:flex-row gap-4">
             <form onSubmit={handleSearchSubmit} className="flex-1 flex shadow-soft rounded-xl overflow-hidden">
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search recipes (e.g., Pasta, Vegan, Spicy)..."
                  className="flex-1 bg-white border-none px-6 py-4 text-gray-700 focus:ring-2 focus:ring-pastel-orange outline-none"
                />
                <button type="submit" className="bg-pastel-orange text-white px-6 font-bold hover:bg-pastel-orange-dark transition-colors">
                  Search
                </button>
             </form>
             
             {/* Small Sort/Filter Button */}
             <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`px-6 py-3 rounded-xl font-bold shadow-soft transition-all flex items-center justify-center gap-2 ${
                  showFilters ? 'bg-text-dark text-white' : 'bg-white text-text-dark hover:bg-gray-50'
                }`}
             >
                <span>⚙️ Filter</span>
             </button>
           </div>
           
           {/* Collapsible Filter Panel */}
           <div className={`w-full max-w-4xl mt-6 transition-all duration-300 ease-in-out overflow-hidden ${showFilters ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-6">
                 
                 {/* Sort Column */}
                 <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-2">Sort Order</h4>
                    <select 
                      className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-pastel-orange"
                      value={sortOption}
                      onChange={(e) => setSortOption(e.target.value as SortOption)}
                    >
                      {Object.values(SortOption).map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                 </div>

                 {/* Diet Column */}
                 <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-2">Diet Preference</h4>
                    <div className="flex flex-wrap gap-2">
                       {['All', ...Object.values(DietType)].map(t => (
                          <button
                            key={t}
                            onClick={() => setDietFilter(t as any)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                               dietFilter === t 
                               ? 'bg-pastel-green text-white shadow-sm' 
                               : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                            }`}
                          >
                             {t}
                          </button>
                       ))}
                    </div>
                 </div>

                 {/* Difficulty Column */}
                 <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-2">Difficulty</h4>
                    <div className="flex flex-wrap gap-2">
                      {['All', ...Object.values(Difficulty)].map(d => (
                          <button
                             key={d}
                             onClick={() => setDiffFilter(d as any)}
                             className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                               diffFilter === d 
                               ? 'bg-pastel-yellow text-text-dark shadow-sm' 
                               : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                             }`}
                          >
                             {d}
                          </button>
                      ))}
                    </div>
                 </div>

              </div>
           </div>
        </div>

        {/* Results Grid */}
        <main>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {[1,2,3,4,5,6].map(n => (
                 <div key={n} className="bg-white rounded-2xl shadow-sm overflow-hidden h-80 animate-pulse border border-gray-100">
                    <div className="h-48 bg-gray-100"></div>
                    <div className="p-6 space-y-3">
                       <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                       <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                    </div>
                 </div>
               ))}
            </div>
          ) : processedRecipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {processedRecipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl shadow-soft border border-gray-50 mx-auto max-w-2xl">
              <img 
                 src="https://image.pollinations.ai/prompt/realistic%20empty%20white%20dinner%20plate%20top%20view%20photo?width=200&height=200&nologo=true&seed=empty_state_real" 
                 alt="Empty"
                 className="w-48 h-48 mx-auto mb-4 object-cover opacity-80"
                 loading="eager"
              />
              <h3 className="text-2xl font-serif font-bold text-text-dark mb-2">No recipes found</h3>
              <p className="text-gray-400">Try adjusting your filters or search for something else.</p>
              <button 
                 onClick={() => {
                   setDietFilter('All');
                   setBudgetFilter('All');
                   setDiffFilter('All');
                   setSortOption(SortOption.TIME_ASC);
                 }}
                 className="mt-6 text-pastel-orange font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </main>

      </div>
    </div>
  );
};

export default Search;