
import React from 'react';

const Gallery: React.FC = () => {
  // Single high-quality festive birthday image
  const bdayImage = "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&w=1200&q=80";

  return (
    <div className="flex justify-center px-4 w-full">
      <div className="relative max-w-4xl w-full group overflow-hidden rounded-[2.5rem] shadow-2xl border-8 border-white/30 backdrop-blur-sm">
        <img 
          src={bdayImage} 
          alt="Happy Birthday" 
          className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        
        {/* Overlay with Text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8 md:p-12">
          <div className="transform transition-all duration-700 translate-y-2 group-hover:translate-y-0">
            <h2 className="text-4xl md:text-6xl font-pacifico text-white drop-shadow-lg mb-2">
              Happy Birthday! 🎉
            </h2>
            <p className="text-white/90 text-lg md:text-xl font-medium tracking-wide">
              A special moment for a special person.
            </p>
          </div>
        </div>

        {/* Decorative corner sparkles */}
        <div className="absolute top-4 right-4 text-3xl animate-pulse">✨</div>
        <div className="absolute bottom-4 left-4 text-3xl animate-pulse delay-300">✨</div>
      </div>
    </div>
  );
};

export default Gallery;
