import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

interface BirthdayLetterProps {
  title: string;
  date: string;
  greeting: string;
  paragraphs: string[];
  ps: string;
  signature: string;
}

export const BirthdayLetter: React.FC<BirthdayLetterProps> = ({
  title,
  date,
  greeting,
  paragraphs,
  ps,
  signature,
}) => {
  return (
    <div className="w-full max-w-lg mx-auto py-12 px-5 flex flex-col items-center">
      {/* Eyebrow */}
      <div className="text-[10px] tracking-[0.25em] text-pink-400/80 uppercase font-medium mb-3">
        {title || 'A LETTER FOR YOU'}
      </div>

      {/* Styled Letter Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full rounded-3xl bg-[#fdfaf7] text-amber-950 p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)] border-2 border-pink-200/80 relative overflow-hidden"
      >
        {/* Flower Corner Ornaments */}
        <div className="absolute top-2 left-2 text-2xl select-none opacity-80 pointer-events-none">
          🌸
        </div>
        <div className="absolute top-2 right-2 text-2xl select-none opacity-80 pointer-events-none">
          🌺
        </div>
        <div className="absolute bottom-2 left-2 text-2xl select-none opacity-80 pointer-events-none">
          🌷
        </div>
        <div className="absolute bottom-2 right-2 text-2xl select-none opacity-80 pointer-events-none">
          🌹
        </div>

        {/* Paper texture subtle background pattern */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-pink-200/50 via-rose-100/30 to-transparent rounded-bl-full pointer-events-none" />

        {/* Date Tag */}
        <div className="flex items-center justify-between mb-6 border-b border-rose-200/80 pb-3 relative z-10">
          <span className="text-[11px] tracking-widest text-amber-900/60 font-medium uppercase flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            {date || '25 Februari'}
          </span>
          <div className="flex items-center gap-1 text-pink-500 text-lg">
            <span>🌸</span>
            <span>🌿</span>
          </div>
        </div>

        {/* Greeting */}
        <h3 className="text-2xl sm:text-3xl font-serif text-rose-950 font-normal mb-5 leading-tight">
          {greeting || 'DiarLaula-ku tersayang, 🌸'}
        </h3>

        {/* Paragraphs */}
        <div className="space-y-4 text-xs sm:text-sm text-amber-900/80 font-light leading-relaxed">
          {paragraphs && paragraphs.length > 0 ? (
            paragraphs.map((para, i) => (
              <p key={i} className="text-justify">
                {para}
              </p>
            ))
          ) : (
            <p className="text-justify">
              Sayang,

Kamu itu lucu, kadang suka marah tanpa aku tahu apa sebabnya, bikin aku bingung harus mulai dari mana buat nenangin kamu. Tapi anehnya, di balik semua itu, kamu justru jadi orang yang paling aku rindukan. Setiap ngobrol sama kamu rasanya selalu ada tempat untuk pulang, tempat di mana aku bisa jadi diri sendiri tanpa harus pura-pura kuat. Kamu adalah rumah buat aku, bukan karena kamu sempurna, tapi karena setiap kali bersamamu, hati ini selalu merasa nyaman. Semoga nanti, kalau kamu lagi marah, ingat ya... ada seseorang yang nggak pernah lelah buat tetap memilih kamu, mendengarkan semua ceritamu, dan mencintaimu, bahkan di saat kamu sedang jadi versi paling menyebalkan sekalipun. ❤️

            </p>
          )}
        </div>

        {/* P.S. note */}
        {ps && (
          <div className="mt-6 pt-4 border-t border-amber-900/10 text-xs text-rose-800/90 font-medium italic flex items-start gap-1.5">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 shrink-0 mt-0.5" />
            <span>{ps}</span>
          </div>
        )}

        {/* Signature */}
        <div className="mt-8 text-right">
          <p className="text-sm sm:text-base font-serif italic text-rose-950 font-medium">
            {signature || 'Dengan sepenuh cinta, Zephyr'}
          </p>
        </div>
      </motion.div>
    </div>
  );
};
