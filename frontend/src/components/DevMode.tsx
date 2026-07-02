"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal, Cpu, Zap, BarChart3, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useRobotStore } from '@/store/useRobotStore';

const TECH_STACK = [
  { name: 'React.js', color: '#61DAFB', level: 95 },
  { name: 'Node.js', color: '#339933', level: 90 },
  { name: 'MongoDB', color: '#47A248', level: 88 },
  { name: 'Next.js', color: '#FFFFFF', level: 85 },
  { name: 'Flutter', color: '#02569B', level: 80 },
  { name: 'TypeScript', color: '#3178C6', level: 78 },
  { name: 'Tailwind CSS', color: '#06B6D4', level: 92 },
  { name: 'PostgreSQL', color: '#336791', level: 72 },
];

const STATS = [
  { label: 'Projects Built', value: '15+', icon: Code2 },
  { label: 'Years Experience', value: '3+', icon: Zap },
  { label: 'Happy Clients', value: '10+', icon: BarChart3 },
  { label: 'Technologies', value: '20+', icon: Cpu },
];

const CODING_FACTS = [
  'The first computer bug was an actual bug 🐛 (a moth in a Harvard relay).',
  'Python was named after Monty Python, not the snake 🐍.',
  'The first programmer in history was Ada Lovelace in 1843 👩‍💻.',
  'There are over 700 programming languages in existence.',
  'NASA still uses code from the 1970s in some spacecraft 🚀.',
  '"Hello, World!" first appeared in a C programming guide in 1978.',
];

export default function DevMode() {
  const { isDevModeOpen, toggleDevMode } = useRobotStore();
  const [keysPressed, setKeysPressed] = useState<string[]>([]);
  const [factIndex, setFactIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Konami / Ctrl+Shift+D shortcut
  useEffect(() => {
    const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    let sequence: string[] = [];
    
    const handleKey = (e: KeyboardEvent) => {
      // Ctrl+Shift+D
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        toggleDevMode();
        return;
      }
      
      // Konami
      sequence = [...sequence.slice(-9), e.key];
      if (sequence.join(',') === KONAMI.join(',')) {
        toggleDevMode();
        sequence = [];
      }
    };
    
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [toggleDevMode]);

  // Rotate coding facts
  useEffect(() => {
    if (!isDevModeOpen) return;
    const timer = setInterval(() => setFactIndex(i => (i + 1) % CODING_FACTS.length), 4000);
    return () => clearInterval(timer);
  }, [isDevModeOpen]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isDevModeOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg"
          onClick={(e) => e.target === e.currentTarget && toggleDevMode()}
        >
          <motion.div
            initial={{ scale: 0.8, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 40 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="w-full max-w-3xl bg-[#0d1117] border border-[#22d3ee]/30 rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(34,211,238,0.2)] max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="relative px-6 py-5 border-b border-white/5 bg-gradient-to-r from-[#22d3ee]/10 to-[#a855f7]/10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[#22d3ee]/10 border border-[#22d3ee]/20">
                  <Terminal className="text-[#22d3ee]" size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white font-mono">Developer Mode <span className="text-[#22d3ee]">ACTIVATED</span></h2>
                  <p className="text-xs text-white/40 font-mono">build v3.0.0 · portfolio.muhammedsalih.com</p>
                </div>
              </div>
              <button onClick={toggleDevMode} className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 grid md:grid-cols-2 gap-6">
              {/* Stats */}
              <div>
                <h3 className="text-xs font-mono text-[#22d3ee] uppercase tracking-widest mb-4">📊 Portfolio Stats</h3>
                <div className="grid grid-cols-2 gap-3">
                  {STATS.map(({ label, value, icon: Icon }) => (
                    <div key={label} className="bg-white/3 border border-white/5 rounded-xl p-3 flex items-center gap-2">
                      <Icon size={16} className="text-[#22d3ee] shrink-0" />
                      <div>
                        <p className="text-lg font-bold text-white">{value}</p>
                        <p className="text-[10px] text-white/40">{label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack with Bars */}
              <div>
                <h3 className="text-xs font-mono text-[#22d3ee] uppercase tracking-widest mb-4">⚡ Tech Proficiency</h3>
                <div className="space-y-2.5">
                  {TECH_STACK.map(({ name, color, level }) => (
                    <div key={name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white/70 font-mono">{name}</span>
                        <span style={{ color }} className="font-mono">{level}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${level}%` }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* GitHub Link */}
              <div className="md:col-span-2">
                <h3 className="text-xs font-mono text-[#22d3ee] uppercase tracking-widest mb-3">🔗 Links</h3>
                <div className="flex flex-wrap gap-3">
                  <a href="https://github.com/muhammedsalihkm" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white/70 hover:text-white hover:border-[#22d3ee]/30 transition-all font-mono">
                    <FaGithub size={14} />github.com/muhammedsalihkm
                  </a>
                </div>
              </div>

              {/* Coding Fact */}
              <div className="md:col-span-2 bg-gradient-to-r from-[#22d3ee]/5 to-[#a855f7]/5 border border-white/5 rounded-xl p-4">
                <p className="text-[10px] font-mono text-[#22d3ee] uppercase tracking-widest mb-2">💡 Random Dev Fact</p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={factIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
                    className="text-sm text-white/60"
                  >
                    {CODING_FACTS[factIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-white/5 flex justify-between items-center">
              <p className="text-[10px] font-mono text-white/20">Press <kbd className="px-1 py-0.5 bg-white/10 rounded text-white/40">Ctrl+Shift+D</kbd> to toggle</p>
              <button onClick={toggleDevMode} className="text-xs text-[#22d3ee] hover:underline font-mono">Close Terminal</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
