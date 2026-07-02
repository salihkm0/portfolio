"use client";

import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useRobotStore } from '@/store/useRobotStore';
import TerminalWidget from './TerminalWidget';

// --- Time-based greeting helper ---
function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good Morning! 👋 Ready to build something amazing?";
  if (hour >= 12 && hour < 18) return "Hope you're having a productive day 🚀";
  return "Still coding? Me too 🤖";
}

// --- Visitor scan results ---
const SCAN_RESULTS = [
  "Developer Detected! 💻",
  "Recruiter Detected! 👔",
  "Potential Client Detected! 🚀",
];

// --- Hologram Ring Tech Logos ---
const TECH_LOGOS = [
  { label: "React", color: "#61DAFB" },
  { label: "Node", color: "#339933" },
  { label: "Mongo", color: "#47A248" },
  { label: "Next", color: "#FFFFFF" },
];

export default function RobotAssistant() {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { 
    emotion, message, isCursorEaten, cursorSnacks, hasFeederAchievement, 
    setEmotion, showMessage, eatCursor,
    isVoiceEnabled, toggleVoice,
    addAchievement
  } = useRobotStore();
  
  // Animation states
  const [isBlinking, setIsBlinking] = useState(false);
  const [glowIntensity, setGlowIntensity] = useState(10);
  const [isChewing, setIsChewing] = useState(false);
  const [showAchievement, setShowAchievement] = useState(false);
  const [scanPhase, setScanPhase] = useState<'scanning' | 'result' | 'done'>('scanning');
  const [scanResult, setScanResult] = useState('');
  
  const [eatenCursorPos, setEatenCursorPos] = useState({ x: 0, y: 0 });
  const [fakeCursorVisible, setFakeCursorVisible] = useState(false);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const eyeX = useSpring(0, springConfig);
  const eyeY = useSpring(0, springConfig);
  const headX = useSpring(0, { damping: 30, stiffness: 150, mass: 1 });
  const headY = useSpring(0, { damping: 30, stiffness: 150, mass: 1 });

  const idleTimeout = useRef<NodeJS.Timeout | null>(null);
  const blinkTimeout = useRef<NodeJS.Timeout | null>(null);
  const sleepTimeout = useRef<NodeJS.Timeout | null>(null);
  const lastEatenTime = useRef<number>(0);

  // --- JARVIS Voice ---
  const speak = (text: string) => {
    if (!isVoiceEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 0.9;
    utterance.volume = 0.7;
    window.speechSynthesis.speak(utterance);
  };

  const triggerBlink = () => {
    if (useRobotStore.getState().emotion !== 'sleeping' && !useRobotStore.getState().isCursorEaten) {
      setIsBlinking(true);
      setTimeout(() => {
        setIsBlinking(false);
        if (Math.random() < 0.3) {
          setTimeout(() => {
            setIsBlinking(true);
            setTimeout(() => setIsBlinking(false), 150);
          }, 200);
        }
      }, 150);
    }
    blinkTimeout.current = setTimeout(triggerBlink, 3000 + Math.random() * 5000);
  };

  useEffect(() => {
    setMounted(true);
    triggerBlink();

    // --- Feature 9: Visitor Scan Sequence ---
    setScanPhase('scanning');
    setTimeout(() => {
      const result = SCAN_RESULTS[Math.floor(Math.random() * SCAN_RESULTS.length)];
      setScanResult(result);
      setScanPhase('result');
      setEmotion('curious');
      showMessage(`Scanning Visitor... 🔍`, 1500);
    }, 1000);
    setTimeout(() => {
      const result = SCAN_RESULTS[Math.floor(Math.random() * SCAN_RESULTS.length)];
      setScanResult(result);
      setScanPhase('result');
      setEmotion('excited');
      showMessage(result, 2500);
    }, 2800);

    // --- Feature 1: Time-based Greeting ---
    setTimeout(() => {
      const greeting = getTimeGreeting();
      setEmotion('happy');
      showMessage(greeting, 5000);
      speak(`Welcome to Muhammed Salih's portfolio. ${greeting}`);
      setScanPhase('done');
    }, 6000);

    const handleGlobalActivity = (e?: MouseEvent) => {
      const currentEmotion = useRobotStore.getState().emotion;
      
      if (currentEmotion === 'sleeping' || currentEmotion === 'thinking') {
        setEmotion('idle');
      }

      if (sleepTimeout.current) clearTimeout(sleepTimeout.current);
      sleepTimeout.current = setTimeout(() => {
        setEmotion('sleeping');
      }, 30000);

      if (idleTimeout.current) clearTimeout(idleTimeout.current);
      idleTimeout.current = setTimeout(() => {
        const emo = useRobotStore.getState().emotion;
        if (emo === 'idle') setEmotion('thinking');
      }, 5000);

      if (e && containerRef.current && !useRobotStore.getState().isCursorEaten) {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const distance = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);

        if (distance < 300 && currentEmotion !== 'sleeping') {
          setGlowIntensity(20 + (300 - distance) * 0.05);
        } else {
          setGlowIntensity(10);
        }

        const targetEyeX = Math.cos(angle) * Math.min(12, distance * 0.08);
        const targetEyeY = Math.sin(angle) * Math.min(8, distance * 0.08);
        const targetHeadX = Math.cos(angle) * Math.min(15, distance * 0.03);
        const targetHeadY = Math.sin(angle) * Math.min(8, distance * 0.03);
        eyeX.set(targetEyeX);
        eyeY.set(targetEyeY);
        headX.set(targetHeadX);
        headY.set(targetHeadY);
      }
    };

    window.addEventListener('mousemove', handleGlobalActivity);
    window.addEventListener('scroll', () => handleGlobalActivity());
    handleGlobalActivity();

    return () => {
      window.removeEventListener('mousemove', handleGlobalActivity);
      if (idleTimeout.current) clearTimeout(idleTimeout.current);
      if (blinkTimeout.current) clearTimeout(blinkTimeout.current);
      if (sleepTimeout.current) clearTimeout(sleepTimeout.current);
    };
  }, [eyeX, eyeY, headX, headY, setEmotion, showMessage]);

  // Handle Eat Cursor Logic
  const handleMouthHover = (e: React.MouseEvent) => {
    if (window.innerWidth < 768) return;
    const now = Date.now();
    if (now - lastEatenTime.current < 15000) return;
    if (isCursorEaten) return;

    lastEatenTime.current = now;
    setEatenCursorPos({ x: e.clientX, y: e.clientY });
    setFakeCursorVisible(true);
    eatCursor();

    setTimeout(() => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setEatenCursorPos({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 + 10 });
      }
    }, 50);

    setTimeout(() => { setFakeCursorVisible(false); setIsChewing(true); }, 400);
    setTimeout(() => {
      setIsChewing(false);
      if (!hasFeederAchievement && useRobotStore.getState().cursorSnacks >= 10) {
        setShowAchievement(true);
        addAchievement('Robot Feeder');
        setTimeout(() => setShowAchievement(false), 4000);
      }
    }, 1200);
  };

  if (!mounted) return null;

  const isSleeping = emotion === 'sleeping';
  const isHappy = emotion === 'happy';
  const isExcited = emotion === 'excited';
  const isProud = emotion === 'proud';
  const isThinking = emotion === 'thinking';
  const isEating = emotion === 'eating';
  const showHologram = (emotion === 'idle' || emotion === 'proud' || emotion === 'excited') && !isSleeping;

  let eyeScaleY = isBlinking || isSleeping ? 0.05 : 1;
  let eyeScaleX = 1;
  if (isExcited) { eyeScaleX = 1.2; eyeScaleY = 1.2; }
  if (isThinking) { eyeScaleX = 0.9; eyeScaleY = 0.9; }
  if (isChewing) { eyeScaleY = 0.1; }

  let mouthPath = "M3 2 C3 2 8 8 12 8 C16 8 21 2 21 2";
  if (isThinking) mouthPath = "M5 5 L19 5";
  if (isProud) mouthPath = "M3 5 C3 5 8 8 12 8 C16 8 21 5 21 5";
  if (isEating && !isChewing) mouthPath = "M6 5 C6 0 18 0 18 5 C18 10 6 10 6 5";

  return (
    <div className="fixed right-4 bottom-4 md:right-8 md:bottom-8 z-50 pointer-events-none hidden md:flex items-center justify-center w-[140px] h-[140px] lg:w-[180px] lg:h-[180px]">
      
      {/* Fake Cursor for Eating Animation */}
      <AnimatePresence>
        {fakeCursorVisible && (
          <motion.div
            initial={{ x: eatenCursorPos.x, y: eatenCursorPos.y, scale: 1 }}
            animate={{ x: eatenCursorPos.x, y: eatenCursorPos.y, scale: 0 }}
            transition={{ duration: 0.35, ease: "easeIn" }}
            className="fixed top-0 left-0 w-4 h-4 bg-[var(--color-brand-blue)] rounded-full z-[10000]"
          />
        )}
      </AnimatePresence>

      {/* Achievement Pop-up */}
      <AnimatePresence>
        {showAchievement && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-full right-1/2 translate-x-1/2 mb-4 w-48 bg-gradient-to-r from-amber-500 to-orange-400 text-white px-4 py-3 rounded-xl shadow-2xl flex flex-col items-center gap-1 z-[100]"
          >
            <span className="text-2xl">🍪</span>
            <span className="text-xs font-bold uppercase tracking-wider text-center">Achievement Unlocked</span>
            <span className="text-sm font-medium">Robot Feeder</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terminal Widget */}
      <TerminalWidget />

      {/* Interactive Speech Bubble */}
      <AnimatePresence>
        {message && !isSleeping && !isEating && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className="absolute bottom-[85%] right-[65%] w-max max-w-[220px] bg-white dark:bg-slate-800 text-slate-800 dark:text-white px-4 py-3 rounded-2xl rounded-br-none shadow-xl border border-slate-200 dark:border-slate-700 z-[90]"
          >
            <p className="text-sm font-medium">{message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Voice Toggle Button */}
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={toggleVoice}
        className="absolute -top-2 -left-2 w-7 h-7 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-[var(--color-brand-blue)]/40 transition-all pointer-events-auto z-[60]"
        title={isVoiceEnabled ? "Mute JARVIS" : "Enable JARVIS Voice"}
      >
        {isVoiceEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
      </motion.button>

      {/* Eating Sparks */}
      <AnimatePresence>
        {isChewing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 pointer-events-none">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                animate={{ opacity: 0, y: -30 + Math.random() * 60, x: -30 + Math.random() * 60, scale: 0 }}
                transition={{ duration: 0.5, repeat: Infinity, delay: Math.random() * 0.2 }}
                className="absolute top-1/2 left-1/2 w-2 h-2 bg-yellow-300 rounded-full blur-[1px]"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Feature 13: Holographic Tech Ring */}
      <AnimatePresence>
        {showHologram && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute inset-0 pointer-events-none"
          >
            {TECH_LOGOS.map((logo, i) => {
              const angle = (i / TECH_LOGOS.length) * 360;
              const radius = 82;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;
              return (
                <motion.div
                  key={logo.label}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <motion.div
                    style={{
                      x, y,
                      border: `1px solid ${logo.color}40`,
                      boxShadow: `0 0 8px ${logo.color}60`,
                      color: logo.color
                    }}
                    animate={{ y: [y - 3, y + 3, y - 3] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                    className="absolute text-[8px] font-bold font-mono bg-[#0a0f1a]/80 backdrop-blur-sm px-1.5 py-0.5 rounded-lg"
                  >
                    {logo.label}
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Robot Body */}
      <motion.div
        animate={{ 
          y: isSleeping ? [0, -4, 0] : isExcited ? [0, -16, 0] : [0, -12, 0],
          rotateZ: isThinking ? 5 : isProud ? -5 : 0 
        }}
        transition={{ duration: isSleeping ? 6 : isExcited ? 2 : 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-full h-full flex items-center justify-center pointer-events-auto"
      >
        {/* Mouth Hover Area */}
        <div 
          className="absolute z-[60] w-16 h-16 bottom-2 md:bottom-8 rounded-full bg-transparent cursor-none"
          onMouseEnter={handleMouthHover}
        />

        {/* Chassis */}
        <motion.div
          ref={containerRef}
          style={{ x: headX, y: headY }}
          animate={{ 
            rotateX: isProud ? -15 : 0,
            y: isHappy ? [0, -10, 0, -5, 0] : 0 
          }}
          transition={{ 
            rotateX: { duration: 0.5 },
            y: { duration: 0.6, ease: "easeOut" }
          }}
          className={`
            w-[100px] h-[75px] lg:w-[130px] lg:h-[95px] 
            bg-gradient-to-br from-white via-[#f1f5f9] to-[#cbd5e1] 
            rounded-[40px] shadow-[0_20px_40px_rgba(0,0,0,0.4),inset_0_4px_10px_rgba(255,255,255,0.8)]
            flex items-center justify-center p-2.5 relative border border-white/50
            transition-opacity duration-1000
            ${isSleeping ? 'opacity-50' : 'opacity-100'}
          `}
        >
          {/* Visor */}
          <div className="w-full h-full bg-gradient-to-b from-[#0f172a] to-[#020617] rounded-[30px] overflow-hidden relative shadow-[inset_0_5px_15px_rgba(0,0,0,0.8)] border border-slate-700/50 flex flex-col items-center justify-center">
            <div className="absolute top-1 left-4 right-4 h-4 bg-gradient-to-b from-white/20 to-transparent rounded-full blur-[1px]" />

            <motion.div 
              style={{ x: eyeX, y: eyeY }} 
              animate={{ y: isThinking ? -8 : 0, x: isThinking ? 5 : 0 }}
              className="relative flex flex-col items-center gap-1.5 mt-1"
            >
              <div className="flex gap-4">
                <motion.div
                  animate={{ 
                    scaleY: isChewing ? 0.1 : eyeScaleY, 
                    scaleX: eyeScaleX,
                    borderRadius: isHappy || isEating ? ["50%", "50%", "50%", "100% 100% 0 0"] : "50%"
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-[14px] h-[22px] lg:w-[18px] lg:h-[28px] bg-[#22d3ee] overflow-hidden flex items-end justify-center"
                  style={{ boxShadow: isSleeping ? 'none' : `0 0 ${glowIntensity}px rgba(34,211,238,0.9)` }}
                />
                <motion.div
                  animate={{ 
                    scaleY: isChewing ? 0.1 : isThinking ? 1.2 : eyeScaleY, 
                    scaleX: eyeScaleX,
                    borderRadius: isHappy || isEating ? ["50%", "50%", "50%", "100% 100% 0 0"] : "50%"
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-[14px] h-[22px] lg:w-[18px] lg:h-[28px] bg-[#22d3ee]"
                  style={{ boxShadow: isSleeping ? 'none' : `0 0 ${glowIntensity}px rgba(34,211,238,0.9)` }}
                />
              </div>

              {/* Dynamic Mouth */}
              <motion.svg 
                animate={{ 
                  scale: isHappy ? 1.5 : isSleeping ? 0.5 : isEating ? 1.5 : 1,
                  opacity: isSleeping ? 0.3 : 0.8,
                  y: isChewing ? [0, -2, 0, -2, 0] : 0
                }}
                transition={{ y: { repeat: isChewing ? Infinity : 0, duration: 0.2 } }}
                width="24" height="10" viewBox="0 0 24 10" fill={isEating && !isChewing ? "#22d3ee" : "none"} className="transition-all duration-300"
              >
                <path 
                  d={mouthPath} 
                  stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  style={{ filter: isSleeping ? 'none' : `drop-shadow(0 0 ${glowIntensity/2}px rgba(34,211,238,0.8))` }}
                />
              </motion.svg>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
      
      {/* "Zzz" sleeping particles */}
      <AnimatePresence>
        {isSleeping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute top-0 left-4 pointer-events-none z-[100]">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 0, x: 0, scale: 0.5 }}
                animate={{ opacity: [0, 1, 0], y: -50, x: -30, scale: 1.5 }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 1 }}
                className="absolute text-cyan-400 font-bold text-sm"
              >
                z
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
