import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import axios from 'axios';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const res = await axios.get('http://localhost:5001/api/experiences');
        setExperiences(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching experiences:', err);
        setLoading(false);
      }
    };
    fetchExperiences();
  }, []);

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

        <div className="max-w-4xl mx-auto">
          {loading ? (
            <div className="text-center text-white">Loading experience...</div>
          ) : experiences.length === 0 ? (
            <div className="text-center text-gray-400">No experience records found.</div>
          ) : (
            <div className="relative border-l border-white/10 ml-6 md:ml-0">
              {experiences.map((exp, index) => (
                <motion.div 
                  key={exp._id}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="mb-12 relative pl-8 md:pl-0"
                >
                  <div className="md:flex items-center justify-between group">
                    {/* Timeline Dot */}
                    <div className="absolute left-[-5px] md:left-[50%] md:-translate-x-1/2 w-3 h-3 bg-[var(--color-brand-blue)] rounded-full border-4 border-[var(--color-bg-navy)] group-hover:scale-150 group-hover:bg-[var(--color-brand-purple)] transition-all duration-300 z-10" />
                    
                    {/* Content Left (Even indexed items go right, Odd go left for md screens) */}
                    <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'}`}>
                      <div className="glass p-6 rounded-2xl border border-white/5 hover:border-[var(--color-brand-blue)]/30 transition-colors">
                        <div className={`flex items-center gap-3 mb-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                          <Briefcase className="text-[var(--color-brand-purple)]" size={20} />
                          <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        </div>
                        <h4 className="text-[var(--color-brand-blue)] font-medium mb-4">{exp.type}</h4>
                        <p className="text-[var(--color-text-gray)] leading-relaxed text-sm">
                          {exp.description}
                        </p>
                      </div>
                    </div>

                    {/* Empty Space for alignment */}
                    <div className="hidden md:block md:w-5/12"></div>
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
