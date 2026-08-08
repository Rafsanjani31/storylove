// Web Audio API Synthesizer & Audio Player for Romantic Melodies

interface MelodyNote {
  freq: number;
  dur: number;
  bass?: number;
}

class AudioSynthEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timer: number | null = null;
  private currentTrackIndex: number = 0;
  private currentAudioElement: HTMLAudioElement | null = null;

  // "You Are The Reason" (Calum Scott) Piano Melody Notes & Chords
  private youAreTheReasonMelody: MelodyNote[] = [
    // Intro / Verse 1: "There goes my heart beating, 'cause you are the reason..."
    { freq: 293.66, dur: 0.4, bass: 196.00 }, // D4 (G chord)
    { freq: 392.00, dur: 0.4 }, // G4
    { freq: 392.00, dur: 0.4 }, // G4
    { freq: 392.00, dur: 0.4 }, // G4
    { freq: 440.00, dur: 0.4 }, // A4
    { freq: 392.00, dur: 0.4 }, // G4
    { freq: 369.99, dur: 0.4 }, // F#4
    { freq: 392.00, dur: 0.8 }, // G4

    { freq: 392.00, dur: 0.4, bass: 164.81 }, // G4 (Em chord)
    { freq: 493.88, dur: 0.4 }, // B4
    { freq: 440.00, dur: 0.4 }, // A4
    { freq: 392.00, dur: 0.4 }, // G4
    { freq: 369.99, dur: 0.4 }, // F#4
    { freq: 392.00, dur: 0.8 }, // G4

    // "I'm losing my sleep, please come back now..."
    { freq: 293.66, dur: 0.4, bass: 130.81 }, // D4 (C chord)
    { freq: 392.00, dur: 0.4 }, // G4
    { freq: 392.00, dur: 0.4 }, // G4
    { freq: 440.00, dur: 0.4 }, // A4
    { freq: 392.00, dur: 0.4 }, // G4
    { freq: 369.99, dur: 0.4 }, // F#4
    { freq: 392.00, dur: 0.8 }, // G4

    { freq: 493.88, dur: 0.4, bass: 146.83 }, // B4 (D chord)
    { freq: 523.25, dur: 0.4 }, // C5
    { freq: 493.88, dur: 0.4 }, // B4
    { freq: 440.00, dur: 0.4 }, // A4
    { freq: 392.00, dur: 0.4 }, // G4
    { freq: 440.00, dur: 0.8 }, // A4

    // Chorus: "I'd climb every mountain, and swim every ocean..."
    { freq: 493.88, dur: 0.35, bass: 196.00 }, // B4 (G chord)
    { freq: 587.33, dur: 0.35 }, // D5
    { freq: 587.33, dur: 0.35 }, // D5
    { freq: 587.33, dur: 0.35 }, // D5
    { freq: 659.25, dur: 0.35 }, // E5
    { freq: 587.33, dur: 0.4 },  // D5
    { freq: 493.88, dur: 0.35 }, // B4
    { freq: 523.25, dur: 0.8 },  // C5

    { freq: 523.25, dur: 0.35, bass: 130.81 }, // C5 (C chord)
    { freq: 659.25, dur: 0.35 }, // E5
    { freq: 659.25, dur: 0.35 }, // E5
    { freq: 659.25, dur: 0.35 }, // E5
    { freq: 739.99, dur: 0.35 }, // F#5
    { freq: 659.25, dur: 0.4 },  // E5
    { freq: 523.25, dur: 0.35 }, // C5
    { freq: 587.33, dur: 0.8 },  // D5

    // "Just to be with you, and fix what I've broken..."
    { freq: 493.88, dur: 0.35, bass: 164.81 }, // B4 (Em chord)
    { freq: 587.33, dur: 0.35 }, // D5
    { freq: 587.33, dur: 0.35 }, // D5
    { freq: 587.33, dur: 0.35 }, // D5
    { freq: 659.25, dur: 0.35 }, // E5
    { freq: 587.33, dur: 0.35 }, // D5
    { freq: 523.25, dur: 0.35 }, // C5
    { freq: 493.88, dur: 0.35 }, // B4
    { freq: 440.00, dur: 0.6 },  // A4

    { freq: 392.00, dur: 0.35, bass: 146.83 }, // G4 (D chord)
    { freq: 493.88, dur: 0.35 }, // B4
    { freq: 493.88, dur: 0.35 }, // B4
    { freq: 493.88, dur: 0.35 }, // B4
    { freq: 523.25, dur: 0.35 }, // C5
    { freq: 493.88, dur: 0.35 }, // B4
    { freq: 440.00, dur: 0.35 }, // A4
    { freq: 392.00, dur: 0.8 },  // G4

    // "Oh, 'cause I need you to see... that you are the reason..."
    { freq: 587.33, dur: 0.4, bass: 130.81 }, // D5 (C chord)
    { freq: 587.33, dur: 0.4 }, // D5
    { freq: 659.25, dur: 0.4 }, // E5
    { freq: 587.33, dur: 0.4 }, // D5
    { freq: 493.88, dur: 0.4 }, // B4
    { freq: 523.25, dur: 0.4 }, // C5
    { freq: 493.88, dur: 0.4 }, // B4
    { freq: 440.00, dur: 0.6 }, // A4

    { freq: 392.00, dur: 0.4, bass: 196.00 }, // G4 (G chord)
    { freq: 493.88, dur: 0.4 }, // B4
    { freq: 440.00, dur: 0.4 }, // A4
    { freq: 392.00, dur: 0.4 }, // G4
    { freq: 369.99, dur: 0.4 }, // F#4
    { freq: 392.00, dur: 1.4 }, // G4 long sustained
  ];

  // Soft romantic chord scale progressions for fallback tracks
  private scales = [
    [293.66, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 783.99], // You Are The Reason (G Major)
    [392.00, 440.00, 493.88, 587.33, 659.25, 783.99, 880.00],        // Rahasia Hati
    [277.18, 349.23, 415.30, 523.25, 622.25, 698.46, 830.61],        // Soledad
  ];

  private async initCtx(): Promise<AudioContext | null> {
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      return this.ctx;
    } catch (e) {
      console.warn('AudioContext initialization warning:', e);
      return null;
    }
  }

  private ytPlayer: any = null;
  private pendingYtVideoId: string | null = null;

  private extractYouTubeId(url?: string): string | null {
    if (!url) return null;
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = url.match(regExp);
      if (match && match[2].length === 11) {
        return match[2];
      }
    }
    if (/^[a-zA-Z0-9_-]{11}$/.test(url.trim())) {
      return url.trim();
    }
    return null;
  }

  private ensureYouTubeContainer(): HTMLElement {
    let container = document.getElementById('youtube-audio-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'youtube-audio-container';
      container.style.position = 'fixed';
      container.style.bottom = '-9999px';
      container.style.right = '-9999px';
      container.style.width = '1px';
      container.style.height = '1px';
      container.style.opacity = '0';
      container.style.pointerEvents = 'none';
      container.style.zIndex = '-9999';
      document.body.appendChild(container);
    }
    return container;
  }

  private playYouTubeAudio(videoId: string, trackIndex: number) {
    this.ensureYouTubeContainer();
    this.pendingYtVideoId = videoId;

    const playOrInit = () => {
      if ((window as any).YT && (window as any).YT.Player) {
        if (!this.ytPlayer) {
          try {
            this.ytPlayer = new (window as any).YT.Player('youtube-audio-container', {
              height: '1',
              width: '1',
              videoId: videoId,
              playerVars: {
                autoplay: 1,
                loop: 1,
                playlist: videoId,
                controls: 0,
                playsinline: 1,
              },
              events: {
                onReady: (event: any) => {
                  if (this.isPlaying) {
                    event.target.playVideo();
                  }
                },
                onError: (err: any) => {
                  console.warn('YouTube playback error, fallback to synth:', err);
                  if (this.isPlaying) {
                    this.playSynthMelody(trackIndex);
                  }
                },
              },
            });
          } catch (e) {
            console.warn('YouTube Player init failed, fallback to synth:', e);
            this.playSynthMelody(trackIndex);
          }
        } else {
          try {
            this.ytPlayer.loadVideoById(videoId);
            if (this.isPlaying) {
              this.ytPlayer.playVideo();
            }
          } catch (e) {
            console.warn('YouTube loadVideoById error, fallback to synth:', e);
            this.playSynthMelody(trackIndex);
          }
        }
      } else {
        // Load YouTube iFrame API if not already present
        if (!(window as any).ytScriptLoading) {
          (window as any).ytScriptLoading = true;
          const tag = document.createElement('script');
          tag.src = 'https://www.youtube.com/iframe_api';
          const firstScriptTag = document.getElementsByTagName('script')[0];
          firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);
        }

        const prevOnReady = (window as any).onYouTubeIframeAPIReady;
        (window as any).onYouTubeIframeAPIReady = () => {
          if (prevOnReady) prevOnReady();
          if (this.pendingYtVideoId && this.isPlaying) {
            playOrInit();
          }
        };
      }
    };

    playOrInit();
  }

  public async playTrack(trackIndex: number = 0, audioUrl?: string) {
    this.stop();
    this.currentTrackIndex = trackIndex;
    this.isPlaying = true;

    // Check if it's a YouTube video link/ID
    const ytId = this.extractYouTubeId(audioUrl);
    if (ytId) {
      this.playYouTubeAudio(ytId, trackIndex);
      return;
    }

    // Check if an external audio URL or local path is provided and exists
    if (
      audioUrl &&
      (audioUrl.startsWith('http://') ||
        audioUrl.startsWith('https://') ||
        audioUrl.startsWith('/') ||
        audioUrl.endsWith('.mp3'))
    ) {
      try {
        const audio = new Audio(audioUrl);
        this.currentAudioElement = audio;

        let hasFailed = false;
        audio.onerror = () => {
          if (!hasFailed && this.isPlaying) {
            hasFailed = true;
            console.warn(`File ${audioUrl} tidak ditemukan. Memutar melodi synthesizer.`);
            this.playSynthMelody(trackIndex);
          }
        };

        audio.onended = () => {
          this.isPlaying = false;
        };

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn('Autoplay error / play rejected:', err);
            if (!hasFailed && this.isPlaying) {
              hasFailed = true;
              this.playSynthMelody(trackIndex);
            }
          });
        }
        return;
      } catch (err) {
        console.warn('Audio play error, fallback to synth:', err);
      }
    }

    await this.playSynthMelody(trackIndex);
  }

  private async playSaxTone(freq: number, durationSec: number = 0.5, volume: number = 0.16) {
    if (!this.ctx || !this.isPlaying) return;
    try {
      const now = this.ctx.currentTime;

      // Primary Saxophone Oscillator (Sawtooth with lowpass filter gives classic warm sax reed timbre)
      const saxOsc = this.ctx.createOscillator();
      saxOsc.type = 'sawtooth';
      saxOsc.frequency.setValueAtTime(freq, now);

      // Secondary sub-oscillator for warmth (Triangle wave)
      const subOsc = this.ctx.createOscillator();
      subOsc.type = 'triangle';
      subOsc.frequency.setValueAtTime(freq, now);

      // Formant / Body Filter (Acoustic resonance of saxophone horn)
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      // Cutoff frequency scales with note pitch for natural horn resonance
      const cutoff = Math.min(2400, Math.max(800, freq * 2.8));
      filter.frequency.setValueAtTime(cutoff, now);
      filter.Q.setValueAtTime(3.2, now); // Resonance peak gives expressive sax character

      // Vibrato LFO (Delayed vibrato for romantic saxophone feel)
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(5.2, now); // 5.2 Hz vibrato
      lfoGain.gain.setValueAtTime(0, now);
      // Smoothly fade in vibrato
      lfoGain.gain.linearRampToValueAtTime(freq * 0.016, now + 0.22);
      
      lfo.connect(saxOsc.frequency);
      lfo.connect(subOsc.frequency);

      // Volume Envelope (Smooth sax breath attack and release)
      const mainGain = this.ctx.createGain();
      mainGain.gain.setValueAtTime(0, now);
      mainGain.gain.linearRampToValueAtTime(volume, now + 0.11);
      mainGain.gain.setValueAtTime(volume * 0.88, now + durationSec * 0.65);
      mainGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.4);

      // Sub gain
      const subGain = this.ctx.createGain();
      subGain.gain.setValueAtTime(0, now);
      subGain.gain.linearRampToValueAtTime(volume * 0.35, now + 0.1);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.3);

      // Connect nodes
      saxOsc.connect(filter);
      filter.connect(mainGain);
      subOsc.connect(subGain);

      mainGain.connect(this.ctx.destination);
      subGain.connect(this.ctx.destination);

      lfo.start(now);
      saxOsc.start(now);
      subOsc.start(now);

      const stopTime = now + durationSec + 0.5;
      lfo.stop(stopTime);
      saxOsc.stop(stopTime);
      subOsc.stop(stopTime);
    } catch (err) {
      console.warn('Saxophone tone generation error:', err);
    }
  }

  private async playTone(freq: number, durationSec: number = 0.5, volume: number = 0.15, type: OscillatorType = 'sine') {
    if (!this.ctx || !this.isPlaying) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + durationSec + 0.5);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + durationSec + 0.6);
    } catch (err) {
      console.warn('Tone generation error:', err);
    }
  }

  private async playSynthMelody(trackIndex: number) {
    const audioContext = await this.initCtx();
    if (!audioContext) return;

    let noteIndex = 0;

    const scheduleNext = () => {
      if (!this.isPlaying || !this.ctx) return;

      if (trackIndex === 0) {
        // "You Are The Reason" Romantic Saxophone Solo Melody
        const currentNote = this.youAreTheReasonMelody[noteIndex % this.youAreTheReasonMelody.length];
        
        // Lead Saxophone note
        this.playSaxTone(currentNote.freq, currentNote.dur + 0.35, 0.16);

        // Soft backing chord/bass pad for rich atmosphere
        if (currentNote.bass) {
          this.playTone(currentNote.bass, currentNote.dur + 0.8, 0.08, 'sine');
          this.playTone(currentNote.bass * 1.5, currentNote.dur + 0.6, 0.04, 'triangle');
        }

        noteIndex++;
        const nextTimeMs = currentNote.dur * 1000;
        this.timer = window.setTimeout(scheduleNext, nextTimeMs);
      } else {
        // Generic fallback with romantic Saxophone timbre
        const trackScale = this.scales[trackIndex % this.scales.length];
        const freq = trackScale[noteIndex % trackScale.length];

        this.playSaxTone(freq, 1.1, 0.15);
        this.playTone(freq * 0.5, 1.2, 0.05, 'sine');

        noteIndex++;
        const tempo = trackIndex === 1 ? 420 : 380;
        this.timer = window.setTimeout(scheduleNext, tempo);
      }
    };

    scheduleNext();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.currentAudioElement) {
      try {
        this.currentAudioElement.pause();
        this.currentAudioElement.currentTime = 0;
      } catch (_) {}
      this.currentAudioElement = null;
    }
    if (this.ytPlayer && typeof this.ytPlayer.pauseVideo === 'function') {
      try {
        this.ytPlayer.pauseVideo();
      } catch (_) {}
    }
  }

  public async toggle(trackIndex: number = 0, audioUrl?: string): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      await this.playTrack(trackIndex, audioUrl);
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const synthEngine = new AudioSynthEngine();


