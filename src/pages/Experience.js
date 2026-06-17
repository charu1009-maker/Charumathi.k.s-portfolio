import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCheckCircle, FiAward } from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import { useTheme } from '../context/ThemeContext';

const responsibilities = [
  'Recreated the company website using HTML and CSS',
  'Learned and applied frontend development best practices',
  'Collaborated with the development team on UI implementation',
  'Translated design requirements into functional web pages',
];

const achievements = [
  { title: 'Hands-on Frontend Experience', desc: 'Gained practical experience rebuilding a live company website from scratch.' },
  { title: 'Industry Best Practices', desc: 'Learned professional frontend development workflows and coding standards.' },
  { title: 'Real-World Application', desc: 'Applied classroom knowledge of HTML/CSS to an actual production website.' },
];

export default function Experience() {
  const { isDark } = useTheme();
  const bg = isDark ? 'bg-dark-900' : 'bg-gradient-to-br from-blue-50 via-white to-pink-50';
  const textMain = isDark ? 'text-white' : 'text-gray-900';
  const textMuted = isDark ? 'text-white/60' : 'text-gray-500';
  const cardBg = isDark ? 'glass' : 'bg-white shadow-lg border border-gray-100';

  return (
    <PageWrapper>
      <div className={`min-h-screen ${bg} pt-28 pb-20 px-6`}>
        <div className="fixed top-32 left-0 w-96 h-96 rounded-full bg-primary-500/8 blur-3xl pointer-events-none" />
        <div className="fixed bottom-10 right-0 w-80 h-80 rounded-full bg-accent-500/8 blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className={`text-sm font-mono uppercase tracking-widest ${isDark ? 'text-primary-400' : 'text-primary-500'} mb-3 block`}>
              My Journey
            </span>
            <h1 className={`font-display text-5xl md:text-6xl font-bold ${textMain} mb-4`}>
              Work <span className="gradient-text">Experience</span>
            </h1>
            <div className="w-24 h-1 gradient-bg rounded-full mx-auto" />
          </motion.div>

          {/* Timeline */}
          <div className="relative pl-10 mb-16">
            <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-transparent rounded-full" />

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="absolute -left-[2.65rem] top-8 w-5 h-5 rounded-full gradient-bg shadow-lg shadow-primary-500/40 flex items-center justify-center"
              >
                <div className="w-2 h-2 rounded-full bg-white" />
              </motion.div>

              <div className={`p-8 rounded-3xl ${cardBg}`}>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-2xl gradient-bg shrink-0">
                      <FiBriefcase className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className={`font-display text-2xl font-bold ${textMain}`}>Full Stack Developer Intern</h3>
                      <p className="gradient-text font-semibold">MindFulAI Technologies Pvt. Ltd.</p>
                    </div>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-sm font-mono ${isDark ? 'bg-white/10 text-primary-300' : 'bg-primary-50 text-primary-600'}`}>
                    Internship
                  </span>
                </div>

                <p className={`leading-relaxed mb-6 ${textMuted}`}>
                  Worked as a Full Stack Developer Intern, recreating the company website using HTML and CSS while learning frontend development practices and gaining hands-on industry experience.
                </p>

                <h4 className={`font-semibold mb-3 ${textMain}`}>Key Responsibilities</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
                  {responsibilities.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-2"
                    >
                      <FiCheckCircle className="text-primary-400 mt-0.5 shrink-0" size={16} />
                      <span className={`text-sm ${textMuted}`}>{item}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-5">
                  {['HTML', 'CSS', 'Frontend Development', 'Web Recreation'].map(tag => (
                    <span key={tag} className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? 'bg-white/10 text-white/70' : 'bg-gray-100 text-gray-600'}`}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8 justify-center">
              <div className="p-2 rounded-xl gradient-bg">
                <FiAward className="text-white" size={18} />
              </div>
              <h2 className={`font-display text-3xl font-bold ${textMain}`}>Key Achievements</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {achievements.map((a, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -8 }}
                  className={`p-6 rounded-2xl text-center ${cardBg}`}
                >
                  <div className="w-12 h-12 rounded-2xl gradient-bg mx-auto flex items-center justify-center mb-4 font-display font-bold text-white text-lg">
                    {i + 1}
                  </div>
                  <h4 className={`font-display font-bold mb-2 ${textMain}`}>{a.title}</h4>
                  <p className={`text-sm leading-relaxed ${textMuted}`}>{a.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}
