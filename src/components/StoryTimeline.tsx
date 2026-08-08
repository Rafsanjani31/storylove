import React from 'react';
import { motion } from 'motion/react';
import { TimelineMilestone } from '../types';
import { Heart, MessageSquare, Flame, Sparkles, Sprout, Home } from 'lucide-react';

interface StoryTimelineProps {
  title: string;
  subtitle: string;
  milestones: TimelineMilestone[];
}

export const StoryTimeline: React.FC<StoryTimelineProps> = ({
  title,
  subtitle,
  milestones,
}) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'sparkles':
        return <Sparkles className="w-4 h-4 text-amber-300" />;
      case 'chat':
        return <MessageSquare className="w-4 h-4 text-sky-300" />;
      case 'flame':
        return <Flame className="w-4 h-4 text-orange-400" />;
      case 'heart':
        return <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />;
      case 'plant':
        return <Sprout className="w-4 h-4 text-emerald-400" />;
      case 'home':
        return <Home className="w-4 h-4 text-pink-300" />;
      default:
        return <Heart className="w-4 h-4 text-pink-400" />;
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto py-12 px-5 flex flex-col items-center">
      {/* Header */}
      <div className="text-[10px] tracking-[0.25em] text-pink-400/80 uppercase font-medium mb-2">
        OUR JOURNEY
      </div>
      <h2 className="text-3xl font-serif text-pink-100 font-normal tracking-wide mb-2 text-center">
        {title || 'Our Story'}
      </h2>
      <p className="text-xs text-pink-200/60 font-light mb-10 max-w-xs text-center leading-relaxed">
        {subtitle || 'Setiap babak kecil yang membentuk cerita kita berdua'}
      </p>

      {/* Timeline Container */}
      <div className="relative w-full pl-6 border-l-2 border-pink-400/40 space-y-10">
        {milestones.map((item, index) => {
          const flowerIcon = index % 4 === 0 ? '🌸' : index % 4 === 1 ? '🌺' : index % 4 === 2 ? '🌼' : '🌷';
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Glowing Dot with Flower on Line */}
              <div className="absolute -left-[31px] top-1.5 w-6 h-6 rounded-full bg-[#160b19] border-2 border-pink-400 flex items-center justify-center shadow-[0_0_12px_rgba(244,63,94,0.6)]">
                <span className="text-xs">{flowerIcon}</span>
              </div>

              {/* Badge */}
              <div className="inline-flex items-center gap-1 text-[10px] tracking-widest text-pink-300 font-semibold uppercase bg-pink-500/20 border border-pink-400/40 px-3 py-0.5 rounded-full mb-2">
                <span>{flowerIcon}</span>
                <span>{item.badge}</span>
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-serif text-pink-100 font-normal mb-2 leading-snug">
                {item.title}
              </h3>

              {/* Content Box */}
              <div className="p-4 rounded-2xl bg-white/[0.05] border border-pink-400/20 text-xs sm:text-sm text-pink-200/90 font-light leading-relaxed shadow-sm relative">
                <span className="absolute top-2 right-3 text-xs opacity-40">🌸</span>
                {item.content}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
