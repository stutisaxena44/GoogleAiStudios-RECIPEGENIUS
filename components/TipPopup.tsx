import React, { useState, useEffect } from 'react';
import { fetchCookingTip } from '../services/geminiService';

const TipPopup: React.FC = () => {
  const [tip, setTip] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const init = async () => {
      // Small delay to allow initial page render to settle
      await new Promise(r => setTimeout(r, 2000));
      await getNewTip();
    };
    init();

    // Fetch a new tip every 2 minutes
    const interval = setInterval(() => {
        getNewTip();
    }, 120000); 

    return () => clearInterval(interval);
  }, []);

  const getNewTip = async () => {
    const newTip = await fetchCookingTip();
    setTip(newTip);
    // Auto slide out briefly when a new tip arrives to notify user
    setIsOpen(true);
    setTimeout(() => setIsOpen(false), 6000);
  };

  return (
    <div 
      className={`fixed top-32 right-0 z-50 flex items-start transition-transform duration-500 ease-in-out transform ${
        isOpen ? 'translate-x-0' : 'translate-x-72'
      }`}
    >
      {/* Toggle Tab - Always visible (on the left of the drawer) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-12 h-12 bg-pastel-orange text-white rounded-l-xl shadow-[-2px_4px_10px_rgba(0,0,0,0.1)] hover:bg-pastel-orange-dark hover:w-14 transition-all duration-300"
        title="Chef's Secret Tip"
      >
        <span className="text-2xl filter drop-shadow-sm">💡</span>
      </button>

      {/* Content Drawer */}
      <div className="w-72 bg-white/95 backdrop-blur-md p-6 rounded-bl-3xl shadow-xl border-l border-b border-white flex flex-col min-h-[160px]">
        <div className="flex justify-between items-center mb-3 border-b border-gray-100 pb-2">
            <h4 className="font-serif font-bold text-text-dark text-sm tracking-widest uppercase">
              Chef's Secret
            </h4>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-gray-400 hover:text-pastel-orange-dark transition-colors text-xl leading-none"
            >
              &times;
            </button>
        </div>
        
        <div className="flex-grow flex items-center">
            <p className="text-sm text-gray-600 italic leading-relaxed font-medium">
            "{tip || "Sharpening your knives..."}"
            </p>
        </div>

        <button 
            onClick={getNewTip}
            className="mt-4 self-end text-xs font-bold text-pastel-orange hover:text-pastel-orange-dark uppercase tracking-wide flex items-center gap-1 transition-colors"
        >
            Next Tip 
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>
    </div>
  );
};

export default TipPopup;