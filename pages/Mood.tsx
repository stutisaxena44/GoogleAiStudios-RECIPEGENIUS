import React, { useState } from 'react';
import { fetchMoodRecipes } from '../services/geminiService';
import { Recipe } from '../types';
import RecipeCard from '../components/RecipeCard';

const QUESTIONS = [
  {
    question: "What's the vibe right now?",
    options: ["Cozy & Comforting", "Fresh & Light", "Spicy & Exciting", "Sweet & Indulgent"]
  },
  {
    question: "What flavor profile are you craving?",
    options: ["Savory & Umami", "Tangy & Zesty", "Rich & Creamy", "Smoky & BBQ"]
  },
  {
    question: "How hungry are you?",
    options: ["Starving (Full Meal)", "Peckish (Snack)", "Dessert Stomach Only", "Something Quick"]
  }
];

const Mood: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [results, setResults] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);

  const handleOptionSelect = async (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      // Finished
      setStep(step + 1);
      setLoading(true);
      const recipes = await fetchMoodRecipes(newAnswers);
      setResults(recipes);
      setLoading(false);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers([]);
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-pastel-bg flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-5xl">
        <h1 className="font-serif text-4xl font-bold text-text-dark mb-2 text-center">Mood Matcher</h1>
        <p className="text-gray-500 text-center mb-12">Answer 3 questions to find your perfect meal.</p>

        {step < QUESTIONS.length ? (
          <div className="bg-white rounded-3xl p-8 shadow-soft max-w-3xl mx-auto border border-white">
            <div className="mb-6 flex justify-between items-center text-xs font-bold text-pastel-orange-dark uppercase tracking-widest">
              <span>Question {step + 1} of {QUESTIONS.length}</span>
              <span>{Math.round(((step) / QUESTIONS.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2 mb-8 overflow-hidden">
              <div 
                className="bg-pastel-orange h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${((step) / QUESTIONS.length) * 100}%` }}
              ></div>
            </div>
            
            <h2 className="font-serif text-3xl font-bold text-text-dark mb-8 text-center">
              {QUESTIONS[step].question}
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {QUESTIONS[step].options.map((opt, idx) => {
                const encodedOpt = encodeURIComponent(opt);
                // Optimized resolution (150x150) for fast mood image loading
                const imageUrl = `https://image.pollinations.ai/prompt/realistic%20delicious%20food%20photo%20representing%20${encodedOpt}?width=150&height=150&nologo=true&seed=${encodedOpt}`;
                
                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(opt)}
                    className="flex flex-col items-center p-4 border border-gray-100 rounded-2xl hover:border-pastel-orange hover:shadow-soft hover:bg-white transition-all duration-200 group bg-gray-50 overflow-hidden"
                  >
                    <img 
                      src={imageUrl} 
                      alt={opt} 
                      className="w-full h-24 mb-4 object-cover rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-sm"
                      loading="eager"
                    />
                    <span className="font-bold text-text-dark text-center text-sm group-hover:text-pastel-orange transition-colors">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            {loading ? (
              <div className="text-center py-20 bg-white rounded-3xl shadow-soft">
                 <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-pastel-orange mb-6"></div>
                 <p className="text-text-dark text-xl font-serif">Analyzing your cravings...</p>
              </div>
            ) : (
              <div>
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-serif font-bold text-text-dark mb-2">Your Curated Menu</h2>
                  <p className="text-gray-500 text-sm">Based on: {answers.join(', ')}</p>
                  <button 
                    onClick={resetQuiz}
                    className="mt-4 text-pastel-orange-dark font-bold hover:underline text-xs uppercase tracking-wide"
                  >
                    Take Quiz Again
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {results.map(r => (
                    <RecipeCard key={r.id} recipe={r} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Mood;