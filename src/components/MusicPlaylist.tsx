import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SongTrack } from '../types';
import { synthEngine } from '../utils/audioSynth';
import { Play, Pause, SkipBack, SkipForward, Music, Disc, ExternalLink } from 'lucide-react';

interface MusicPlaylistProps {
  title: string;
  subtitle: string;
  tracks: SongTrack[];
  onPlayStateChange?: (isPlaying: boolean) => void;
}

export const MusicPlaylist: React.FC<MusicPlaylistProps> = ({
  title,
  subtitle,
  tracks,
  onPlayStateChange,
}) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(15);

  const activeTrack = tracks[currentTrackIndex] || tracks[0];
  const isDirectAudio = activeTrack?.url?.startsWith('http://') || activeTrack?.url?.startsWith('https://');

  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = async () => {
    if (isPlaying) {
      synthEngine.stop();
      setIsPlaying(false);
      if (onPlayStateChange) onPlayStateChange(false);
    } else {
      const newState = await synthEngine.toggle(currentTrackIndex, activeTrack?.url);
      setIsPlaying(newState);
      if (onPlayStateChange) onPlayStateChange(newState);
    }
  };

  const handleSelectTrack = async (index: number) => {
    setCurrentTrackIndex(index);
    setProgress(0);
    const selectedTrack = tracks[index] || tracks[0];
    await synthEngine.playTrack(index, selectedTrack?.url);
    setIsPlaying(true);
    if (onPlayStateChange) onPlayStateChange(true);
  };

  const handleNext = () => {
    const nextIdx = (currentTrackIndex + 1) % tracks.length;
    handleSelectTrack(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    handleSelectTrack(prevIdx);
  };

  return (
    <div className="w-full max-w-md mx-auto py-12 px-5 flex flex-col items-center">
      {/* Header */}
      <div className="text-[10px] tracking-[0.25em] text-pink-400/80 uppercase font-medium mb-2">
        A SONG FOR YOU
      </div>
      <h2 className="text-3xl font-serif text-pink-100 font-normal tracking-wide mb-2 text-center">
        {title || 'Our Playlist'}
      </h2>
      <p className="text-xs text-pink-200/60 font-light mb-8 max-w-xs text-center leading-relaxed">
        {subtitle || 'Lagu-lagu yang selalu mengingatkan aku padamu'}
      </p>

      {/* Main Player Card */}
      <div className="w-full rounded-3xl bg-gradient-to-b from-[#2d0d26] via-[#240a1f] to-[#1a0517] border-2 border-pink-400/40 p-6 backdrop-blur-md shadow-[0_15px_45px_rgba(236,72,153,0.25)] flex flex-col items-center relative overflow-hidden">
        {/* Flower corner ornaments */}
        <div className="absolute top-3 left-3 text-lg select-none opacity-60">🌸</div>
        <div className="absolute top-3 right-3 text-lg select-none opacity-60">🌹</div>

        <div className="text-[10px] tracking-widest text-pink-300 uppercase font-semibold mb-6 flex items-center gap-1.5">
          <Disc className={`w-3.5 h-3.5 ${isPlaying ? 'animate-spin' : ''}`} />
          <span>NOW PLAYING · {isDirectAudio ? 'AUDIO STREAM' : 'MELODI ROMANTIS'}</span>
        </div>

        {/* Album Art Disk */}
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={isPlaying ? { duration: 10, repeat: Infinity, ease: 'linear' } : {}}
          className="relative w-36 h-36 rounded-full bg-gradient-to-tr from-pink-600 via-purple-600 to-rose-400 p-1 shadow-[0_0_30px_rgba(236,72,153,0.4)] flex items-center justify-center mb-6"
        >
          <div className="w-full h-full rounded-full bg-[#160b19] flex items-center justify-center border border-white/10 relative overflow-hidden">
            <div className="w-12 h-12 rounded-full bg-pink-500/20 border border-pink-400/40 flex items-center justify-center">
              <span className="text-2xl animate-pulse">💖</span>
            </div>
          </div>
        </motion.div>

        {/* Track Title & Artist */}
        <h3 className="text-xl font-serif text-pink-100 font-normal text-center mb-1">
          {activeTrack?.title || 'Soledad'}
        </h3>
        <p className="text-xs text-pink-300/70 font-light text-center mb-4">
          {activeTrack?.artist || 'Westlife'}
        </p>

        {/* Direct Link / Search Shortcut */}
        <a
          href={`https://www.youtube.com/results?search_query=${encodeURIComponent((activeTrack?.title || '') + ' ' + (activeTrack?.artist || ''))}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] text-pink-300 hover:text-pink-100 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-full border border-pink-400/20 transition-colors mb-6"
        >
          <span>Dengarkan di YouTube / Spotify</span>
          <ExternalLink className="w-3 h-3" />
        </a>

        {/* Progress Bar */}
        <div className="w-full mb-6">
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-2">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-pink-300/50 font-mono">
            <span>0:{progress < 10 ? `0${progress}` : progress}</span>
            <span>{activeTrack?.duration || '3:30'}</span>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-pink-200 transition-colors cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white flex items-center justify-center shadow-lg shadow-pink-900/50 transition-transform active:scale-95 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </button>

          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-pink-200 transition-colors cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Playlist Items */}
        <div className="w-full space-y-2 border-t border-white/10 pt-4">
          {tracks.map((track, idx) => {
            const isSelected = idx === currentTrackIndex;
            return (
              <div
                key={track.id}
                onClick={() => handleSelectTrack(idx)}
                className={`w-full p-3 rounded-xl flex items-center justify-between text-xs transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-pink-500/20 border border-pink-400/30 text-pink-100 font-medium'
                    : 'bg-white/[0.03] hover:bg-white/[0.08] text-pink-200/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-pink-400 font-mono w-4">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="text-pink-100 font-medium">{track.title}</div>
                    <div className="text-[10px] text-pink-300/50">{track.artist}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Music className={`w-3.5 h-3.5 ${isSelected ? 'text-pink-400' : 'text-pink-300/30'}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
