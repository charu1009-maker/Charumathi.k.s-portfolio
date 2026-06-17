import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiAlertTriangle } from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import { useTheme } from '../context/ThemeContext';

export default function NotFound() {
  const { isDark } = useTheme();
  const bg = isDark ? 'bg-dark-900' : 'bg-gradient-to-br from-blue-50 via-white to-pink-50';
  const textMain = isDark ? 'text-white' : 'text-gray-900';
  const textMuted = isDark ? 'text-white/60' : 'text-gray-500';

  return (
    <PageWrapper>
      <div className={`min-h-screen ${bg} flex items-center justify-center px-6 relative overflow-hidden`}>
        <motion.div
          animate={{ y: [-20, 20, -20], scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-primary-500/10 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [20, -20, 20], scale: [1, 1.15, 1] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-accent-500/10 blur-3xl pointer-events-none"
        />

        <div className="text-center relative z-10 max-w-lg">
          {/* Animated illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="relative inline-block mb-8"
          >
            <motion.div
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="font-display text-[10rem] md:text-[12rem] font-black leading-none gradient-text"
            >
              404
            </motion.div>
            <motion.div
              animate={{ y: [-10, 10, -10], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-2 -right-2 md:right-8 p-3 rounded-2xl glass shadow-xl"
            >
              <FiAlertTriangle className="text-yellow-400" size={28} />
            </motion.div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`font-display text-2xl md:text-3xl font-bold mb-3 ${textMain}`}
          >
            Oops! Page Not Found
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={`mb-8 leading-relaxed ${textMuted}`}
          >
            The page you're looking for doesn't exist or may have been moved. Let's get you back on track.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl gradient-bg text-white font-semibold shadow-xl shadow-primary-500/30"
              >
                <FiHome size={18} />
                Return Home
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}
