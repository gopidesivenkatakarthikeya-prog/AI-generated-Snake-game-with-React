/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music, Disc2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRACKS, Track } from '../tracks';

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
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

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-[380px] glass-surface rounded-3xl p-6 neon-border relative overflow-hidden flex flex-col gap-6">
      {/* Background Glow */}
      <div 
        className="absolute inset-0 opacity-10 blur-[100px] pointer-events-none"
        style={{ backgroundColor: currentTrack.color }}
      />

      <div className="flex items-center gap-3 relative">
        <Disc2 className={`text-white/40 ${isPlaying ? 'animate-spin' : ''}`} size={18} style={{ animationDuration: '4s' }} />
        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/40">Now Streaming</span>
      </div>

      <div className="flex items-center gap-4 relative">
        <motion.div 
          key={currentTrack.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 rounded-2xl overflow-hidden neon-border"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <div className="flex flex-col flex-1 min-w-0">
          <motion.h3 
            key={currentTrack.title}
            initial={{ x: 10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-xl font-bold truncate leading-tight tracking-tight uppercase"
          >
            {currentTrack.title}
          </motion.h3>
          <motion.p 
            key={currentTrack.artist}
            initial={{ x: 10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-sm text-white/60 font-mono uppercase tracking-widest"
          >
            {currentTrack.artist}
          </motion.p>
        </div>
      </div>

      <div className="space-y-2 relative">
        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-neon-cyan"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
          />
        </div>
        <div className="flex justify-between text-[8px] font-mono text-white/30 uppercase tracking-widest">
          <span>{formatTime((audioRef.current?.currentTime || 0))}</span>
          <span>{formatTime((audioRef.current?.duration || 0))}</span>
        </div>
      </div>

      <div className="flex items-center justify-between relative px-2">
        <Volume2 className="text-white/30" size={20} />
        <div className="flex items-center gap-8">
          <button 
            onClick={handlePrev}
            className="text-white/50 hover:text-white transition-colors"
          >
            <SkipBack size={28} fill="currentColor" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} className="translate-x-0.5" fill="currentColor" />}
          </button>

          <button 
            onClick={handleNext}
            className="text-white/50 hover:text-white transition-colors"
          >
            <SkipForward size={28} fill="currentColor" />
          </button>
        </div>
        <Music className="text-white/30" size={20} />
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      {/* Track List Mini */}
      <div className="mt-2 pt-6 border-t border-white/5 space-y-3">
        {TRACKS.map((track, i) => (
          <button
            key={track.id}
            onClick={() => {
              setCurrentTrackIndex(i);
              setIsPlaying(true);
            }}
            className={`w-full flex items-center gap-3 text-left group ${i === currentTrackIndex ? 'text-neon-cyan' : 'text-white/40'}`}
          >
            <span className="text-[10px] font-mono w-4">{i + 1}</span>
            <span className="text-[11px] font-bold uppercase tracking-tight flex-1 truncate group-hover:text-white transition-colors">
              {track.title}
            </span>
            {i === currentTrackIndex && isPlaying && (
              <div className="flex gap-0.5 items-end h-3">
                <div className="w-0.5 bg-current animate-music-bar-1" />
                <div className="w-0.5 bg-current animate-music-bar-2" />
                <div className="w-0.5 bg-current animate-music-bar-3" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  if (isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
