"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRobotStore } from '@/store/useRobotStore';

interface AchievementToastProps {
  name: string;
  emoji?: string;
}

// The internal toast renderer
function Toast({ name, emoji = '🏆', onDone }: AchievementToastProps & { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 3500);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="flex items-center gap-3 bg-gradient-to-r from-amber-500/90 to-orange-500/90 backdrop-blur-sm border border-amber-400/30 text-white px-4 py-3 rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.4)] min-w-[220px]"
    >
      <div className="text-2xl">{emoji}</div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Achievement Unlocked</p>
        <p className="text-sm font-semibold">{name}</p>
      </div>
    </motion.div>
  );
}

export default function AchievementToast() {
  const { achievements } = useRobotStore();
  const [queue, setQueue] = useState<string[]>([]);
  const [seenAchievements, setSeenAchievements] = useState<Set<string>>(new Set());

  // Watch for new achievements and queue them
  useEffect(() => {
    achievements.forEach((a) => {
      if (!seenAchievements.has(a)) {
        setSeenAchievements(prev => new Set([...prev, a]));
        setQueue(prev => [...prev, a]);
      }
    });
  }, [achievements, seenAchievements]);

  const dismiss = () => setQueue(prev => prev.slice(1));

  const EMOJIS: Record<string, string> = {
    'Viewed Projects': '📂',
    'Explored Skills': '🛠️',
    'Potential Client': '🤝',
    'Read About': '👤',
    'Robot Feeder': '🍪',
  };

  return (
    <div className="fixed top-6 right-6 z-[300] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {queue[0] && (
          <Toast
            key={queue[0]}
            name={queue[0]}
            emoji={EMOJIS[queue[0]] || '🏆'}
            onDone={dismiss}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
