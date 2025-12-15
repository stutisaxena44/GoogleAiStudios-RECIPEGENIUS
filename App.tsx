import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Search from './pages/Search';
import Mood from './pages/Mood';
import Plating from './pages/Plating';
import RecipeDetail from './pages/RecipeDetail';
import TipPopup from './components/TipPopup';

const App: React.FC = () => {
  return (
    <Router>
      <div className="font-sans text-text-main bg-pastel-bg min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/mood" element={<Mood />} />
            <Route path="/plating" element={<Plating />} />
            <Route path="/recipe/:name" element={<RecipeDetail />} />
          </Routes>
        </main>
        <TipPopup />
        
        <footer className="bg-white border-t border-gray-100 py-12 text-center">
           <p className="mb-2 font-serif text-2xl font-bold text-text-dark">RecipeGenius</p>
           <p className="text-sm text-gray-400">Cook with creativity. Powered by Gemini.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;