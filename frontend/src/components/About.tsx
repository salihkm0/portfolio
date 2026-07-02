"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Briefcase, Layers } from 'lucide-react';

const About = () => {
  const stats = [
    {
      icon: <Briefcase className="text-[var(--color-brand-blue)] mb-2" size={32} />,
      title: "Experience",
      value: "3+ Years",
      desc: "Software Dev"
    },
    {
      icon: <Code className="text-[var(--color-brand-purple)] mb-2" size={32} />,
      title: "Projects",
      value: "20+",
      desc: "Completed"
    },
    {
      icon: <Layers className="text-emerald-400 mb-2" size={32} />,
      title: "Technologies",
      value: "15+",
      desc: "Mastered"
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <div className="w-20 h-1 bg-[var(--color-brand-blue)] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass p-8 rounded-2xl border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-blue)]/10 rounded-full filter blur-[40px] group-hover:bg-[var(--color-brand-blue)]/20 transition-all" />
              <h3 className="text-2xl font-semibold mb-4 text-white">My Journey</h3>
              <p className="text-[var(--color-text-gray)] leading-relaxed mb-6">
                I am a Software Developer with over 3 years of experience designing and developing scalable solutions across web, mobile, and desktop environments. 
              </p>
              <p className="text-[var(--color-text-gray)] leading-relaxed">
                My expertise includes React.js, Node.js, Express.js, MongoDB, REST APIs, Flutter, JavaScript, and cloud deployment. I focus on creating high-performance, user-friendly solutions that help businesses grow and operate efficiently.
              </p>
              
              <div className="mt-8 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-white/80">Available for new opportunities</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <div 
                key={index}
                className={`glass p-6 rounded-2xl border border-white/5 hover:border-[var(--color-brand-blue)]/30 transition-colors ${index === 2 ? 'col-span-2 md:col-span-1' : ''}`}
              >
                {stat.icon}
                <h4 className="text-3xl font-bold text-white mb-1">{stat.value}</h4>
                <p className="text-sm font-medium text-white/70">{stat.title}</p>
                <p className="text-xs text-[var(--color-text-gray)] mt-1">{stat.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
