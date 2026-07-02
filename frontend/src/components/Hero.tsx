"use client";

import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-scroll';
import { Download, ArrowRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import dynamic from 'next/dynamic';
import { useRobotStore } from '@/store/useRobotStore';

const RobotAssistant = dynamic(() => import('./RobotAssistant'), { ssr: false });

const Hero = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-30% 0px -30% 0px" });
  const { setEmotion, showMessage } = useRobotStore();

  useEffect(() => {
    if (isInView) {
      setEmotion('idle');
    }
  }, [isInView, setEmotion]);

  const handleResumeDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setEmotion('excited');
    showMessage('Fetching Resume... 📄', 2000);
    setTimeout(() => {
      showMessage('Here you go! 📥', 2000);
      setEmotion('happy');
      window.open('/resume.pdf', '_blank');
    }, 1800);
  };

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--color-brand-blue)] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-[var(--color-brand-purple)] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-[var(--color-brand-blue)] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-4000" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-[var(--color-brand-blue)]/30 bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)] text-sm font-medium mb-6">
            3+ Years Experience
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
            Hi, I'm <br />
            <span className="text-gradient">Muhammed Salih KM</span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-white font-semibold mb-6">
            Software Developer
          </h2>
          
          <p className="text-[var(--color-text-gray)] text-lg mb-8 max-w-lg leading-relaxed">
            Building scalable software solutions, web applications, and modern digital experiences across all platforms.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              to="projects"
              smooth={true}
              duration={500}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] text-white font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-[var(--color-brand-blue)]/20 transition-all cursor-pointer"
            >
              View Projects <ArrowRight size={18} />
            </Link>
            <a
              href="/resume.pdf"
              onClick={handleResumeDownload}
              className="px-8 py-3 rounded-full border border-white/20 hover:border-white/40 text-white font-medium flex items-center gap-2 glass transition-all"
            >
              Download Resume <Download size={18} />
            </a>
          </div>

          <div className="flex items-center gap-5 text-[var(--color-text-gray)]">
            <a href="https://github.com/salihkm000" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <FaGithub size={24} />
            </a>
            <a href="https://linkedin.com/in/salihkm" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:salihkm000@gmail.com" className="hover:text-white transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        {/* Right Content / Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative hidden md:block"
        >
          <div className="relative w-full aspect-square rounded-full border border-white/10 flex items-center justify-center p-8">
            <div className="absolute inset-0 border border-[var(--color-brand-blue)]/20 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-4 border border-[var(--color-brand-purple)]/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            
            {/* Minimal Code Editor Graphic */}
            <div className="w-full h-3/4 glass rounded-xl border border-white/10 shadow-2xl overflow-hidden flex flex-col relative z-10">
              <div className="h-8 bg-black/40 border-b border-white/10 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="p-6 font-mono text-sm text-[var(--color-text-gray)]">
                <p><span className="text-pink-500">const</span> <span className="text-blue-400">developer</span> = {'{'}</p>
                <p className="ml-4">name: <span className="text-yellow-300">'Muhammed Salih KM'</span>,</p>
                <p className="ml-4">role: <span className="text-yellow-300">'Software Developer'</span>,</p>
                <p className="ml-4">stack: [<span className="text-yellow-300">'MongoDB'</span>, <span className="text-yellow-300">'Express'</span>, <span className="text-yellow-300">'React'</span>, <span className="text-yellow-300">'Node.js'</span>],</p>
                <p className="ml-4">build: <span className="text-blue-400">()</span> <span className="text-pink-500">=&gt;</span> {'{'}</p>
                <p className="ml-8 text-green-400">// crafting scalable solutions</p>
                <p className="ml-8 text-purple-400">return <span className="text-yellow-300">'awesomeness'</span>;</p>
                <p className="ml-4">{'}'}</p>
                <p>{'};'}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Global AI Assistant */}
      <RobotAssistant />
    </section>
  );
};

export default Hero;
