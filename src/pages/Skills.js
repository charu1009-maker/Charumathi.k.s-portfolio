import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava, FaGitAlt, FaGithub,
} from 'react-icons/fa';
import { SiMysql, SiArduino } from 'react-icons/si';
import { FiCode, FiDatabase, FiTool } from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import { useTheme } from '../context/ThemeContext';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <FiCode size={20} />,
    skills: [
      { name: 'HTML', level: 90, icon: <FaHtml5 size={28} className="text-orange-500" /> },
      { name: 'CSS', level: 85, icon: <FaCss3Alt size={28} className="text-blue-500" /> },
      { name: 'JavaScript', level: 80, icon: <FaJs size={28} className="text-yellow-400" /> },
      { name: 'React', level: 75, icon: <FaReact size={28} className="text-cyan-400" /> },
    ],
  },
  {
    title: 'Backend & Database',
    icon: <FiDatabase size={20} />,
    skills: [
      { name: 'Java', level: 78, icon: <FaJava size={28} className="text-red-500" /> },
      { name: 'MySQL', level: 75, icon: <SiMysql size={28} className="text-blue-400" /> },
    ],
  },
  {
    title: 'Tools & Hardware',
    icon: <FiTool size={20} />,
    skills: [
      { name: 'Arduino', level: 70, icon: <SiArduino size={28} className="text-teal-500" /> },
      { name: 'Git', level: 80, icon: <FaGitAlt size={28} className="text-orange-600" /> },
      { name: 'GitHub', level: 82, icon: <FaGithub size={28} className="text-gray-400" /> },
    ],
  },
];

function SkillBar({ skill, isDark, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ x: 4 }}
      className={`p-5 rounded-2xl ${isDark ? 'glass' : 'bg-white shadow-md border border-gray-100'} group`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <motion.div whileHover={{ rotate: 12, scale: 1.15 }}>{skill.icon}</motion.div>
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>{skill.name}</span>
        </div>
        <span className="font-mono text-sm gradient-text font-bold">{skill.level}%</span>
      </div>
      <div className={`h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-gray-100'}`}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: 'easeOut' }}
          className="h-full rounded-full gradient-bg"
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { isDark } = useTheme();
  const [activeCategory, setActiveCategory] = useState(0);
  const bg = isDark ? 'bg-dark-900' : 'bg-gradient-to-br from-blue-50 via-white to-pink-50';
  const textMain = isDark ? 'text-white' : 'text-gray-900';
  const textMuted = isDark ? 'text-white/60' : 'text-gray-500';

  return (
    <PageWrapper>
      <div className={`min-h-screen ${bg} pt-28 pb-20 px-6`}>
        <div className="fixed top-1/3 left-0 w-72 h-72 rounded-full bg-accent-500/8 blur-3xl pointer-events-none" />
        <div className="fixed bottom-0 right-0 w-96 h-96 rounded-full bg-primary-500/8 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-14"
          >
            <span className={`text-sm font-mono uppercase tracking-widest ${isDark ? 'text-primary-400' : 'text-primary-500'} mb-3 block`}>
              What I Bring
            </span>
            <h1 className={`font-display text-5xl md:text-6xl font-bold ${textMain} mb-4`}>
              My <span className="gradient-text">Skills</span>
            </h1>
            <p className={`max-w-xl mx-auto ${textMuted}`}>
              A growing toolkit of technologies I use to build clean, functional, and scalable applications.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex justify-center mb-12">
            <div className={`inline-flex gap-2 p-2 rounded-2xl ${isDark ? 'glass' : 'bg-white shadow-md border border-gray-100'}`}>
              {skillCategories.map((cat, i) => (
                <motion.button
                  key={cat.title}
                  onClick={() => setActiveCategory(i)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeCategory === i
                      ? 'gradient-bg text-white shadow-lg shadow-primary-500/30'
                      : isDark ? 'text-white/60 hover:text-white' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {cat.icon}
                  <span className="hidden sm:inline">{cat.title}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20"
          >
            {skillCategories[activeCategory].skills.map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} isDark={isDark} delay={i * 0.1} />
            ))}
          </motion.div>

          {/* All Tech Cards */}
          <div className="mb-10">
            <h2 className={`font-display text-3xl font-bold ${textMain} text-center mb-10`}>
              Technology <span className="gradient-text">Stack</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {[
                { name: 'HTML5', icon: <FaHtml5 size={36} className="text-orange-500" /> },
                { name: 'CSS3', icon: <FaCss3Alt size={36} className="text-blue-500" /> },
                { name: 'JavaScript', icon: <FaJs size={36} className="text-yellow-400" /> },
                { name: 'React', icon: <FaReact size={36} className="text-cyan-400" /> },
                { name: 'Java', icon: <FaJava size={36} className="text-red-500" /> },
                { name: 'MySQL', icon: <SiMysql size={36} className="text-blue-400" /> },
                { name: 'Arduino', icon: <SiArduino size={36} className="text-teal-500" /> },
                { name: 'Git', icon: <FaGitAlt size={36} className="text-orange-600" /> },
                { name: 'GitHub', icon: <FaGithub size={36} className={isDark ? 'text-white' : 'text-gray-800'} /> },
              ].map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -10, scale: 1.08, rotate: [0, -3, 3, 0] }}
                  className={`flex flex-col items-center gap-3 p-6 rounded-2xl cursor-default ${isDark ? 'glass' : 'bg-white shadow-md border border-gray-100'}`}
                >
                  {tech.icon}
                  <span className={`text-sm font-medium ${isDark ? 'text-white/70' : 'text-gray-600'}`}>{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
