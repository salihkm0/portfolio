"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Briefcase, Code2, Users, Mail, Star, ChevronRight, Download } from 'lucide-react';
import { useRobotStore } from '@/store/useRobotStore';

const RECRUITER_DATA = {
  name: "Muhammed Salih KM",
  title: "Full Stack Developer",
  tagline: "Building scalable web & mobile solutions for 3+ years",
  availability: "Available for new projects",
  experience: [
    { role: "Full Stack Developer", type: "Freelance", years: "2021–Present", desc: "Custom software, ERP, e-commerce, school management systems for multiple clients." },
    { role: "MERN Stack Developer", type: "Projects", years: "2021–2024", desc: "Production-grade React + Node.js applications with MongoDB databases." },
  ],
  skills: {
    "Frontend": ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    "Backend": ["Node.js", "Express.js", "REST APIs"],
    "Database": ["MongoDB", "PostgreSQL", "MySQL"],
    "Mobile": ["Flutter", "Dart"],
    "DevOps": ["Git", "Docker", "Linux", "Nginx"],
  },
  projects: [
    { name: "School Management System", stack: "React · Node · MongoDB", highlight: "Used by 500+ students daily" },
    { name: "ERP Solution", stack: "MERN Stack", highlight: "Reduced admin work by 80%" },
    { name: "E-Commerce Platform", stack: "Next.js · Node · PostgreSQL", highlight: "Full payment integration" },
    { name: "Optical Shop App", stack: "Flutter · Node", highlight: "Cross-platform mobile app" },
  ],
  contact: {
    whatsapp: "+91 XXXXX XXXXX",
    email: "muhammedsalihkm@gmail.com",
  }
};

export default function RecruiterMode() {
  const { isRecruiterMode, toggleRecruiterMode } = useRobotStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isRecruiterMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] bg-[#080c14] overflow-y-auto"
        >
          {/* Close Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={toggleRecruiterMode}
            className="fixed top-4 right-4 z-[160] flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white/60 hover:text-white hover:border-white/20 transition-all text-sm"
          >
            <X size={14} /> Exit Recruiter Mode
          </motion.button>

          <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--color-brand-blue)]/10 border border-[var(--color-brand-blue)]/20 rounded-full text-[var(--color-brand-blue)] text-xs font-mono mb-6 uppercase tracking-wider">
                <Star size={12} /> Recruiter Mode Active
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-3">{RECRUITER_DATA.name}</h1>
              <p className="text-xl text-[var(--color-brand-blue)] font-medium mb-2">{RECRUITER_DATA.title}</p>
              <p className="text-white/50 mb-4">{RECRUITER_DATA.tagline}</p>
              <span className="inline-block px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs font-medium">
                ✅ {RECRUITER_DATA.availability}
              </span>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Experience */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/3 border border-white/5 rounded-2xl p-6">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-white/60 uppercase tracking-widest mb-5"><Briefcase size={14} className="text-[var(--color-brand-blue)]" /> Experience</h2>
                <div className="space-y-4">
                  {RECRUITER_DATA.experience.map((exp, i) => (
                    <div key={i} className="border-l-2 border-[var(--color-brand-blue)]/30 pl-4">
                      <p className="font-semibold text-white">{exp.role}</p>
                      <p className="text-xs text-[var(--color-brand-blue)] mb-1">{exp.type} · {exp.years}</p>
                      <p className="text-xs text-white/40">{exp.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Skills */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white/3 border border-white/5 rounded-2xl p-6">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-white/60 uppercase tracking-widest mb-5"><Code2 size={14} className="text-[var(--color-brand-blue)]" /> Tech Skills</h2>
                <div className="space-y-3">
                  {Object.entries(RECRUITER_DATA.skills).map(([cat, list]) => (
                    <div key={cat}>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1.5">{cat}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {list.map(s => (
                          <span key={s} className="px-2 py-0.5 bg-[var(--color-brand-blue)]/10 border border-[var(--color-brand-blue)]/20 rounded-full text-xs text-[var(--color-brand-blue)]">{s}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Key Projects */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white/3 border border-white/5 rounded-2xl p-6">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-white/60 uppercase tracking-widest mb-5"><Star size={14} className="text-[var(--color-brand-blue)]" /> Key Projects</h2>
                <div className="space-y-3">
                  {RECRUITER_DATA.projects.map((p, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-white/3 rounded-xl border border-white/5">
                      <ChevronRight size={14} className="text-[var(--color-brand-blue)] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-white">{p.name}</p>
                        <p className="text-[10px] text-white/30 font-mono">{p.stack}</p>
                        <p className="text-[11px] text-green-400 mt-0.5">↑ {p.highlight}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Contact */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white/3 border border-white/5 rounded-2xl p-6 flex flex-col gap-4">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-white/60 uppercase tracking-widest"><Mail size={14} className="text-[var(--color-brand-blue)]" /> Contact Info</h2>
                <div className="space-y-2">
                  <p className="text-sm text-white/70">📧 {RECRUITER_DATA.contact.email}</p>
                </div>
                <div className="flex flex-col gap-2 mt-auto">
                  <button
                    onClick={toggleRecruiterMode}
                    className="w-full py-3 bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] text-white font-semibold rounded-xl text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Mail size={15} /> Go to Contact Form
                  </button>
                  <a
                    href="/resume.pdf"
                    download
                    className="w-full py-3 bg-white/5 border border-white/10 text-white/70 font-medium rounded-xl text-sm hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                  >
                    <Download size={15} /> Download Resume
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Footer note */}
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-center text-xs text-white/20 mt-10">
              Press <button onClick={toggleRecruiterMode} className="underline hover:text-white/40 transition-colors">Exit Recruiter Mode</button> to return to the full portfolio
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
