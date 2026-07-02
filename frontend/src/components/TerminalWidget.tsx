"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COMMANDS = [
  { cmd: 'whoami', output: 'Muhammed Salih KM' },
  { cmd: 'experience', output: '3+ Years Full Stack Dev' },
  { cmd: 'skills', output: 'React · Node · MongoDB · Flutter' },
  { cmd: 'clients', output: 'PPM · HSS · Kottukkara · I3 Optics' },
  { cmd: 'stack', output: 'MERN + Next.js + Tailwind' },
  { cmd: 'status', output: 'Available for hire ✅' },
];

const CODE_SNIPPET = `const developer = {
  name: "Muhammed Salih KM",
  experience: "3+ years",
  stack: ["React", "Node", "MongoDB"],
  status: "Building cool things 🚀"
}`;

export default function TerminalWidget() {
  const [mounted, setMounted] = useState(false);
  const [cmdIndex, setCmdIndex] = useState(0);
  const [displayedCmd, setDisplayedCmd] = useState('');
  const [displayedOutput, setDisplayedOutput] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [displayedCode, setDisplayedCode] = useState('');
  const [phase, setPhase] = useState<'typing-cmd' | 'showing-output' | 'clearing'>('typing-cmd');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;

    const current = COMMANDS[cmdIndex % COMMANDS.length];
    
    if (phase === 'typing-cmd') {
      // Type command char by char
      if (displayedCmd.length < current.cmd.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayedCmd(current.cmd.slice(0, displayedCmd.length + 1));
        }, 80);
      } else {
        timeoutRef.current = setTimeout(() => setPhase('showing-output'), 300);
      }
    } else if (phase === 'showing-output') {
      // Show output
      if (displayedOutput === '') {
        setDisplayedOutput(current.output);
        // Every 3rd command, show a code snippet instead
        if (cmdIndex % 3 === 2) {
          timeoutRef.current = setTimeout(() => {
            setShowCode(true);
            let i = 0;
            const typeCode = () => {
              if (i < CODE_SNIPPET.length) {
                setDisplayedCode(CODE_SNIPPET.slice(0, ++i));
                timeoutRef.current = setTimeout(typeCode, 12);
              } else {
                timeoutRef.current = setTimeout(() => {
                  setShowCode(false);
                  setDisplayedCode('');
                  setPhase('clearing');
                }, 2500);
              }
            };
            typeCode();
          }, 400);
        } else {
          timeoutRef.current = setTimeout(() => setPhase('clearing'), 2500);
        }
      }
    } else if (phase === 'clearing') {
      setDisplayedCmd('');
      setDisplayedOutput('');
      setCmdIndex(i => i + 1);
      setPhase('typing-cmd');
    }

    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [mounted, phase, displayedCmd, displayedOutput, cmdIndex]);

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 3 }}
      className="absolute bottom-full right-0 mb-3 w-[240px] pointer-events-none"
    >
      <div className="bg-[#0d1117] border border-[#22d3ee]/20 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(34,211,238,0.1)]">
        {/* Terminal Header */}
        <div className="flex items-center gap-1.5 px-3 py-2 bg-[#161b22] border-b border-white/5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          <span className="text-[10px] text-white/30 ml-1 font-mono">salih@portfolio</span>
        </div>
        
        {/* Terminal Body */}
        <div className="p-3 font-mono text-xs min-h-[80px]">
          {showCode ? (
            <pre className="text-[#22d3ee]/80 text-[9px] leading-relaxed whitespace-pre-wrap">
              {displayedCode}
              <span className="animate-pulse">█</span>
            </pre>
          ) : (
            <>
              <div className="flex items-start gap-1.5">
                <span className="text-[#22d3ee] shrink-0">$</span>
                <span className="text-white/90">
                  {displayedCmd}
                  {phase === 'typing-cmd' && <span className="animate-pulse">█</span>}
                </span>
              </div>
              {displayedOutput && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-1 text-green-400/80 pl-3"
                >
                  {displayedOutput}
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
