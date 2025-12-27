
import React, { useState, useEffect, useRef } from 'react';
import Confetti from './components/Confetti';
import Message from './components/Message';
import Decor from './components/Decor';
import InteractiveCake from './components/InteractiveCake';
import Gallery from './components/Gallery';

const App: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [celebrateCount, setCelebrateCount] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleOpen = () => {
    setIsOpened(true);
    // Allow audio play on interaction
    setIsPlaying(true);
    // Trigger content animation
    setTimeout(() => setShowContent(true), 300);
  };

  const triggerCelebrate = () => {
    setCelebrateCount(prev => prev + 1);
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  if (!isOpened) {
    return (
      <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <Decor />
        <div className="relative z-10 text-center animate-float">
          <button 
            onClick={handleOpen}
            className="group relative flex flex-col items-center transition-all duration-500 hover:scale-105 active:scale-95"
          >
            <div className="relative mb-6">
              <span className="text-[10rem] md:text-[12rem] block drop-shadow-2xl">
                🎁
              </span>
              <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl scale-150 animate-pulse -z-10"></div>
            </div>
            <div className="bg-white/10 backdrop-blur-xl px-10 py-4 rounded-3xl border border-white/20 shadow-2xl">
              <span className="text-2xl md:text-3xl font-pacifico text-white drop-shadow-lg tracking-wide">
                Unwrap Surprise ✨
              </span>
            </div>
          </button>
        </div>
        <div className="fixed bottom-12 text-white/40 font-bold tracking-[0.4em] uppercase text-[10px] animate-pulse">
          Click the gift to start
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center py-12 px-4 pb-24">
      <Decor />
      <Confetti active={showContent} burstTrigger={celebrateCount} />

      <div className={`w-full max-w-5xl transition-all duration-1000 flex flex-col items-center space-y-16 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Header */}
        <header className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-pacifico text-white drop-shadow-2xl text-glow leading-tight">
            Happy Birthday!
          </h1>
          <p className="text-xl md:text-2xl text-white/80 font-medium max-w-2xl mx-auto drop-shadow-md">
            Wishing you a day as brilliant as your presence!
          </p>
        </header>

        {/* Single Step Cake */}
        <section className="relative w-full flex justify-center py-4">
          <InteractiveCake />
        </section>

        {/* Single Birthday Image Section */}
        <section className="w-full space-y-10">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-dancing text-white mb-2 drop-shadow-lg">A Special Wish</h2>
            <div className="h-1 w-20 bg-white/30 mx-auto rounded-full mb-8"></div>
          </div>
          <Gallery />
        </section>

        {/* Message */}
        <section className="w-full pt-8">
          <Message onCelebrate={triggerCelebrate} />
        </section>

        {/* Controls */}
        <footer className="w-full text-center space-y-8 pt-10">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className={`group inline-flex items-center justify-center px-12 py-5 font-bold text-lg rounded-2xl transition-all duration-500 shadow-2xl ${
              isPlaying 
              ? 'bg-white/10 text-white border border-white/40' 
              : 'bg-white text-pink-600 border border-transparent'
            }`}
          >
            <span className="mr-3">{isPlaying ? '⏸ Mute Vibes' : '🎵 Play Birthday Song'}</span>
            <span className={`text-2xl transition-transform ${isPlaying ? 'animate-spin' : ''}`}>
              {isPlaying ? '💿' : '✨'}
            </span>
          </button>
          
          <div className="text-white/30 text-[10px] font-black tracking-[0.5em] uppercase">
            Stay magical & keep shining
          </div>
        </footer>
      </div>

      <audio 
        ref={audioRef}
        loop 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
      />
    </div>
  );
};

export default App;
