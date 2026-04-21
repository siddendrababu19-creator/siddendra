/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const TRACKS: Track[] = [
  {
    id: '1',
    title: 'NEURAL_DRIFT_01',
    artist: 'CYBER_GEN_AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/cyber1/200/200'
  },
  {
    id: '2',
    title: 'VOID_SIGNAL_X',
    artist: 'MACHINA_VOICE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber2/200/200'
  },
  {
    id: '3',
    title: 'GLITCH_PULSE',
    artist: 'SYNTH_CORE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/cyber3/200/200'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="bg-black/80 border border-neon-cyan/50 p-6 rounded-none relative overflow-hidden backdrop-blur-md">
      {/* Glitch Overlay Effect */}
      <div className="absolute inset-0 scanline opacity-20 pointer-events-none"></div>
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-6">
          <motion.div 
            key={currentTrack.id}
            initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            className="w-24 h-24 border-2 border-neon-magenta shadow-[0_0_15px_rgba(255,0,255,0.5)] overflow-hidden flex-shrink-0"
          >
            <img 
              src={currentTrack.cover} 
              alt="Cover" 
              className="w-full h-full object-cover grayscale brightness-125 sepia-[0.5] hue-rotate-[280deg]"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="flex-1 min-w-0">
            <h2 
              className="text-xl font-bold text-neon-cyan glitch-text truncate" 
              data-text={currentTrack.title}
            >
              {currentTrack.title}
            </h2>
            <p className="text-neon-magenta font-mono text-xs mt-1 uppercase tracking-widest opacity-80">
              {currentTrack.artist}
            </p>
            
            <div className="mt-4 flex items-center gap-4">
              <button 
                onClick={prevTrack}
                className="text-neon-cyan hover:text-neon-magenta transition-colors"
                aria-label="Previous Track"
              >
                <SkipBack size={24} />
              </button>
              
              <button 
                onClick={togglePlay}
                className="w-12 h-12 flex items-center justify-center bg-neon-cyan/10 border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all rounded-full shadow-[0_0_10px_rgba(0,243,255,0.3)]"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
              </button>

              <button 
                onClick={nextTrack}
                className="text-neon-cyan hover:text-neon-magenta transition-colors"
                aria-label="Next Track"
              >
                <SkipForward size={24} />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="h-1 bg-neon-cyan/20 w-full relative">
            <motion.div 
              className="absolute h-full bg-neon-cyan shadow-[0_0_8px_rgba(0,243,255,0.8)]"
              style={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
            />
          </div>
          <div className="flex justify-between font-mono text-[10px] text-neon-cyan/60 uppercase tracking-tighter">
            <span>SIGNAL_STRENGTH_100%</span>
            <span>PLAYING_NOW</span>
          </div>
        </div>
      </div>
    </div>
  );
}
