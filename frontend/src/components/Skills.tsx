"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  SiReact, SiRedux, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiBootstrap,
  SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiFlutter, SiDart,
  SiGit, SiGithub, SiPostman, SiLinux, SiNginx, SiDocker, SiFirebase, SiPostgresql
} from 'react-icons/si';
import { Server, Layout, Database, Smartphone, Wrench, Code } from 'lucide-react';
import axios from 'axios';
import { useRobotStore } from '@/store/useRobotStore';

// Dictionary of icons to support dynamic rendering from DB
const iconMap = {
  SiReact: <SiReact className="text-[#61DAFB]" />,
  SiRedux: <SiRedux className="text-[#764ABC]" />,
  SiJavascript: <SiJavascript className="text-[#F7DF1E]" />,
  SiHtml5: <SiHtml5 className="text-[#E34F26]" />,
  SiCss: <SiCss className="text-[#1572B6]" />,
  SiTailwindcss: <SiTailwindcss className="text-[#06B6D4]" />,
  SiBootstrap: <SiBootstrap className="text-[#7952B3]" />,
  SiNodedotjs: <SiNodedotjs className="text-[#339933]" />,
  SiExpress: <SiExpress className="text-white" />,
  SiMongodb: <SiMongodb className="text-[#47A248]" />,
  SiMysql: <SiMysql className="text-[#4479A1]" />,
  SiFlutter: <SiFlutter className="text-[#02569B]" />,
  SiDart: <SiDart className="text-[#0175C2]" />,
  SiGit: <SiGit className="text-[#F05032]" />,
  SiGithub: <SiGithub className="text-white" />,
  SiPostman: <SiPostman className="text-[#FF6C37]" />,
  SiLinux: <SiLinux className="text-[#FCC624]" />,
  SiNginx: <SiNginx className="text-[#009639]" />,
  SiDocker: <SiDocker className="text-[#2496ED]" />,
  SiFirebase: <SiFirebase className="text-[#FFCA28]" />,
  SiPostgresql: <SiPostgresql className="text-[#336791]" />
};

const categoryIconMap = {
  "Frontend": <Layout size={20} />,
  "Backend": <Server size={20} />,
  "Database": <Database size={20} />,
  "Mobile": <Smartphone size={20} />,
  "Tools & DevOps": <Wrench size={20} />,
  "Other": <Code size={20} />
};

const Skills = ({ data = [] }: { data: any[] }) => {
  const [skills, setSkills] = useState(data);
  const loading = false;
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-30% 0px -30% 0px" });
  const { setEmotion, showMessage, addAchievement } = useRobotStore();

  useEffect(() => {
    if (isInView) {
      setEmotion('proud');
      showMessage("MERN Stack Expert! 💻");
      addAchievement('Explored Skills');
    }
  }, [isInView, setEmotion, showMessage, addAchievement]);

  // Group skills by category
  const categories = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section ref={ref} id="skills" className="py-24 relative bg-[var(--color-bg-navy-light)]/30">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)]">Skills</span></h2>
          <div className="w-20 h-1 bg-[var(--color-brand-blue)] mx-auto rounded-full" />
        </motion.div>

        {loading ? (
          <div className="text-center text-white">Loading skills...</div>
        ) : Object.keys(categories).length === 0 ? (
          <div className="text-center text-gray-400">No skills found.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.keys(categories).map((category, catIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className="glass p-6 rounded-2xl border border-white/5 hover:border-[var(--color-brand-purple)]/30 transition-all group"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                  <div className="p-2 rounded-lg bg-[var(--color-brand-purple)]/10 text-[var(--color-brand-purple)] group-hover:bg-[var(--color-brand-purple)]/20 transition-colors">
                    {categoryIconMap[category] || <Code size={20} />}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{category}</h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {categories[category].map((skill, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 hover:scale-105 transition-all cursor-default"
                    >
                      <span className="text-lg text-[var(--color-brand-blue)]">
                        {iconMap[skill.iconName] || <Code size={18} />}
                      </span>
                      <span className="text-sm font-medium text-white/80">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
