/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { NeonBackground } from './components/NeonBackground';
import { motion } from 'motion/react';
import { Cpu, Terminal, Shield } from 'lucide-react';

export default function App() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 lg:p-8 overflow-hidden">
      <NeonBackground />

      {/* Header Info */}
      <header className="fixed top-0 left-0 w-full p-6 flex justify-between items-start z-10 pointer-events-none">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-neon-cyan">
            <Cpu size={16} />
            <span className="text-[10px] font-mono uppercase tracking-[0.4em] font-bold">System Status: Active</span>
          </div>
          <h1 className="text-4xl font-black uppercase tracking-tighter italic">
            Neon <span className="text-neon-cyan">Pulse</span>
          </h1>
        </div>

        <div className="hidden md:flex gap-8">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2 text-white/40">
              <span className="text-[9px] font-mono uppercase tracking-widest">Neural Link</span>
              <Shield size={12} />
            </div>
            <span className="text-[11px] font-mono text-neon-cyan/80 uppercase">Established</span>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2 text-white/40">
              <span className="text-[9px] font-mono uppercase tracking-widest">Protocol</span>
              <Terminal size={12} />
            </div>
            <span className="text-[11px] font-mono text-neon-cyan/80 uppercase">VX-990 Alpha</span>
          </div>
        </div>
      </header>

      {/* Main Content Interface */}
      <main className="relative z-1 container mx-auto flex flex-col xl:flex-row items-center justify-center gap-12 lg:gap-20">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="order-2 xl:order-1"
        >
          <MusicPlayer />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 xl:order-2"
        >
          <SnakeGame />
        </motion.div>

        {/* Decorative elements side rail */}
        <div className="hidden xl:flex flex-col gap-12 order-3 items-center opacity-30">
          <div className="w-px h-32 bg-white/10" />
          <div className="[writing-mode:vertical-rl] text-[10px] font-mono uppercase tracking-[1em] text-white/40">
            Digital Waste Reclamation
          </div>
          <div className="w-px h-32 bg-white/10" />
        </div>
      </main>

      {/* Footer Meta */}
      <footer className="fixed bottom-0 left-0 w-full p-6 flex justify-center items-center pointer-events-none z-10">
        <div className="flex gap-12 text-[9px] font-mono text-white/20 uppercase tracking-[0.3em]">
          <span>© 1999-2024 Arasaka Systems</span>
          <span className="animate-pulse">Waiting for User Input...</span>
          <span>Access Level: Unauthorized</span>
        </div>
      </footer>
    </div>
  );
}
