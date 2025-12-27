
import React, { useState } from 'react';

const InteractiveCake: React.FC = () => {
  const [isBlown, setIsBlown] = useState(false);
  const [showWish, setShowWish] = useState(false);

  const handleBlow = () => {
    if (!isBlown) {
      setIsBlown(true);
      setTimeout(() => setShowWish(true), 600);
    }
  };

  const resetCandle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBlown(false);
    setShowWish(false);
  };

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div 
        onClick={handleBlow}
        className="relative cursor-pointer group select-none transform transition-transform hover:scale-105 active:scale-95"
      >
        {/* Single Candle */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-14 z-30">
          <div className="w-2.5 h-12 bg-gradient-to-r from-blue-200 via-white to-blue-200 rounded-full shadow-sm relative">
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-gray-600 rounded-full"></div>
            
            {!isBlown ? (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-6 h-10">
                <div className="relative w-full h-full animate-flame-flicker">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-9 bg-orange-400 rounded-full blur-[1px] opacity-90"></div>
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3 h-6 bg-yellow-200 rounded-full blur-[0.5px]"></div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-3 bg-white rounded-full"></div>
                </div>
              </div>
            ) : (
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 pointer-events-none">
                <div className="w-1 h-10 bg-white/30 blur-sm rounded-full animate-smoke-rise"></div>
              </div>
            )}
          </div>
        </div>

        {/* Single Layer Cake */}
        <div className="relative">
          {/* Main Tier */}
          <div className="w-48 h-24 bg-white rounded-[2rem] relative z-20 shadow-2xl border-b-[6px] border-pink-100 flex flex-col justify-between overflow-hidden">
            {/* Frosting Drips */}
            <div className="flex justify-around items-start">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-6 h-10 bg-pink-100/60 rounded-b-full -mt-2"></div>
              ))}
            </div>
            
            {/* Decorative Sprinkles */}
            <div className="flex justify-center space-x-2 pb-4">
              <span className="text-sm">🍓</span>
              <span className="text-sm">🍓</span>
              <span className="text-sm">🍓</span>
            </div>
          </div>

          {/* Simple White Plate */}
          <div className="w-64 h-4 bg-white/90 rounded-full mt-[-8px] shadow-xl relative z-10 mx-auto"></div>
        </div>

        {/* Interaction Hint */}
        {!isBlown && (
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-white border border-white/30 animate-pulse">
            Tap the candle to blow it out! 🌬️
          </div>
        )}
      </div>

      {showWish && (
        <div className="mt-16 text-center animate-wish-reveal">
          <p className="text-3xl font-dancing text-white drop-shadow-lg mb-3">
            Your wish has been granted! ✨
          </p>
          <button 
            onClick={resetCandle}
            className="text-white/40 hover:text-white transition-colors text-[10px] uppercase tracking-[0.3em] font-black"
          >
            Relight Candle
          </button>
        </div>
      )}

      <style>{`
        @keyframes flame-flicker {
          0%, 100% { transform: scale(1) rotate(-1deg); }
          50% { transform: scale(1.1) rotate(1.5deg); }
        }
        .animate-flame-flicker {
          animation: flame-flicker 0.5s infinite alternate;
          transform-origin: bottom center;
        }
        @keyframes smoke-rise {
          0% { transform: translateY(0) scaleX(1); opacity: 0.6; }
          100% { transform: translateY(-60px) scaleX(2.5); opacity: 0; }
        }
        .animate-smoke-rise {
          animation: smoke-rise 2s ease-out forwards;
        }
        @keyframes wish-reveal {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-wish-reveal {
          animation: wish-reveal 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};

export default InteractiveCake;
