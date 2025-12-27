
import React, { useEffect, useRef } from 'react';

interface ConfettiProps {
  active: boolean;
  burstTrigger?: number;
}

const Confetti: React.FC<ConfettiProps> = ({ active, burstTrigger = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<any[]>([]);

  const createParticle = (width: number, height: number, isBurst = false) => {
    const colors = ['#f472b6', '#a855f7', '#3b82f6', '#fbbf24', '#4ade80', '#ffffff'];
    return {
      x: isBurst ? width / 2 : Math.random() * width,
      y: isBurst ? height / 2 : Math.random() * height - height,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedX: isBurst ? (Math.random() - 0.5) * 15 : Math.random() * 3 - 1.5,
      speedY: isBurst ? (Math.random() - 0.5) * 15 : Math.random() * 2 + 3,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 10 - 5,
      life: isBurst ? 100 : Infinity,
    };
  };

  useEffect(() => {
    if (!active || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      particlesRef.current = [];
      for (let i = 0; i < 80; i++) {
        particlesRef.current.push(createParticle(canvas.width, canvas.height));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        if (p.life !== Infinity) {
          p.life -= 1;
          p.speedY += 0.2; // Gravity for burst
        }

        if (p.y > canvas.height && p.life === Infinity) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        if (p.life !== Infinity) ctx.globalAlpha = p.life / 100;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      // Remove dead burst particles
      particlesRef.current = particlesRef.current.filter(p => p.life === Infinity || p.life > 0);
      
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  useEffect(() => {
    if (burstTrigger > 0 && canvasRef.current) {
      for (let i = 0; i < 50; i++) {
        particlesRef.current.push(createParticle(canvasRef.current.width, canvasRef.current.height, true));
      }
    }
  }, [burstTrigger]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-1 opacity-60"
    />
  );
};

export default Confetti;
