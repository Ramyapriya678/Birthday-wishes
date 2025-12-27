
import React from 'react';

const Decor: React.FC = () => {
  const elements = [
    { type: '🎈', top: '10%', left: '5%', delay: '0s', size: 'text-6xl' },
    { type: '✨', top: '15%', left: '85%', delay: '1s', size: 'text-4xl' },
    { type: '🌸', top: '70%', left: '10%', delay: '2s', size: 'text-5xl' },
    { type: '⭐', top: '80%', left: '90%', delay: '0.5s', size: 'text-4xl' },
    { type: '💖', top: '40%', left: '92%', delay: '1.5s', size: 'text-3xl' },
    { type: '🍭', top: '85%', left: '45%', delay: '3s', size: 'text-5xl' },
    { type: '🧁', top: '20%', left: '40%', delay: '2.5s', size: 'text-4xl' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((el, i) => (
        <div
          key={i}
          className={`absolute animate-float ${el.size} opacity-40`}
          style={{
            top: el.top,
            left: el.left,
            animationDelay: el.delay,
            filter: 'blur(1px)'
          }}
        >
          {el.type}
        </div>
      ))}
    </div>
  );
};

export default Decor;
