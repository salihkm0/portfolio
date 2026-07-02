"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ExternalLink, Layers } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useRobotStore } from '@/store/useRobotStore';

const Projects = ({ data = [] }: { data: any[] }) => {
  const [filter, setFilter] = useState('all');
  const [projects, setProjects] = useState(data);
  const loading = false;

  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-30% 0px -30% 0px" });
  const { setEmotion, showMessage, addAchievement } = useRobotStore();

  useEffect(() => {
    if (isInView) {
      setEmotion('excited');
      showMessage("Check out these projects! 🚀");
      addAchievement('Viewed Projects');
    }
  }, [isInView, setEmotion, showMessage, addAchievement]);

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section ref={ref} id="projects" className="py-24 relative bg-[var(--color-bg-navy-light)]/20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-[var(--color-brand-purple)]/10 text-[var(--color-brand-purple)] mb-4">
            <Layers size={24} />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
          <div className="w-20 h-1 bg-[var(--color-brand-purple)] mx-auto rounded-full mb-8" />
          
          {/* Filters */}
          <div className="flex justify-center gap-4 mb-12">
            {['all', 'web', 'mobile'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                    ? 'bg-[var(--color-brand-blue)] text-white shadow-lg shadow-[var(--color-brand-blue)]/20' 
                    : 'glass text-[var(--color-text-gray)] hover:text-white border border-white/10'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {loading ? (
              <div className="col-span-full text-center text-white">Loading projects...</div>
            ) : filteredProjects.length === 0 ? (
              <div className="col-span-full text-center text-gray-400">No projects found.</div>
            ) : (
              filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project._id}
                  className="bg-[var(--color-bg-navy)] rounded-2xl overflow-hidden border border-white/5 hover:border-[var(--color-brand-blue)]/30 transition-all group"
                  onMouseEnter={() => { 
                    setEmotion('excited'); 
                    const techStr = project.tags?.slice(0,3).join(' + ') || 'modern tech';
                    showMessage(`Built with ${techStr} 🤩`);
                  }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-navy)] to-transparent z-10 opacity-60"></div>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 z-20 flex gap-2">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-[var(--color-brand-purple)] transition-colors">
                          <FaGithub size={16} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-[var(--color-brand-blue)] transition-colors">
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-[var(--color-text-gray)] text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags && project.tags.map((tag, i) => (
                        <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)] border border-[var(--color-brand-blue)]/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
