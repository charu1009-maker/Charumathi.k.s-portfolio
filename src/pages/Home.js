import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiArrowRight,
} from "react-icons/fi";
import { HiCode } from "react-icons/hi";
import PageWrapper from "../components/PageWrapper";
import { useTheme } from "../context/ThemeContext";

const roles = [
  "Full Stack Developer",
  "Web Developer",
  "React Enthusiast",
  "Problem Solver",
  "CS Engineer",
];

const stats = [
  { value: "3+", label: "Projects Built" },
  { value: "9+", label: "Skills Mastered" },
  { value: "1", label: "Internship" },
  { value: "3rd", label: "Year Student" },
];

function TypingEffect({ words }) {
  const [currentWord, setCurrentWord] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWord];
    const speed = isDeleting ? 60 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(word.substring(0, currentText.length + 1));
        if (currentText === word) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setCurrentText(word.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWord((prev) => (prev + 1) % words.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWord, words]);

  return (
    <span className="gradient-text">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

function FloatingOrb({ className, delay = 0 }) {
  return (
    <motion.div
      animate={{
        y: [-20, 20, -20],
        x: [-10, 10, -10],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 6 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className={className}
    />
  );
}

export default function Home() {
  const { isDark } = useTheme();

  return (
    <PageWrapper>
      <div
        className={`min-h-screen relative overflow-hidden ${isDark ? "bg-dark-900" : "bg-gradient-to-br from-blue-50 via-white to-pink-50"}`}
      >
        {/* Background Orbs */}
        <FloatingOrb
          delay={0}
          className="absolute top-20 left-10 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl pointer-events-none"
        />
        <FloatingOrb
          delay={2}
          className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-accent-500/10 blur-3xl pointer-events-none"
        />
        <FloatingOrb
          delay={4}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary-400/5 blur-3xl pointer-events-none"
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(${isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)"} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)"} 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
            {/* Left Content */}
            <div className="order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-6">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className={isDark ? "text-white/70" : "text-gray-600"}>
                    Available for opportunities
                  </span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className={`font-display text-5xl md:text-6xl xl:text-7xl font-bold leading-tight mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
              >
                Hi, I'm <br />
                <span className="gradient-text">K.S.Charumathi</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-2xl md:text-3xl font-medium mb-6 h-10"
              >
                <TypingEffect words={roles} />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className={`text-lg leading-relaxed mb-8 max-w-lg ${isDark ? "text-white/60" : "text-gray-600"}`}
              >
                Computer Science student passionate about building elegant web
                applications, AI solutions, and innovative tech that makes a
                real difference.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-3 mb-8"
              >
                <a
                  href="https://drive.google.com/file/d/1g9Ei8GcGEETULAOwk54tykdv6sY-TpHw/view?usp=drivesdk"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <motion.button
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl gradient-bg text-white font-semibold shadow-xl shadow-primary-500/30"
                  >
                    <FiDownload size={18} />
                    Download Resume
                  </motion.button>
                </a>

                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl glass font-semibold border ${isDark ? "text-white border-white/20" : "text-gray-700 border-gray-300"}`}
                  >
                    <FiMail size={18} />
                    Contact Me
                  </motion.button>
                </Link>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex items-center gap-4"
              >
                <span
                  className={`text-sm ${isDark ? "text-white/40" : "text-gray-400"}`}
                >
                  Follow me:
                </span>
                {[
                  {
                    icon: <FiGithub size={20} />,
                    href: "https://github.com/charu1009-maker",
                    label: "GitHub",
                  },
                  {
                    icon: <FiLinkedin size={20} />,
                    href: "https://www.linkedin.com/in/charumathi-k-s-874809318",
                    label: "LinkedIn",
                  },
                  {
                    icon: <FiMail size={20} />,
                    href: "mailto:charumathi10906@gmail.com",
                    label: "Email",
                  },
                ].map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4, scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-3 rounded-xl glass hover:text-primary-400 transition-colors ${isDark ? "text-white/60" : "text-gray-600"}`}
                    title={s.label}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Right Content – Profile Picture */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                className="relative"
              >
                {/* Outer rotating ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -inset-6 rounded-full border border-dashed border-primary-400/30"
                />
                {/* Inner glow */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -inset-2 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-500/20 blur-xl"
                />

                {/* Photo */}
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative w-72 h-72 md:w-80 md:h-80 xl:w-96 xl:h-96"
                >
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-white/20 shadow-2xl shadow-primary-500/20">
                    <img
                      src="/port profile.jpg"
                      alt="K.S.Charumathi"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Floating badge */}
                  <motion.div
                    animate={{ y: [-5, 5, -5] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1,
                    }}
                    className="absolute -bottom-4 -right-4 glass px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2"
                  >
                    <HiCode className="text-primary-400" size={18} />
                    <span
                      className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-800"}`}
                    >
                      Full Stack Dev
                    </span>
                  </motion.div>

                  {/* Top badge */}
                  <motion.div
                    animate={{ y: [-5, 5, -5] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2,
                    }}
                    className="absolute -top-4 -left-4 glass px-4 py-2 rounded-2xl shadow-xl"
                  >
                    <span className="text-sm font-semibold gradient-text">
                      BE | CSE
                    </span>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6, scale: 1.03 }}
                className="glass p-6 rounded-2xl text-center group cursor-default"
              >
                <div className="font-display text-4xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div
                  className={`text-sm ${isDark ? "text-white/50" : "text-gray-500"}`}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex justify-center mt-16"
          >
            <Link to="/about">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`flex flex-col items-center gap-2 text-sm ${isDark ? "text-white/40" : "text-gray-400"} hover:text-primary-400 transition-colors`}
              >
                <span>Explore More</span>
                <FiArrowRight className="rotate-90" size={20} />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}
