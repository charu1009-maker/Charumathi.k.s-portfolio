import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className={`relative z-10 border-t ${isDark ? 'border-white/10 bg-dark-900' : 'border-gray-200 bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="font-display text-2xl font-bold mb-3">
              <span className="gradient-text">K.S.Charumathi</span>
            </div>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
              Full Stack Developer & Web Developer passionate about building elegant, impactful solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map(page => (
                <Link
                  key={page}
                  to={`/${page === 'Home' ? '' : page.toLowerCase()}`}
                  className={`text-sm hover:text-primary-400 transition-colors ${isDark ? 'text-white/50' : 'text-gray-500'}`}
                >
                  {page}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Get In Touch</h4>
            <div className="flex flex-col gap-2">
              <a href="mailto:charumathi10906@gmail.com" className={`flex items-center gap-2 text-sm hover:text-primary-400 transition-colors ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                <FiMail size={14} /> charumathi10906@gmail.com
              </a>
              <a href="tel:7395870377" className={`flex items-center gap-2 text-sm hover:text-primary-400 transition-colors ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                <FiPhone size={14} /> 7395870377
              </a>
            </div>
            <div className="flex gap-3 mt-4">
              {[
                { icon: <FiGithub size={16} />, href: 'https://github.com/charu1009-maker' },
                { icon: <FiLinkedin size={16} />, href: 'https://www.linkedin.com/in/charumathi-k-s-874809318' },
                { icon: <FiMail size={16} />, href: 'mailto:charumathi10906@gmail.com' },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="p-2 rounded-xl glass text-primary-400 hover:text-primary-300"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className={`border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-2 ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
          <p className={`text-sm ${isDark ? 'text-white/30' : 'text-gray-400'}`}>
            © 2025 K.S.Charumathi. All rights reserved.
          </p>
          <p className={`text-sm ${isDark ? 'text-white/30' : 'text-gray-400'}`}>
            Crafted with <span className="text-accent-500">♥</span> using React & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
