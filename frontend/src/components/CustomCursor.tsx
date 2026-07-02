"use client";

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRobotStore } from '@/store/useRobotStore';

const TAGS = ['<div/>', '</>', '{ }', '=>', '[]', '()', ';', 'const', 'let', 'props', '/>'];

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [particles, setParticles] = useState<any[]>([]);
  
  const { isCursorEaten } = useRobotStore();
  
  const lastPos = useRef({ x: 0, y: 0, time: 0 });

  useEffect(() => {
    const spawnParticles = (x: number, y: number, count: number) => {
      const newParticles = Array.from({ length: count }).map(() => ({
        id: Math.random().toString(36).substring(2, 9),
        x,
        y,
        tag: TAGS[Math.floor(Math.random() * TAGS.length)],
        angle: Math.random() * Math.PI * 2,
        distance: 40 + Math.random() * 80, // Distance to scatter
        rotation: (Math.random() - 0.5) * 360, // Random rotation
      }));

      setParticles((prev) => [...prev.slice(-30), ...newParticles]); // Keep max 30 to prevent lag

      // Remove particles after 800ms
      setTimeout(() => {
        setParticles((prev) => prev.filter(p => !newParticles.find(np => np.id === p.id)));
      }, 800);
    };

    const updateMousePosition = (e: MouseEvent) => {
      const currentX = e.clientX;
      const currentY = e.clientY;
      const currentTime = Date.now();

      setMousePosition({ x: currentX, y: currentY });

      // Calculate speed
      const dt = currentTime - lastPos.current.time;
      if (dt > 0 && lastPos.current.time > 0) {
        const dx = currentX - lastPos.current.x;
        const dy = currentY - lastPos.current.y;
        const speed = Math.sqrt(dx * dx + dy * dy) / dt;

        // If speed is high enough, spawn particles (HTML tags)
        if (speed > 2.5) {
          spawnParticles(currentX, currentY, Math.min(Math.floor(speed), 4));
        }
      }

      lastPos.current = { x: currentX, y: currentY, time: currentTime };
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName?.toLowerCase() === 'a' ||
        target.tagName?.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* HTML Tag Particles */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.8, x: p.x, y: p.y, scale: 0.5, rotate: 0 }}
            animate={{ 
              opacity: 0, 
              x: p.x + Math.cos(p.angle) * p.distance, 
              y: p.y + Math.sin(p.angle) * p.distance,
              scale: 1.2,
              rotate: p.rotation
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 pointer-events-none z-[9997] text-[var(--color-brand-blue)] font-mono text-xs font-bold"
            style={{ textShadow: '0 0 8px rgba(59,130,246,0.8)' }}
          >
            {p.tag}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main Dot */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-[var(--color-brand-blue)] rounded-full pointer-events-none z-[9999] mix-blend-screen"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isCursorEaten ? 0 : isHovering ? 2 : 1,
          opacity: isCursorEaten ? 0 : 0.8
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-[var(--color-brand-purple)] rounded-full pointer-events-none z-[9998]"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isCursorEaten ? 0 : isHovering ? 1.5 : 1,
          opacity: isCursorEaten ? 0 : 0.5
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20, mass: 0.8 }}
      />
    </>
  );
};

export default CustomCursor;
