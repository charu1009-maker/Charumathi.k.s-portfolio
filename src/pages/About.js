import React from "react";
import { motion } from "framer-motion";
import { FiBook, FiTarget, FiHeart, FiStar } from "react-icons/fi";
import PageWrapper from "../components/PageWrapper";
import { useTheme } from "../context/ThemeContext";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const strengths = [
  {
    icon: "🎯",
    title: "Problem Solver",
    desc: "Analytical approach to breaking complex problems into manageable solutions.",
  },
  {
    icon: "🚀",
    title: "Fast Learner",
    desc: "Quickly adapts to new technologies, frameworks, and programming paradigms.",
  },
  {
    icon: "🤝",
    title: "Team Player",
    desc: "Thrives in collaborative environments and communicates technical concepts clearly.",
  },
  {
    icon: "💡",
    title: "Creative Thinker",
    desc: "Brings innovative ideas and fresh perspectives to every project.",
  },
  {
    icon: "🔧",
    title: "Detail-Oriented",
    desc: "Meticulous attention to code quality, clean UI, and user experience.",
  },
  {
    icon: "📈",
    title: "Growth Mindset",
    desc: "Constantly seeks to improve and stay updated with industry trends.",
  },
];

export default function About() {
  const { isDark } = useTheme();
  const bg = isDark
    ? "bg-dark-900"
    : "bg-gradient-to-br from-blue-50 via-white to-pink-50";
  const cardBg = isDark ? "glass" : "bg-white shadow-lg border border-gray-100";
  const textMuted = isDark ? "text-white/60" : "text-gray-500";
  const textMain = isDark ? "text-white" : "text-gray-900";

  return (
    <PageWrapper>
      <div className={`min-h-screen ${bg} pt-28 pb-20 px-6`}>
        {/* Background Orbs */}
        <div className="fixed top-40 right-10 w-80 h-80 rounded-full bg-primary-500/8 blur-3xl pointer-events-none" />
        <div className="fixed bottom-40 left-10 w-80 h-80 rounded-full bg-accent-500/8 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span
              className={`text-sm font-mono uppercase tracking-widest ${isDark ? "text-primary-400" : "text-primary-500"} mb-3 block`}
            >
              Get To Know Me
            </span>
            <h1
              className={`font-display text-5xl md:text-6xl font-bold ${textMain} mb-4`}
            >
              About <span className="gradient-text">Me</span>
            </h1>
            <div className="w-24 h-1 gradient-bg rounded-full mx-auto" />
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-16">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 flex justify-center lg:justify-start"
            >
              <div className="relative">
                <motion.div
                  animate={{ rotate: [0, 3, -3, 0] }}
                  transition={{ duration: 8, repeat: Infinity }}
                  className="w-64 h-80 rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl shadow-primary-500/20"
                >
                  <img
                    src="/port profile.jpg"
                    alt="K.S.Charumathi"
                    className="w-full h-full object-cover object-top"
                  />
                </motion.div>
                <div className="absolute -bottom-5 -right-5 glass p-4 rounded-2xl shadow-xl">
                  <div className="text-2xl font-bold gradient-text">3rd</div>
                  <div className={`text-xs ${textMuted}`}>Year CSE</div>
                </div>
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-3 flex flex-col gap-6"
            >
              <motion.div variants={itemVariants}>
                <div className={`p-6 rounded-2xl ${cardBg}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl gradient-bg">
                      <FiTarget className="text-white" size={18} />
                    </div>
                    <h3
                      className={`font-display text-xl font-bold ${textMain}`}
                    >
                      Professional Summary
                    </h3>
                  </div>
                  <p className={`leading-relaxed ${textMuted}`}>
                    Computer Science and Engineering student passionate about
                    software development, AI applications, and network
                    technologies. Skilled in Python, web technologies, and
                    problem-solving with experience in developing innovative
                    projects that address real-world challenges.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <div className={`p-6 rounded-2xl ${cardBg}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl gradient-bg">
                      <FiHeart className="text-white" size={18} />
                    </div>
                    <h3
                      className={`font-display text-xl font-bold ${textMain}`}
                    >
                      Career Objective
                    </h3>
                  </div>
                  <p className={`leading-relaxed ${textMuted}`}>
                    Eager to learn, collaborate, and contribute to impactful
                    technology solutions. Seeking opportunities to apply my
                    skills in full-stack development and grow as a software
                    engineer while creating meaningful, user-centric
                    applications.
                  </p>
                </div>
              </motion.div>

              {/* Quick Facts */}
              <motion.div variants={itemVariants}>
                <div className={`p-6 rounded-2xl ${cardBg}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl gradient-bg">
                      <FiStar className="text-white" size={18} />
                    </div>
                    <h3
                      className={`font-display text-xl font-bold ${textMain}`}
                    >
                      Quick Facts
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { label: "Name", value: "K.S.Charumathi" },
                      { label: "Degree", value: "BE – Computer Science" },
                      { label: "College", value: "I.F.E.T College of Engg" },
                      { label: "Email", value: "charumathi10906@gmail.com" },
                      { label: "Phone", value: "7395870377" },
                      { label: "Role", value: "Full Stack Developer" },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex gap-2">
                        <span className={`text-sm ${textMuted} w-20 shrink-0`}>
                          {label}:
                        </span>
                        <span
                          className={`text-sm font-medium ${isDark ? "text-primary-300" : "text-primary-600"} truncate`}
                        >
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-xl gradient-bg">
                <FiBook className="text-white" size={18} />
              </div>
              <h2 className={`font-display text-3xl font-bold ${textMain}`}>
                Education
              </h2>
            </div>

            <div className="relative pl-8">
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent-500 rounded-full" />

              <motion.div
                whileHover={{ x: 6 }}
                className={`relative p-6 rounded-2xl ${cardBg} mb-6`}
              >
                <div className="absolute -left-[2.125rem] top-8 w-4 h-4 rounded-full gradient-bg shadow-lg shadow-primary-500/40" />
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3
                      className={`font-display text-xl font-bold ${textMain}`}
                    >
                      Bachelor of Engineering
                    </h3>
                    <p className="gradient-text font-semibold">
                      Computer Science & Engineering
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-mono glass ${isDark ? "text-primary-300" : "text-primary-600"}`}
                  >
                    Currently 3rd Year
                  </span>
                </div>
                <p className={`${textMuted} font-medium`}>
                  I.F.E.T College of Engineering
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "Full Stack Development",
                    "Data Structures",
                    "AI & ML",
                    "Computer Networks",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-white/10 text-white/70" : "bg-gray-100 text-gray-600"}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className={`font-display text-3xl font-bold ${textMain} text-center mb-10`}
            >
              Personal <span className="gradient-text">Strengths</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {strengths.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`p-6 rounded-2xl ${cardBg} group cursor-default`}
                >
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <h4
                    className={`font-display font-bold text-lg mb-2 ${textMain} group-hover:gradient-text transition-all`}
                  >
                    {s.title}
                  </h4>
                  <p className={`text-sm leading-relaxed ${textMuted}`}>
                    {s.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}
