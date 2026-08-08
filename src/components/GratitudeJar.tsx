import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GratitudeNote } from '../types';
import { Dices, Heart, Sparkles } from 'lucide-react';

interface GratitudeJarProps {
  title: string;
  subtitle: string;
  buttonText: string;
  notes: GratitudeNote[];
}

export const GratitudeJar: React.FC<GratitudeJarProps> = ({
  title,
  subtitle,
  buttonText,
  notes,
}) => {
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  const handleShakeJar = () => {
    if (isShaking) return;
    setIsShaking(true);

    setTimeout(() => {
      setIsShaking(false);
      setCurrentIndex((prev) => {
        if (prev === null) return 0;
        return (prev + 1) % notes.length;
      });
    }, 700);
  };

  const currentNote = currentIndex !== null ? notes[currentIndex] : null;

  return (
    <div className="w-full max-w-md mx-auto py-12 px-5 flex flex-col items-center">
      {/* Header */}
      <div className="text-[10px] tracking-[0.25em] text-pink-400/80 uppercase font-medium mb-2">
        FROM MY HEART TO YOURS
      </div>
      <h2 className="text-2xl sm:text-3xl font-serif text-pink-100 font-normal tracking-wide mb-2 text-center">
        {title || "Reasons I'm Grateful To Know You"}
      </h2>
      <p className="text-xs text-pink-200/60 font-light mb-8 max-w-xs text-center leading-relaxed">
        {subtitle || 'Kocok toples dan ambil sebuah catatan 🏺'}
      </p>

      {/* Glass Jar Graphic Container */}
      <motion.div
        animate={isShaking ? { rotate: [-8, 8, -8, 8, 0], y: [-5, 5, -5, 5, 0] } : {}}
        transition={{ duration: 0.6 }}
        className="relative w-48 h-64 border-4 border-pink-300/30 rounded-3xl bg-gradient-to-b from-white/10 to-pink-500/10 backdrop-blur-md p-4 flex flex-col items-center justify-end overflow-hidden shadow-[0_10px_30px_rgba(236,72,153,0.2)] mb-8"
      >
        {/* Jar Lid */}
        <div className="absolute top-0 inset-x-4 h-5 bg-pink-400/40 rounded-b-md border-b-2 border-pink-300/50 shadow-sm" />

        {/* Paper Notes inside Jar */}
        <div className="w-full h-44 grid grid-cols-3 gap-2 p-2 items-end justify-items-center">
          {notes.slice(0, 9).map((n, i) => (
            <motion.div
              key={n.id || i}
              animate={isShaking ? { y: [0, -12, 0], rotate: [-15, 15, -15] } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="w-10 h-8 rounded-md bg-gradient-to-tr from-pink-300 to-rose-200 shadow-md border border-white/40 flex items-center justify-center text-[10px] rotate-6 transform"
            >
              💖
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Shake Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleShakeJar}
        className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white text-xs font-medium tracking-wide shadow-lg shadow-pink-900/40 flex items-center gap-2 cursor-pointer mb-8"
      >
        <Dices className={`w-4 h-4 ${isShaking ? 'animate-spin' : ''}`} />
        <span>{buttonText || 'Kocok toplesnya 🎲'}</span>
      </motion.button>

      {/* Note Display Box */}
      <AnimatePresence mode="wait">
        {currentNote && (
          <motion.div
            key={currentNote.id || currentIndex}
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="w-full p-6 rounded-3xl bg-gradient-to-b from-[#fffafb] via-[#fff5f7] to-[#ffeef2] text-stone-900 shadow-2xl border-2 border-pink-300 relative overflow-hidden text-center"
          >
            <div className="absolute top-2 left-2 text-xl select-none opacity-80">🌸</div>
            <div className="absolute top-2 right-2 text-xl select-none opacity-80">🌺</div>
            <div className="absolute bottom-2 left-2 text-xl select-none opacity-80">🌷</div>
            <div className="absolute bottom-2 right-2 text-xl select-none opacity-80">🌹</div>

            <div className="text-2xl mb-3">🌸</div>
            <p className="text-xs sm:text-sm font-serif italic text-stone-800 leading-relaxed mb-4">
              "{currentNote.text}"
            </p>
            <div className="text-[10px] tracking-widest uppercase text-pink-600 font-semibold border-t border-pink-200/80 pt-3 flex flex-col items-center gap-1">
              <div className="flex items-center gap-1">
                <span>🌸</span>
                <span>{currentNote.author || 'Alasan Mencintaimu'}</span>
                <span>🌸</span>
              </div>
              <div className="text-[9px] text-pink-400 font-normal mt-0.5">
                CATATAN {(currentIndex ?? 0) + 1} DARI {notes.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
