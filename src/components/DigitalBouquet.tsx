import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FlowerQuote } from '../types';
import { Sparkles } from 'lucide-react';

interface DigitalBouquetProps {
  title: string;
  subtitle: string;
  instruction: string;
  flowers: FlowerQuote[];
}

export const DigitalBouquet: React.FC<DigitalBouquetProps> = ({
  title,
  subtitle,
  instruction,
  flowers,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(flowers[0]?.id || null);

  const activeFlower = flowers.find((f) => f.id === selectedId) || flowers[0];

  const getFlowerEmoji = (type: string) => {
    switch (type) {
      case 'sunflower':
        return '🌻';
      case 'rose':
        return '🌹';
      case 'orchid':
        return '🌸';
      case 'hibiscus':
        return '🌺';
      case 'daisy':
        return '🌼';
      case 'tulip':
        return '🌷';
      default:
        return '🌸';
    }
  };

  return (
    <div className="w-full max-w-md mx-auto py-12 px-6 flex flex-col items-center text-center">
      {/* Header */}
      <div className="text-[10px] tracking-[0.25em] text-pink-400/80 uppercase font-medium mb-2">
        MY FIRST GIFT
      </div>
      <h2 className="text-3xl font-serif text-pink-100 font-normal tracking-wide mb-2">
        {title || 'Digital Bouquet'}
      </h2>
      <p className="text-xs text-pink-200/60 font-light mb-8 max-w-xs leading-relaxed">
        {subtitle || 'Setiap bunga menyimpan pesan kecil untukmu'}
      </p>

      {/* Interactive Bouquet Canvas */}
      <div className="relative w-full h-80 bg-gradient-to-b from-purple-950/20 to-pink-950/30 rounded-3xl border border-pink-500/15 p-6 flex flex-col items-center justify-end overflow-hidden shadow-inner mb-6">
        {/* Pot Illustration */}
        <div className="relative z-10 w-28 h-24 bg-gradient-to-b from-pink-300/20 to-pink-500/30 border border-pink-300/40 rounded-b-3xl rounded-t-lg flex items-center justify-center shadow-lg">
          <div className="w-20 h-2 bg-pink-400/30 rounded-full" />
        </div>

        {/* Stems & Flower Buttons floating above pot */}
        <div className="absolute top-6 inset-x-0 bottom-24 flex items-center justify-center">
          {flowers.map((flower, idx) => {
            const isSelected = flower.id === selectedId;
            // Position flowers in an arched bouquet layout
            const offsets = [
              { x: -70, y: 15, rotate: -20 },
              { x: -35, y: -25, rotate: -10 },
              { x: 0, y: -45, rotate: 0 },
              { x: 35, y: -25, rotate: 10 },
              { x: 70, y: 15, rotate: 20 },
            ];
            const pos = offsets[idx % offsets.length];

            return (
              <React.Fragment key={flower.id}>
                {/* Stem line */}
                <svg
                  className="absolute pointer-events-none z-0 overflow-visible"
                  style={{
                    width: '100%',
                    height: '100%',
                  }}
                >
                  <line
                    x1="50%"
                    y1="85%"
                    x2={`calc(50% + ${pos.x}px)`}
                    y2={`calc(50% + ${pos.y}px)`}
                    stroke="#4ade80"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                </svg>

                {/* Flower Button */}
                <motion.button
                  style={{
                    left: `calc(50% + ${pos.x}px - 24px)`,
                    top: `calc(50% + ${pos.y}px - 24px)`,
                  }}
                  animate={{
                    scale: isSelected ? 1.25 : 1,
                    rotate: isSelected ? [0, -5, 5, 0] : pos.rotate,
                  }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedId(flower.id)}
                  className={`absolute z-20 w-12 h-12 rounded-full flex items-center justify-center text-3xl shadow-lg transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-pink-500/30 border-2 border-pink-300 shadow-[0_0_20px_rgba(244,63,94,0.6)] ring-4 ring-pink-500/20'
                      : 'bg-white/10 border border-white/20 hover:bg-white/20'
                  }`}
                >
                  {getFlowerEmoji(flower.flowerType)}
                </motion.button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Tap Helper Label */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 text-[11px] text-pink-300/60 font-light flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-pink-400" />
          <span>{instruction || 'Ketuk salah satu bunga untuk membaca pesannya 🌸'}</span>
        </div>
      </div>

      {/* Quote Display Card at Bottom */}
      <AnimatePresence mode="wait">
        {activeFlower && (
          <motion.div
            key={activeFlower.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="w-full p-5 rounded-2xl bg-gradient-to-b from-[#2e0e27] to-[#1f061a] border-2 border-pink-400/40 backdrop-blur-md text-center shadow-[0_10px_30px_rgba(236,72,153,0.2)] relative overflow-hidden"
          >
            <div className="absolute top-2 left-2 text-sm opacity-60">🌸</div>
            <div className="absolute top-2 right-2 text-sm opacity-60">🌹</div>

            <div className="text-xs text-pink-200 font-medium mb-1 flex items-center justify-center gap-1.5">
              <span>{getFlowerEmoji(activeFlower.flowerType)}</span>
              <span>{activeFlower.name}</span>
            </div>
            <p className="text-xs md:text-sm text-pink-50 font-light italic leading-relaxed">
              "{activeFlower.quote}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
