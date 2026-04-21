/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Database, Shield, Activity, Cpu } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [bootSequence, setBootSequence] = useState(true);

  useEffect(() => {
    const logs = [
      'INITIALIZING_NEURAL_LINK...',
      'LOADING_CORE_SIMULATION...',
      'BYPASSING_FIREWALL...',
      'SYNCING_SYNTH_WAVEFORM...',
      'ACCESS_GRANTED',
      'WELCOME_OPERATOR_77'
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < logs.length) {
        setTerminalLines(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${logs[i]}`]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setBootSequence(false), 800);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-glitch-bg flex flex-col items-center justify-center p-4 selection:bg-neon-magenta selection:text-white cursor-crosshair overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 scanline opacity-30 pointer-events-none z-50"></div>
      <div className="absolute inset-0 crt-flicker pointer-events-none z-40"></div>
      
      {/* Binary Background */}
      <div className="absolute inset-0 opacity-[0.03] text-neon-cyan font-mono text-[8px] overflow-hidden break-words pointer-events-none select-none">
        {Array(100).fill('0101101011010110100101010110').join(' ')}
      </div>

      <AnimatePresence mode="wait">
        {bootSequence ? (
          <motion.div 
            key="boot"
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-start gap-2 bg-black/40 p-12 border border-neon-cyan/20 w-full max-w-2xl font-mono text-neon-cyan"
          >
            <div className="flex items-center gap-3 mb-6">
              <Activity className="animate-pulse text-neon-magenta" size={32} />
              <h1 className="text-3xl font-pixel glitch-text" data-text="SYSTEM_BOOT">SYSTEM_BOOT</h1>
            </div>
            {terminalLines.map((line, idx) => (
              <motion.div 
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                key={idx} 
                className="text-xs tracking-tighter"
              >
                {line}
              </motion.div>
            ))}
            <motion.div 
              animate={{ opacity: [0, 1] }} 
              transition={{ repeat: Infinity, duration: 0.5 }}
              className="w-2 h-4 bg-neon-cyan mt-2"
            />
          </motion.div>
        ) : (
          <motion.main 
            key="app"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            className="w-full max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Column: Metadata & Controls */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              <div className="bg-black/80 border border-neon-magenta/40 p-4 rounded-none relative overflow-hidden">
                <div className="flex items-center gap-2 mb-4">
                  <Database size={16} className="text-neon-magenta" />
                  <span className="text-[10px] font-pixel text-neon-magenta">CORE_STATUS</span>
                </div>
                <div className="space-y-3 font-mono text-[10px]">
                  <div className="flex justify-between border-b border-neon-magenta/10 pb-1">
                    <span className="opacity-60 text-neon-cyan">IDENTITY</span>
                    <span className="text-neon-magenta">GUEST_404</span>
                  </div>
                  <div className="flex justify-between border-b border-neon-magenta/10 pb-1">
                    <span className="opacity-60 text-neon-cyan">LOCALE</span>
                    <span className="text-neon-magenta">VOID_SECTOR</span>
                  </div>
                  <div className="flex justify-between border-b border-neon-magenta/10 pb-1">
                    <span className="opacity-60 text-neon-cyan">VOLTAGE</span>
                    <span className="text-neon-magenta">STABLE</span>
                  </div>
                </div>
                <div className="mt-6 h-12 flex items-end gap-1 opacity-40">
                  {Array(20).fill(0).map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: [Math.random() * 100 + '%', Math.random() * 100 + '%'] }}
                      transition={{ repeat: Infinity, duration: 0.1 }}
                      className="flex-1 bg-neon-magenta"
                    />
                  ))}
                </div>
              </div>

              <MusicPlayer />
            </div>

            {/* Center: The Game */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="w-full flex items-center justify-center gap-4 mb-8">
                <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent shadow-[0_0_10px_#00f3ff]"></div>
                <h1 className="text-2xl font-pixel tracking-widest glitch-text text-center px-4" data-text="NEURAL_SNAKE">
                  NEURAL_SNAKE
                </h1>
                <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent shadow-[0_0_10px_#00f3ff]"></div>
              </div>

              <SnakeGame />

              <div className="mt-8 flex gap-8 text-neon-cyan/40 font-pixel text-[8px] uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <Shield size={10} />
                  <span>SECURE_ENCRYPTION_LAYER_ACTIVE</span>
                </div>
                <div className="flex items-center gap-2">
                  <Cpu size={10} />
                  <span>PROC_USAGE_98%</span>
                </div>
              </div>
            </div>

            {/* Right Column: Decorative Log */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              <div className="bg-black/60 border border-neon-cyan/20 p-4 font-mono text-[9px] text-neon-cyan/60 h-full max-h-[400px] overflow-hidden relative">
                <div className="flex items-center gap-2 mb-4 opacity-100 text-neon-cyan">
                  <Terminal size={14} />
                  <span className="text-[10px] font-pixel">EVENT_LOG</span>
                </div>
                <div className="space-y-1">
                  {terminalLines.slice(-15).map((line, i) => (
                    <div key={i} className="whitespace-nowrap overflow-hidden text-ellipsis">
                      {line}
                    </div>
                  ))}
                  <div className="text-neon-cyan animate-pulse">{`>_ SYSTEM_IDLE`}</div>
                </div>
                {/* Visual Glitch Layer */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-neon-magenta/10 skew-x-12 translate-x-4 -translate-y-4"></div>
              </div>

              <div className="p-4 border border-neon-cyan/10 text-center font-pixel text-[8px] leading-relaxed opacity-40">
                PRODUCED_BY_QUANTUM_CORE<br/>
                MODEL_G3_PREVIEW<br/>
                DO_NOT_DISCONNECT_DURING_SAVE
              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Extreme Glitch Elements (Randomly appear) */}
      <motion.div 
        animate={{ opacity: [0, 0.4, 0, 0.2, 0] }}
        transition={{ repeat: Infinity, duration: 4, times: [0, 0.05, 0.1, 0.15, 1] }}
        className="fixed top-1/4 left-0 w-full h-[1px] bg-neon-magenta z-[60] mix-blend-screen"
      />
      <motion.div 
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ repeat: Infinity, duration: 5, delay: 2 }}
        className="fixed bottom-1/3 left-1/4 w-32 h-32 border border-neon-cyan/20 z-[60] rotate-45 skew-y-12 pointer-events-none"
      />
    </div>
  );
}
