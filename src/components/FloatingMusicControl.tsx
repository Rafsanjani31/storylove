import React from 'react';
import { motion } from 'motion/react';
import { synthEngine } from '../utils/audioSynth';
import { Music, Volume2, VolumeX } from 'lucide-react';

interface FloatingMusicControlProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const FloatingMusicControl: React.FC<FloatingMusicControlProps> = ({
  isPlaying,
  onToggle,
}) => {
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onToggle}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gradient-to-tr from-pink-600 to-purple-600 text-white shadow-[0_0_20px_rgba(236,72,153,0.5)] border border-pink-300/40 flex items-center justify-center cursor-pointer backdrop-blur-md"
      title={isPlaying ? 'Matikan musik' : 'Putar musik'}
    >
      {isPlaying ? (
        <Volume2 className="w-5 h-5 text-white animate-pulse" />
      ) : (
        <VolumeX className="w-5 h-5 text-pink-200/80" />
      )}
    </motion.button>
  );
};
