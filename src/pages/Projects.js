import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiSearch, FiExternalLink } from 'react-icons/fi';
import { HiOutlineShieldCheck, HiOutlineTicket, HiOutlineMusicNote } from 'react-icons/hi';
import PageWrapper from '../components/PageWrapper';
import { useTheme } from '../context/ThemeContext';

const projects = [
  {
    title: 'IoT-based Vehicle Safety System for Drunk Driving Prevention',
    description: 'This project is designed to improve road safety by detecting alcohol consumption and preventing drunk driving using IoT technology.',
    tags: ['IoT', 'Arduino', 'C++', 'Sensors'],
    category: 'IoT',
    icon: <HiOutlineShieldCheck size={32} />,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Smart PDS Token Generation System',
    description: 'The main objective of this project is to improve the efficiency of ration distribution by reducing manual work, avoiding congestion, and ensuring better beneficiary tracking through digital token management.',
    tags: ['Web', 'MySQL', 'JavaScript', 'PHP'],
    category: 'Web',
    icon: <HiOutlineTicket size={32} />,
    color: 'from-blue-500 to-indigo-500',
  },
  {
    title: 'Music Player',
    description: 'Built a Music Player using HTML, CSS, and JavaScript, focusing on clean UI design and smooth functionality. This project helped me strengthen my front-end development skills and improve my understanding of JavaScript DOM manipulation and event handling.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: 'Frontend',
    icon: <HiOutlineMusicNote size={32} />,
    color: 'from-pink-500 to-rose-500',
  },
];

const categories = ['All', 'IoT', 'Web', 'Frontend'];

export default function Projects() {
  const { isDark } = useTheme();
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');

  const bg = isDark ? 'bg-dark-900' : 'bg-gradient-to-br from-blue-50 via-white to-pink-50';
  const textMain = isDark ? 'text-white' : 'text-gray-900';
  const textMuted = isDark ? 'text-white/60' : 'text-gray-500';
  const cardBg = isDark ? 'glass' : 'bg-white shadow-lg border border-gray-100';

  const filtered = projects.filter((p) => {
    const matchesCategory = activeFilter === 'All' || p.category === activeFilter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <PageWrapper>
      <div className={`min-h-screen ${bg} pt-28 pb-20 px-6`}>
        <div className="fixed top-20 right-0 w-96 h-96 rounded-full bg-primary-500/8 blur-3xl pointer-events-none" />
        <div className="fixed bottom-0 left-0 w-80 h-80 rounded-full bg-accent-500/8 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <span className={`text-sm font-mono uppercase tracking-widest ${isDark ? 'text-primary-400' : 'text-primary-500'} mb-3 block`}>
              My Work
            </span>
            <h1 className={`font-display text-5xl md:text-6xl font-bold ${textMain} mb-4`}>
              Featured <span className="gradient-text">Projects</span>
            </h1>
            <p className={`max-w-xl mx-auto ${textMuted}`}>
              A showcase of projects I've built — from IoT safety systems to web applications.
            </p>
          </motion.div>

          {/* Filters + Search */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            <div className="flex gap-2 flex-wrap justify-center">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeFilter === cat
                      ? 'gradient-bg text-white shadow-lg shadow-primary-500/30'
                      : isDark ? 'glass text-white/60 hover:text-white' : 'bg-white shadow-sm border border-gray-200 text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>

            <div className={`relative flex items-center px-4 py-2 rounded-xl ${isDark ? 'glass' : 'bg-white shadow-sm border border-gray-200'} w-full md:w-64`}>
              <FiSearch className={isDark ? 'text-white/40' : 'text-gray-400'} size={16} />
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`ml-2 bg-transparent outline-none w-full text-sm ${isDark ? 'text-white placeholder-white/30' : 'text-gray-700 placeholder-gray-400'}`}
              />
            </div>
          </div>

          {/* Projects Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -10 }}
                  className={`rounded-3xl overflow-hidden ${cardBg} group flex flex-col`}
                >
                  {/* Project visual header */}
                  <div className={`h-40 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="text-white/90"
                    >
                      {project.icon}
                    </motion.div>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                        backgroundSize: '16px 16px',
                      }}
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className={`font-display text-lg font-bold mb-2 leading-snug ${textMain}`}>
                      {project.title}
                    </h3>
                    <p className={`text-sm leading-relaxed mb-4 flex-1 ${textMuted}`}>
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? 'bg-white/10 text-primary-300' : 'bg-primary-50 text-primary-600'}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <motion.a
                        href="https://github.com/charu1009-maker"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl gradient-bg text-white text-sm font-semibold flex-1 justify-center"
                      >
                        <FiGithub size={16} /> Code
                      </motion.a>
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border ${isDark ? 'border-white/20 text-white/60' : 'border-gray-200 text-gray-500'}`}
                        title="Live demo not available"
                      >
                        <FiExternalLink size={16} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-center py-20 ${textMuted}`}
            >
              No projects found matching your search.
            </motion.div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
