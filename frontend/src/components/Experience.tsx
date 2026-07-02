"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import axios from 'axios';

const Experience = ({ data = [] }: { data: any[] }) => {
  const [experiences, setExperiences] = useState(data);
  const loading = false;

  

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-brand-blue)]/5 rounded-full blur-[100px] -z-10" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)]">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {loading ? (
            <div className="text-center text-white">Loading experience...</div>
          ) : experiences.length === 0 ? (
            <div className="text-center text-gray-400">No experience records found.</div>
          ) : (
            <div className="relative ml-6 md:ml-0">
              {/* The Central Timeline Line */}
              <div className="absolute top-0 bottom-0 left-[-1px] md:left-[50%] md:-translate-x-1/2 w-0.5 bg-gradient-to-b from-transparent via-[var(--color-brand-blue)]/20 to-transparent" />
              
              {experiences.map((exp, index) => (
                <motion.div 
                  key={exp._id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="mb-16 relative pl-8 md:pl-0"
                >
                  <div className="md:flex items-center justify-between group">
                    {/* Timeline Dot */}
                    <div className="absolute left-[-5px] md:left-[50%] md:-translate-x-1/2 w-4 h-4 bg-[var(--color-bg-navy)] rounded-full border-[3px] border-[var(--color-brand-blue)] group-hover:scale-150 group-hover:border-[var(--color-brand-purple)] group-hover:bg-[var(--color-brand-blue)] transition-all duration-500 z-10 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                    
                    {/* Content Left (Even indexed items go right, Odd go left for md screens) */}
                    <div className={`md:w-[45%] ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:order-2 md:pl-8'}`}>
                      <div className="glass p-8 rounded-3xl border border-white/5 hover:border-[var(--color-brand-blue)]/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-500 hover:-translate-y-1 relative overflow-hidden group-hover:bg-white/[0.03]">
                        {/* Soft Glow Background */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-blue)]/10 rounded-full filter blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        <div className={`flex flex-wrap items-center gap-4 mb-5 relative z-10 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-brand-blue)]/10 to-[var(--color-brand-purple)]/10 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500">
                            <Briefcase className="text-[var(--color-brand-blue)]" size={24} />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                            <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-brand-blue)] bg-[var(--color-brand-blue)]/10 border border-[var(--color-brand-blue)]/20 rounded-full uppercase tracking-wider">
                              {exp.type}
                            </span>
                          </div>
                        </div>
                        
                        <p className={`text-[var(--color-text-gray)] leading-relaxed text-sm md:text-base relative z-10 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                          {exp.description}
                        </p>
                      </div>
                    </div>

                    {/* Empty Space for alignment */}
                    <div className="hidden md:block md:w-[45%]"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
