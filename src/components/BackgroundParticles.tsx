import React, { useMemo } from 'react';
import { motion } from 'motion/react';

export const BackgroundParticles: React.FC = () => {
  const petals = useMemo(() => {
    const flowerTypes = ['🌸', '🌺', '💖', '🌷', '🌹', '✨', '💕', '🌼', '💌'];
    return Array.from({ length: 36 }).map((_, i) => ({
      id: i,
      left: `${(i * 100) / 36 + (Math.random() * 4 - 2)}%`,
      delay: Math.random() * 10,
      duration: 9 + Math.random() * 8,
      size: 16 + Math.random() * 18,
      opacity: 0.25 + Math.random() * 0.45,
      type: flowerTypes[i % flowerTypes.length],
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Soft romantic glowing background spots */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-pink-500/15 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-rose-500/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-400/10 rounded-full blur-3xl" />

      {/* Romantic floral corner decorations */}
      <div className="absolute top-2 left-2 p-3 text-2xl sm:text-3xl opacity-40 select-none animate-pulse flex gap-1">
        🌸🌺🌼🌿
      </div>
      <div className="absolute top-2 right-2 p-3 text-2xl sm:text-3xl opacity-40 select-none animate-pulse flex gap-1">
        🌿🌷🌹🌸
      </div>
      <div className="absolute bottom-2 left-2 p-3 text-2xl sm:text-3xl opacity-40 select-none animate-pulse flex gap-1">
        🌻🌼🌸🌿
      </div>
      <div className="absolute bottom-2 right-2 p-3 text-2xl sm:text-3xl opacity-40 select-none animate-pulse flex gap-1">
        🌿🌸🌺🌷
      </div>

      {/* Floating Petal Shower */}
      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -50, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '105vh'],
            x: [0, 30, -30, 15, 0],
            opacity: [0, p.opacity, p.opacity, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: p.left,
            fontSize: `${p.size}px`,
            filter: 'drop-shadow(0 2px 4px rgba(236,72,153,0.3))',
          }}
        >
          {p.type}
        </motion.div>
      ))}
    </div>
  );
};

