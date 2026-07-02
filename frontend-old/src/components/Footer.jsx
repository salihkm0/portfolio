import React from 'react';
import { Link } from 'react-scroll';
import { Code2, Mail, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#050810] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link
              to="home"
              smooth={true}
              duration={500}
              className="cursor-pointer flex items-center gap-2 text-2xl font-bold group mb-6 inline-flex"
            >
              <Code2 className="text-[var(--color-brand-blue)] group-hover:text-[var(--color-brand-purple)] transition-colors" />
              <span className="text-white">MS.</span>
            </Link>
            <p className="text-[var(--color-text-gray)] max-w-sm leading-relaxed mb-8">
              Building scalable web applications and modern digital experiences with the MERN Stack. Open for new opportunities and collaborations.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/salihkm000" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-brand-blue)] hover:text-white text-[var(--color-text-gray)] transition-all">
                <FaGithub size={18} />
              </a>
              <a href="https://linkedin.com/in/salihkm" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-brand-blue)] hover:text-white text-[var(--color-text-gray)] transition-all">
                <FaLinkedin size={18} />
              </a>
              <a href="mailto:salihkm000@gmail.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-brand-blue)] hover:text-white text-[var(--color-text-gray)] transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Skills', 'Experience', 'Projects'].map((item) => (
                <li key={item}>
                  <Link
                    to={item.toLowerCase()}
                    smooth={true}
                    duration={500}
                    className="text-[var(--color-text-gray)] hover:text-[var(--color-brand-blue)] cursor-pointer transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-[var(--color-text-gray)]">
              <li>Web Development</li>
              <li>MERN Applications</li>
              <li>REST APIs</li>
              <li>Mobile Apps</li>
              <li>Server Deployment</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <p className="text-[var(--color-text-gray)] text-sm text-center md:text-left">
            &copy; {currentYear} Muhammed Salih KM. All rights reserved.
          </p>
          <p className="text-sm text-[var(--color-text-gray)]">
            Designed & Developed by <span className="text-white font-medium">Muhammed Salih KM</span>
          </p>
        </div>
      </div>

      {/* Back to top button */}
      <Link
        to="home"
        smooth={true}
        duration={500}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] flex items-center justify-center text-white cursor-pointer shadow-lg hover:shadow-[var(--color-brand-blue)]/30 hover:-translate-y-1 transition-all z-40 group"
      >
        <ArrowUp size={24} className="group-hover:animate-bounce" />
      </Link>
    </footer>
  );
};

export default Footer;
