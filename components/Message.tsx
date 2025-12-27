
import React, { useState } from 'react';

interface MessageProps {
  onCelebrate: () => void;
}

const Message: React.FC<MessageProps> = ({ onCelebrate }) => {
  const [cakeStage, setCakeStage] = useState(0);
  const [giftItems, setGiftItems] = useState<string[]>([]);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const cakeEmojis = ['🎂', '🍰', '🥧', '🧁', '😋', '🎉'];
  const giftPool = ['🧸', '🍫', '💐', '🎸', '🎮', '📸', '💎', '👟', '👑'];

  const handleCake = () => {
    setCakeStage(prev => (prev + 1) % cakeEmojis.length);
  };

  const handleGift = () => {
    const randomGift = giftPool[Math.floor(Math.random() * giftPool.length)];
    setGiftItems(prev => [randomGift, ...prev.slice(0, 2)]);
  };

  const handleCelebrate = () => {
    setIsCelebrating(true);
    onCelebrate();
    setTimeout(() => setIsCelebrating(false), 800);
  };

  return (
    <div className={`glass shadow-2xl rounded-[3rem] p-10 md:p-16 text-center transition-all duration-500 ${isCelebrating ? 'scale-105 rotate-1 border-pink-300' : 'scale-100 rotate-0'}`}>
      <div className="mb-8 flex justify-center items-center space-x-4">
        <span className={`text-4xl transition-all duration-300 ${isCelebrating ? 'scale-150' : ''}`}>🎈</span>
        <div className="h-1 w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent opacity-30"></div>
        <span className={`text-4xl transition-all duration-300 ${isCelebrating ? 'scale-150' : ''}`}>🎁</span>
      </div>
      
      <h3 className="text-4xl md:text-5xl font-dancing text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-700 mb-8 font-bold">
        Wishing You The Best!
      </h3>
      
      <div className="space-y-6 text-gray-700 text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto">
        <p className="opacity-90 italic">
          "May your special day be filled with happiness, and your life be filled with love. You are a gift to everyone who knows you."
        </p>
        <p className="text-pink-500 font-semibold">
          Wishing you a year as extraordinary as your soul.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Eat Cake Button */}
        <button 
          onClick={handleCake}
          className="relative group bg-white hover:bg-pink-50 border-2 border-pink-100 p-6 rounded-3xl shadow-lg transition-all active:scale-90 overflow-hidden"
        >
          <div className="text-5xl mb-3 transition-transform group-hover:scale-110">
            {cakeEmojis[cakeStage]}
          </div>
          <div className="text-sm font-bold text-pink-400 tracking-tighter uppercase">
            {cakeStage === 0 ? 'Click to Eat' : 'Yum! More?'}
          </div>
          {cakeStage > 0 && (
            <div className="absolute top-2 right-2 flex space-x-1">
              {[...Array(cakeStage)].map((_, i) => (
                <span key={i} className="text-pink-400 text-xs animate-bounce" style={{animationDelay: `${i * 0.1}s`}}>⭐</span>
              ))}
            </div>
          )}
        </button>

        {/* Get Gifts Button */}
        <button 
          onClick={handleGift}
          className="relative group bg-white hover:bg-purple-50 border-2 border-purple-100 p-6 rounded-3xl shadow-lg transition-all active:scale-90"
        >
          <div className="text-5xl mb-3 transition-all duration-300 group-hover:rotate-12">
            {giftItems.length > 0 ? giftItems[0] : '🎁'}
          </div>
          <div className="text-sm font-bold text-purple-400 tracking-tighter uppercase">
            {giftItems.length > 0 ? 'Another Gift!' : 'Open Me'}
          </div>
          {giftItems.length > 1 && (
            <div className="absolute -bottom-2 flex space-x-1 justify-center w-full">
              {giftItems.slice(1).map((g, i) => (
                <span key={i} className="bg-white rounded-full p-1 text-sm shadow-sm">{g}</span>
              ))}
            </div>
          )}
        </button>

        {/* Celebrate Button */}
        <button 
          onClick={handleCelebrate}
          className="group bg-gradient-to-br from-blue-400 to-indigo-500 hover:from-blue-500 hover:to-indigo-600 p-6 rounded-3xl shadow-lg transition-all active:scale-90"
        >
          <div className={`text-5xl mb-3 transition-all ${isCelebrating ? 'animate-bounce' : 'group-hover:scale-125'}`}>
            🎊
          </div>
          <div className="text-sm font-bold text-white tracking-tighter uppercase opacity-80">
            Celebrate!
          </div>
        </button>
      </div>
      
      {giftItems.length > 0 && (
        <div className="mt-8 animate-bounce">
          <p className="text-pink-500 font-dancing text-2xl">
            You deserve it all! ✨💖
          </p>
        </div>
      )}
    </div>
  );
};

export default Message;
