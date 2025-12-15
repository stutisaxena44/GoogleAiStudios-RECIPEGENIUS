import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 group">
              <span className="font-serif text-3xl font-bold tracking-tight text-text-dark group-hover:text-pastel-orange-dark transition-colors">
                RecipeGenius
              </span>
              <span className="ml-2 text-xs font-sans text-pastel-orange-dark font-bold uppercase tracking-widest hidden sm:inline-block">
                Smart Cooking
              </span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {[
                { name: 'Home', path: '/' },
                { name: 'Find Recipes', path: '/search' },
                { name: 'Mood Matcher', path: '/mood' },
                { name: 'Plating Studio', path: '/plating' },
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    isActive(item.path) 
                      ? 'bg-pastel-orange text-white shadow-soft' 
                      : 'text-text-main hover:bg-pastel-bg hover:text-pastel-orange-dark'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="md:hidden">
             <button className="text-text-dark p-2">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;