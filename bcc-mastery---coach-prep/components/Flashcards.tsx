
import React, { useState } from 'react';
import { INITIAL_FLASHCARDS } from '../constants';
import { ChevronLeft, ChevronRight, Rotate3d, Check, X } from 'lucide-react';

const Flashcards: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const cards = INITIAL_FLASHCARDS;

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIdx((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIdx((prev) => (prev - 1 + cards.length) % cards.length);
    }, 150);
  };

  return (
    <div className="max-w-lg mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">Knowledge Sprinters</h2>
        <p className="text-gray-500">Quick memorization of core coaching concepts.</p>
      </div>

      <div className="relative h-96 perspective-1000">
        <div 
          onClick={() => setIsFlipped(!isFlipped)}
          className={`relative w-full h-full transition-all duration-500 transform-style-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
        >
          {/* Front */}
          <div className="absolute inset-0 w-full h-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100 flex flex-col items-center justify-center text-center backface-hidden">
            <span className="text-blue-500 text-xs font-bold uppercase tracking-widest mb-4">
              {cards[currentIdx].category}
            </span>
            <h3 className="text-3xl font-bold text-gray-800 leading-tight">
              {cards[currentIdx].front}
            </h3>
            <div className="absolute bottom-6 flex items-center gap-2 text-gray-400 text-sm font-medium">
              <Rotate3d size={16} /> Click to flip
            </div>
          </div>

          {/* Back */}
          <div className="absolute inset-0 w-full h-full bg-blue-600 text-white rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center text-center rotate-y-180 backface-hidden">
            <h4 className="text-sm font-bold uppercase tracking-widest opacity-70 mb-4">Definition</h4>
            <p className="text-xl leading-relaxed font-medium">
              {cards[currentIdx].back}
            </p>
            <div className="absolute bottom-6 flex items-center gap-2 text-blue-200 text-sm font-medium">
              <Rotate3d size={16} /> Click to show term
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-4">
        <button 
          onClick={prevCard}
          className="p-4 bg-white rounded-full shadow-md text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="flex items-center gap-4">
           <button className="flex items-center justify-center w-14 h-14 bg-red-50 text-red-500 rounded-full hover:bg-red-100 transition-colors">
            <X size={28} />
          </button>
          <span className="text-gray-400 font-medium">
            {currentIdx + 1} / {cards.length}
          </span>
          <button className="flex items-center justify-center w-14 h-14 bg-green-50 text-green-500 rounded-full hover:bg-green-100 transition-colors">
            <Check size={28} />
          </button>
        </div>

        <button 
          onClick={nextCard}
          className="p-4 bg-white rounded-full shadow-md text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default Flashcards;
