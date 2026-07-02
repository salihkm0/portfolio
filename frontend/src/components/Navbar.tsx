"use client";

import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, Briefcase, Terminal } from 'lucide-react';
import { useRobotStore } from '@/store/useRobotStore';

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills', message: 'MERN Stack Expert 💻' },
  { name: 'Experience', to: 'experience' },
  { name: 'Projects', to: 'projects', message: 'Check out his work 🚀' },
  { name: 'Contact', to: 'contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setEmotion, showMessage, toggleDevMode, toggleRecruiterMode } = useRobotStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="cursor-pointer flex items-center gap-2 text-2xl font-bold group"
        >
          <Code2 className="text-[var(--color-brand-blue)] group-hover:text-[var(--color-brand-purple)] transition-colors" />
          <span className="text-gradient">MS.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              spy={true}
              activeClass="text-[var(--color-brand-blue)] font-medium"
              onMouseEnter={() => {
                if (link.message) {
                  setEmotion('happy');
                  showMessage(link.message);
                }
              }}
              className="text-[var(--color-text-gray)] hover:text-white cursor-pointer transition-colors text-sm uppercase tracking-wider font-medium"
            >
              {link.name}
            </Link>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleRecruiterMode}
            title="Recruiter Mode"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 transition-all text-xs font-semibold uppercase tracking-wider"
          >
            <Briefcase size={12} />Recruiter Mode
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleDevMode}
            title="Developer Mode (Ctrl+Shift+D)"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--color-brand-blue)]/10 border border-[var(--color-brand-blue)]/30 text-[var(--color-brand-blue)] hover:bg-[var(--color-brand-blue)]/20 transition-all text-xs font-semibold uppercase tracking-wider"
          >
            <Terminal size={12} />Dev Mode
          </motion.button>
          <a
            href="#contact"
            onMouseEnter={() => {
              setEmotion('happy');
              showMessage('Send him a message! 😊');
            }}
            className="px-5 py-2 rounded-full border border-[var(--color-brand-blue)] text-[var(--color-brand-blue)] hover:bg-[var(--color-brand-blue)] hover:text-white transition-all duration-300 text-sm font-medium"
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  onClick={() => setIsOpen(false)}
                  className="text-[var(--color-text-gray)] hover:text-[var(--color-brand-blue)] cursor-pointer py-2 border-b border-white/5"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
