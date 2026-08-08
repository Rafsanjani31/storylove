import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cake, X } from 'lucide-react';

interface BirthdayModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  footerText: string;
}

export const BirthdayModal: React.FC<BirthdayModalProps> = ({
  isOpen,
  onClose,
  title,
  message,
  footerText,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm select-none">
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 22, stiffness: 280 }}
            className="w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#2d0e26] via-[#240b20] to-[#1a0518] border-2 border-pink-400/40 p-8 text-center text-pink-50 shadow-[0_15px_50px_rgba(236,72,153,0.25)] relative overflow-hidden"
          >
            {/* Corner floral ornaments */}
            <div className="absolute top-2 left-2 text-xl select-none opacity-70">🌸</div>
            <div className="absolute top-2 right-2 text-xl select-none opacity-70">🌺</div>

            {/* Soft decorative background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-pink-500/25 rounded-full blur-2xl pointer-events-none" />

            {/* Cake Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-rose-500/30 to-pink-500/30 border border-pink-300/40 text-pink-200 mb-5 relative shadow-md">
              <Cake className="w-8 h-8 text-pink-300 animate-bounce" />
            </div>

            {/* Title */}
            <h3 className="text-2xl font-serif text-pink-50 font-medium tracking-wide mb-2 flex items-center justify-center gap-2">
              <span>🌸</span>
              <span>{title || 'Untukmu Sayang!'}</span>
              <span>🌸</span>
            </h3>

            {/* Message */}
            <p className="text-sm text-pink-200/90 font-light leading-relaxed mb-6">
              {message || 'DiarLaula yang paling istimewa 🌸'}
            </p>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="w-full py-2.5 px-6 rounded-full bg-white/10 hover:bg-white/20 active:bg-pink-500/30 border border-white/15 text-xs text-pink-100 font-medium tracking-wide transition-all flex items-center justify-center gap-1.5 cursor-pointer mb-6"
            >
              <span>Tutup</span>
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Footer romantic line */}
            <div className="text-[10px] text-pink-300/40 uppercase tracking-widest font-light border-t border-pink-500/10 pt-4">
              {footerText || '- DENGAN CINTA YANG TIDAK PERNAH HABIS -'}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
