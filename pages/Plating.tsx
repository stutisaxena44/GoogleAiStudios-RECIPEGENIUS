import React, { useState } from 'react';
import { PlatingIdea } from '../types';

const INITIAL_PLATING_IDEAS: PlatingIdea[] = [
  {
    title: "The Smear & Swoosh",
    technique: "Sauce Manipulation",
    description: "Create a dynamic base by placing a spoonful of purée and dragging it with the back of a spoon to create a tapered swoosh."
  },
  {
    title: "Vertical Stacking",
    technique: "Height Elevation",
    description: "Build the salad or main course upwards using a ring mold to create height and elegance, revealing layers of texture."
  },
  {
    title: "Minimalist Negative Space",
    technique: "Off-Center Placement",
    description: "Place the main component slightly off-center and leave substantial white space on the plate to draw focus and create balance."
  },
  {
    title: "The Deconstructed Tarte",
    technique: "Abstract Arrangement",
    description: "Scatter components like pastry crumbs, cream dollops, and fruit geometrically across the plate rather than in a traditional slice."
  },
  {
    title: "Floral Garnish Accents",
    technique: "Natural Embellishment",
    description: "Use edible flowers and microgreens placed with tweezers to add pops of vibrant color and a delicate finish to savory dishes."
  },
  {
    title: "Sauce Dots & Droplets",
    technique: "Precision Piping",
    description: "Pipe varied sizes of sauce dots in a crescent or linear pattern alongside the main protein for a refined, geometric look."
  }
];

const Plating: React.FC = () => {
  const [ideas] = useState<PlatingIdea[]>(INITIAL_PLATING_IDEAS);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-text-dark py-12 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
            <img 
                src="https://image.pollinations.ai/prompt/chef%20plating%20gourmet%20food%20fine%20dining%20photo?width=500&height=200&nologo=true&seed=plating_hero_real"
                className="w-full h-full object-cover"
                loading="eager"
            />
        </div>
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="relative z-10">
            <h1 className="font-serif text-4xl font-bold text-white mb-3 drop-shadow-md">The Art of Plating</h1>
            <p className="text-gray-200 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Elevate your home cooking with professional presentation techniques. Aesthetic plating turns a meal into an experience.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ideas.map((idea, idx) => {
            // Realistic fine dining photo, optimized resolution (240x180)
            const encodedPrompt = encodeURIComponent(`gourmet fine dining food plating ${idea.title} photo`);
            const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=240&height=180&nologo=true&seed=${idx}`;

            return (
            <div key={idx} className="group cursor-pointer">
                <div className="relative h-64 overflow-hidden rounded-2xl shadow-sm mb-4 bg-gray-50 border border-gray-100">
                <img 
                    src={imageUrl} 
                    alt={idea.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                />
                </div>
                <div className="px-1">
                    <h3 className="text-text-dark font-serif text-xl font-bold mb-1">{idea.title}</h3>
                    <p className="text-pastel-orange-dark font-bold text-[10px] uppercase tracking-widest mb-2">{idea.technique}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        {idea.description}
                    </p>
                </div>
            </div>
            );
        })}
        </div>
      </div>
    </div>
  );
};

export default Plating;