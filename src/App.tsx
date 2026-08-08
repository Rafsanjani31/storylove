import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { defaultConfig } from './data/defaultConfig';
import { RomanticWebsiteConfig } from './types';
import { synthEngine } from './utils/audioSynth';
import { getThemeStyles } from './utils/theme';

import { BackgroundParticles } from './components/BackgroundParticles';
import { PasscodeScreen } from './components/PasscodeScreen';
import { GiftUnboxingModal } from './components/GiftUnboxingModal';
import { BirthdayModal } from './components/BirthdayModal';
import { DigitalBouquet } from './components/DigitalBouquet';
import { BirthdayLetter } from './components/BirthdayLetter';
import { PhotoMemories } from './components/PhotoMemories';
import { StoryTimeline } from './components/StoryTimeline';
import { MusicPlaylist } from './components/MusicPlaylist';
import { GratitudeJar } from './components/GratitudeJar';
import { FloatingMusicControl } from './components/FloatingMusicControl';

import {
  Sparkles,
  Cake,
  Heart,
} from 'lucide-react';

export default function App() {
  const [config, setConfig] = useState<RomanticWebsiteConfig>(defaultConfig);

  // Bersihkan cache lama agar musik & data terbaru selalu sinkron
  useEffect(() => {
    localStorage.removeItem('romantic_app_config');
  }, []);

  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isGiftOpened, setIsGiftOpened] = useState<boolean>(false);
  const [isBirthdayModalOpen, setIsBirthdayModalOpen] = useState<boolean>(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const themeStyles = getThemeStyles(config.general.themeColor);

  // =========================================================================
  // 🎵 PILIHAN LAGU AUTO-PLAY SAAT PASSCODE DIBUKA:
  // Ubah angka di bawah ini:
  // 0 = Lagu ke-1 (Lagu Utama YouTube / MP3)
  // 1 = Lagu ke-2 (You Are The Reason)
  // 2 = Lagu ke-3 (Rahasia Hati)
  // =========================================================================
  const SELECTED_TRACK_INDEX = 0;

  const playTrackByIndex = (index: number) => {
    const trackList = config.playlist?.tracks || [];
    const selectedTrack = trackList[index] || trackList[0];
    synthEngine.playTrack(index, selectedTrack?.url);
    setIsPlayingMusic(true);
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handlePasscodeSuccess = () => {
    setIsUnlocked(true);
    // Otomatis memutar lagu beserta URL-nya
    playTrackByIndex(SELECTED_TRACK_INDEX);
  };

  const handleGiftOpened = () => {
    setIsGiftOpened(true);
    setIsBirthdayModalOpen(true);
  };

  const toggleMusic = () => {
    const trackList = config.playlist?.tracks || [];
    const selectedTrack = trackList[SELECTED_TRACK_INDEX] || trackList[0];
    const newState = synthEngine.toggle(SELECTED_TRACK_INDEX, selectedTrack?.url);
    setIsPlayingMusic(newState);
  };

  return (
    <div className={`min-h-screen ${themeStyles.bgMain} font-sans selection:bg-pink-500/30 relative overflow-x-hidden transition-colors duration-500`}>
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-pink-600 text-white text-xs font-medium shadow-xl border border-pink-400/40"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <main className="relative min-h-screen">
        <BackgroundParticles />

        {/* Passcode Lock Screen */}
        {!isUnlocked ? (
          <PasscodeScreen
            passcodeTitle={config.general.passcodeTitle}
            passcode={config.general.passcode}
            passcodeHint={config.general.passcodeHint}
            onSuccess={handlePasscodeSuccess}
          />
        ) : !isGiftOpened ? (
          /* Gift Unboxing Animation Screen */
          <GiftUnboxingModal
            instruction={config.general.giftInstruction}
            onOpened={handleGiftOpened}
          />
        ) : (
          /* Main Romantic Birthday Content View */
          <div className="relative z-10 pb-28">
            {/* Floating Music Toggle Button */}
            <FloatingMusicControl
              isPlaying={isPlayingMusic}
              onToggle={toggleMusic}
            />

            {/* Birthday Wishes Popup Modal */}
            <BirthdayModal
              isOpen={isBirthdayModalOpen}
              onClose={() => setIsBirthdayModalOpen(false)}
              title={config.birthdayWishModal.title}
              message={config.birthdayWishModal.message}
              footerText={config.birthdayWishModal.footerText}
            />

            {/* Section 0: Main Hero Header */}
            <section className="pt-16 pb-12 px-6 text-center flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center relative max-w-xl"
              >
                {/* Blooming Floral Garland Header */}
                <div className="flex items-center gap-2 text-2xl md:text-3xl mb-4 select-none animate-pulse">
                  <span>🌸</span>
                  <span>🌺</span>
                  <span>🌼</span>
                  <span>🌷</span>
                  <span>🌹</span>
                  <span>🌻</span>
                  <span>🌸</span>
                </div>

                {/* Eyebrow */}
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-pink-500/20 border border-pink-400/40 text-[10px] tracking-[0.25em] text-pink-200 font-semibold uppercase mb-6 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-pink-300 animate-spin" />
                  <span>YOUR SPECIAL BLOOMING DAY</span>
                  <Sparkles className="w-3.5 h-3.5 text-pink-300 animate-spin" />
                </div>

                {/* Main Title */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-pink-50 font-normal tracking-wide leading-tight mb-4 relative">
                  <span className="absolute -left-6 top-0 text-2xl">🌸</span>
                  UNTUKMU SAYANG <br className="sm:hidden" />
                  <span className="bg-gradient-to-r from-pink-200 via-rose-300 to-pink-100 bg-clip-text text-transparent">
                    {config.general.recipientName}
                  </span>
                  <span className="absolute -right-6 bottom-0 text-2xl">🌷</span>
                </h1>

                {/* Floral Wreath Subtitle */}
                <div className="flex items-center justify-center gap-2 text-xs tracking-[0.2em] text-pink-300/80 font-light uppercase mb-6">
                  <span>🌿</span>
                  <span>{config.general.birthdayDate} · THE MOST SPECIAL DAY</span>
                  <span>🌿</span>
                </div>

                {/* Re-open Cake Wish Modal Button */}
                <button
                  onClick={() => setIsBirthdayModalOpen(true)}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-500/20 via-rose-500/30 to-pink-500/20 hover:from-pink-500/30 hover:to-pink-500/30 border border-pink-400/40 text-xs text-pink-100 font-medium tracking-wide transition-all flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <Cake className="w-4 h-4 text-pink-300" />
                  <span>Buka Pesan Ini Sayang🌸</span>
                </button>
              </motion.div>
            </section>

            {/* Section 1: Digital Bouquet */}
            <section className="w-full">
              <DigitalBouquet
                title={config.bouquet.title}
                subtitle={config.bouquet.subtitle}
                instruction={config.bouquet.instruction}
                flowers={config.bouquet.flowers}
              />
            </section>

            {/* Section 2: Birthday Letter */}
            <section className="w-full">
              <BirthdayLetter
                title={config.letter.title}
                date={config.letter.date}
                greeting={config.letter.greeting}
                paragraphs={config.letter.paragraphs}
                ps={config.letter.ps}
                signature={config.letter.signature}
              />
            </section>

            {/* Section 3: Photo Memories (Polaroids) */}
            <section className="w-full">
              <PhotoMemories
                title={config.photos.title}
                subtitle={config.photos.subtitle}
                items={config.photos.items}
              />
            </section>

            {/* Section 4: Story Timeline */}
            <section className="w-full">
              <StoryTimeline
                title={config.timeline.title}
                subtitle={config.timeline.subtitle}
                milestones={config.timeline.milestones}
              />
            </section>

            {/* Section 5: Music Playlist */}
            <section className="w-full">
              <MusicPlaylist
                title={config.playlist.title}
                subtitle={config.playlist.subtitle}
                tracks={config.playlist.tracks}
                onPlayStateChange={(playing) => setIsPlayingMusic(playing)}
              />
            </section>

            {/* Section 6: Reasons Gratitude Jar */}
            <section className="w-full">
              <GratitudeJar
                title={config.gratitudeJar.title}
                subtitle={config.gratitudeJar.subtitle}
                buttonText={config.gratitudeJar.buttonText}
                notes={config.gratitudeJar.notes}
              />
            </section>

            {/* Section 7: Footer */}
            <footer className="w-full max-w-lg mx-auto py-16 px-6 text-center border-t border-pink-500/15 mt-12">
              <div className="flex items-center justify-center gap-2 text-pink-400 mb-4">
                <span>🌸</span>
                <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
                <span>🌸</span>
              </div>
              <h2 className="text-2xl font-serif text-pink-100 font-normal mb-4">
                {config.footer.title}
              </h2>
              <p className="text-xs text-pink-200/70 font-light leading-relaxed whitespace-pre-line mb-8 max-w-md mx-auto">
                {config.footer.message}
              </p>
              <div className="text-xs font-serif italic text-pink-300 font-medium">
                {config.footer.signature}
              </div>
            </footer>
          </div>
        )}

        {/* Floating Music Control */}
        {isUnlocked && (
          <FloatingMusicControl
            isPlaying={isPlayingMusic}
            onToggle={toggleMusic}
          />
        )}
      </main>
    </div>
  );
}