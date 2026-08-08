import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PolaroidPhoto } from '../types';
import { X, ZoomIn } from 'lucide-react';

interface PhotoMemoriesProps {
  title: string;
  subtitle: string;
  items: PolaroidPhoto[];
}

export const PhotoMemories: React.FC<PhotoMemoriesProps> = ({
  title,
  subtitle,
  items,
}) => {
  const [activePhoto, setActivePhoto] = useState<PolaroidPhoto | null>(null);

  return (
    <div className="w-full max-w-lg mx-auto py-12 px-5 flex flex-col items-center">
      {/* Header */}
      <div className="text-[10px] tracking-[0.25em] text-pink-400/80 uppercase font-medium mb-2">
        A COLLECTION OF MEMORIES
      </div>
      <h2 className="text-3xl font-serif text-pink-100 font-normal tracking-wide mb-2 text-center">
        {title || 'Our Photo Memories'}
      </h2>
      <p className="text-xs text-pink-200/60 font-light mb-8 max-w-xs text-center leading-relaxed">
        {subtitle || 'Setiap gambar menyimpan cerita yang indah'}
      </p>

      {/* Polaroid Gallery Vertical / Staggered Grid */}
      <div className="w-full space-y-8 flex flex-col items-center">
        {items.map((photo, index) => {
          const rotClass =
            index % 3 === 0 ? '-rotate-2' : index % 3 === 1 ? 'rotate-3' : '-rotate-1';

          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              onClick={() => setActivePhoto(photo)}
              className={`w-full max-w-sm bg-gradient-to-b from-stone-50 via-white to-pink-50/30 p-4 pb-6 rounded-xl shadow-xl cursor-pointer transition-all duration-300 transform ${rotClass} border-2 border-pink-200/60 relative group`}
            >
              {/* Floral Tape on top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-0.5 rounded bg-pink-100/90 border border-pink-300/80 text-[10px] text-pink-700 font-serif flex items-center gap-1 z-10 shadow-sm">
                <span>🌸</span>
                <span>SWEET MEMORY</span>
                <span>🌸</span>
              </div>

              {/* Dried Flower Corner Sticker */}
              <div className="absolute -bottom-2 -right-2 text-2xl z-20 drop-shadow-md select-none group-hover:scale-125 transition-transform">
                {index % 4 === 0 ? '🌸' : index % 4 === 1 ? '🌺' : index % 4 === 2 ? '🌷' : '🌻'}
              </div>

              {/* Photo Box */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-stone-100 mb-4 shadow-inner border border-stone-200">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-pink-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white backdrop-blur-[1px]">
                  <ZoomIn className="w-8 h-8 text-white drop-shadow-md" />
                </div>
              </div>

              {/* Caption */}
              <p className="text-center font-serif italic text-stone-800 text-sm md:text-base leading-snug px-2">
                {photo.caption}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md select-none">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="relative w-full max-w-md bg-white p-5 pb-8 rounded-2xl shadow-2xl text-center"
            >
              {/* Close button */}
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-lg hover:bg-pink-700 transition-colors z-20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full aspect-[4/3] rounded-lg overflow-hidden mb-4 bg-stone-100 shadow-inner">
                <img
                  src={activePhoto.url}
                  alt={activePhoto.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="font-serif italic text-stone-900 text-base md:text-lg leading-relaxed px-2">
                "{activePhoto.caption}"
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

