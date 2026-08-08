import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Gift, Sparkles } from 'lucide-react';

interface GiftUnboxingModalProps {
  instruction: string;
  onOpened: () => void;
}

export const GiftUnboxingModal: React.FC<GiftUnboxingModalProps> = ({
  instruction,
  onOpened,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenGift = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Fire floral heart confetti burst!
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#ec4899', '#a855f7', '#fbbf24', '#ffffff'],
      shapes: ['circle', 'square'],
      scalar: 1.2,
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
        colors: ['#fb7185', '#c084fc', '#fde047'],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
        colors: ['#fb7185', '#c084fc', '#fde047'],
      });
    }, 250);

    setTimeout(() => {
      onOpened();
    }, 1400);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#24081c] via-[#330c27] to-[#1a0516] px-6 text-center select-none"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-gradient-to-tr from-pink-600/40 via-rose-700/30 to-amber-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Floating flower accents */}
      <div className="absolute top-6 left-6 text-3xl opacity-50 select-none animate-pulse">🌸🌺</div>
      <div className="absolute top-6 right-6 text-3xl opacity-50 select-none animate-pulse">🌷🌹</div>

      {!isOpening ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center"
        >
          <p className="text-pink-200/90 text-sm font-light tracking-wide mb-8 flex items-center justify-center gap-2">
            <span>{instruction || 'Ketuk kotak hadiah untuk membukanya 🎁'}</span>
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            onClick={handleOpenGift}
            className="relative group p-8 rounded-3xl bg-gradient-to-b from-pink-500/20 to-purple-600/20 border border-pink-400/30 hover:border-pink-300 shadow-[0_0_35px_rgba(236,72,153,0.3)] transition-all cursor-pointer"
          >
            <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center text-xs animate-bounce shadow-md">
              <Sparkles className="w-4 h-4" />
            </div>

            {/* Gift Icon Box */}
            <div className="w-28 h-28 rounded-2xl bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-xl relative overflow-hidden">
              <div className="absolute inset-x-0 h-4 bg-yellow-300/80 top-1/2 -translate-y-1/2 shadow-sm" />
              <div className="absolute inset-y-0 w-4 bg-yellow-300/80 left-1/2 -translate-x-1/2 shadow-sm" />
              <Gift className="w-16 h-16 text-white drop-shadow-md z-10" />
            </div>
          </motion.button>
        </motion.div>
      ) : (
        /* Exploding flower blooming burst */
        <motion.div
          initial={{ scale: 0.2, opacity: 0, rotate: -30 }}
          animate={{ scale: [0.2, 1.4, 1.1], opacity: [0, 1, 1], rotate: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="flex flex-col items-center justify-center"
        >
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Dense floral cluster SVG / graphics */}
            <div className="text-6xl animate-spin duration-1000">🌸</div>
            <div className="absolute top-2 left-6 text-5xl animate-bounce">🌺</div>
            <div className="absolute bottom-4 right-8 text-5xl">🌼</div>
            <div className="absolute top-8 right-4 text-5xl">🌷</div>
            <div className="absolute bottom-6 left-6 text-5xl">🌹</div>
            <div className="absolute inset-0 flex items-center justify-center text-7xl font-bold text-pink-300 drop-shadow-[0_0_20px_rgba(244,63,94,0.8)]">
              ✨
            </div>
          </div>
          <p className="mt-6 text-pink-200 font-serif text-lg tracking-wide">
            Menyiapkan sesuatu yang spesial untukmu... 🌸
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};
