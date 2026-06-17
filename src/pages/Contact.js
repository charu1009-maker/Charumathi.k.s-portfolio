import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend, FiMapPin, FiCheck } from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import { useTheme } from '../context/ThemeContext';

const contactCards = [
  {
    icon: <FiMail size={22} />,
    label: 'Email',
    value: 'charumathi10906@gmail.com',
    href: 'mailto:charumathi10906@gmail.com',
  },
  {
    icon: <FiPhone size={22} />,
    label: 'Phone',
    value: '+91 73958 70377',
    href: 'tel:7395870377',
  },
  {
    icon: <FiLinkedin size={22} />,
    label: 'LinkedIn',
    value: 'charumathi-k-s',
    href: 'https://www.linkedin.com/in/charumathi-k-s-874809318',
  },
  {
    icon: <FiGithub size={22} />,
    label: 'GitHub',
    value: 'charu1009-maker',
    href: 'https://github.com/charu1009-maker',
  },
];

export default function Contact() {
  const { isDark } = useTheme();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const bg = isDark ? 'bg-dark-900' : 'bg-gradient-to-br from-blue-50 via-white to-pink-50';
  const textMain = isDark ? 'text-white' : 'text-gray-900';
  const textMuted = isDark ? 'text-white/60' : 'text-gray-500';
  const cardBg = isDark ? 'glass' : 'bg-white shadow-lg border border-gray-100';
  const inputBg = isDark ? 'bg-white/5 border-white/10 text-white placeholder-white/30' : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400';

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <PageWrapper>
      <div className={`min-h-screen ${bg} pt-28 pb-20 px-6`}>
        <div className="fixed top-20 left-10 w-80 h-80 rounded-full bg-primary-500/8 blur-3xl pointer-events-none" />
        <div className="fixed bottom-10 right-10 w-80 h-80 rounded-full bg-accent-500/8 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-14"
          >
            <span className={`text-sm font-mono uppercase tracking-widest ${isDark ? 'text-primary-400' : 'text-primary-500'} mb-3 block`}>
              Let's Connect
            </span>
            <h1 className={`font-display text-5xl md:text-6xl font-bold ${textMain} mb-4`}>
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className={`max-w-xl mx-auto ${textMuted}`}>
              Have an opportunity, project idea, or just want to say hi? I'd love to hear from you.
            </p>
          </motion.div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {contactCards.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`p-6 rounded-2xl text-center group ${cardBg}`}
              >
                <div className="w-12 h-12 rounded-2xl gradient-bg mx-auto flex items-center justify-center mb-4 text-white group-hover:rotate-12 transition-transform">
                  {c.icon}
                </div>
                <h4 className={`font-semibold mb-1 ${textMain}`}>{c.label}</h4>
                <p className={`text-xs truncate ${textMuted}`}>{c.value}</p>
              </motion.a>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`lg:col-span-3 p-8 rounded-3xl ${cardBg}`}
            >
              <h3 className={`font-display text-2xl font-bold mb-6 ${textMain}`}>Send a Message</h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className={`text-sm font-medium mb-2 block ${textMuted}`}>Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className={`w-full px-4 py-3 rounded-xl border outline-none focus:border-primary-400 transition-colors ${inputBg}`}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className={`text-sm font-medium mb-2 block ${textMuted}`}>Your Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3 rounded-xl border outline-none focus:border-primary-400 transition-colors ${inputBg}`}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className={`text-sm font-medium mb-2 block ${textMuted}`}>Message</label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or opportunity..."
                    className={`w-full px-4 py-3 rounded-xl border outline-none focus:border-primary-400 transition-colors resize-none ${inputBg}`}
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl gradient-bg text-white font-semibold shadow-xl shadow-primary-500/30"
                >
                  {submitted ? (
                    <>
                      <FiCheck size={18} /> Message Sent!
                    </>
                  ) : (
                    <>
                      <FiSend size={18} /> Send Message
                    </>
                  )}
                </motion.button>

                {submitted && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-green-400 text-sm text-center"
                  >
                    Thanks for reaching out! I'll get back to you soon.
                  </motion.p>
                )}
              </form>
            </motion.div>

            {/* Map / Location */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 flex flex-col gap-5"
            >
              <div className={`p-6 rounded-3xl ${cardBg}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl gradient-bg">
                    <FiMapPin className="text-white" size={18} />
                  </div>
                  <h4 className={`font-display font-bold text-lg ${textMain}`}>Location</h4>
                </div>
                <p className={`text-sm mb-4 ${textMuted}`}>
                  I.F.E.T College of Engineering, Tamil Nadu, India
                </p>
                <div className="rounded-2xl overflow-hidden h-56 border border-white/10">
                  <iframe
                    title="location-map"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    src="https://www.google.com/maps?q=I.F.E.T+College+of+Engineering+Tamil+Nadu&output=embed"
                  />
                </div>
              </div>

              <div className={`p-6 rounded-3xl ${cardBg} flex-1 flex flex-col justify-center`}>
                <h4 className={`font-display font-bold text-lg mb-3 ${textMain}`}>Availability</h4>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                  <span className={`text-sm ${textMuted}`}>Open to internships & full-time roles</span>
                </div>
                <p className={`text-sm leading-relaxed ${textMuted}`}>
                  I typically respond within 24–48 hours. Feel free to reach out via email or LinkedIn for the fastest response.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
