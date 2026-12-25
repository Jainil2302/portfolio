import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import developerAvatar from '../assets/developer-avatar.jpg';
import { PROFILE, SITE_META } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ onNotify }) {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 px-5 sm:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-left"
          >
            {/* Availability Badge (Electric Cyan) */}
            <motion.div variants={itemVariants} className="mb-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-1.5 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 animate-pulse-cyan" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
                </span>
                <span className="font-mono text-[11px] sm:text-xs font-medium tracking-wide text-cyan-200">
                  {PROFILE.availabilityBadge}
                </span>
              </div>

              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-700/70 bg-[#081229]/70 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                <Terminal className="w-3 h-3 text-blue-400" />
                {PROFILE.location}
              </span>
            </motion.div>

            {/* Name & Role */}
            <motion.p
              variants={itemVariants}
              className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-cyan-400 mb-3"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl sm:text-6xl xl:text-[4.25rem] font-bold tracking-tight leading-[1.06] text-slate-50"
            >
              <span className="block">{PROFILE.fullName}.</span>
              <span className="mt-2 block text-gradient-cyan text-2xl sm:text-4xl xl:text-[2.55rem] font-semibold tracking-tight leading-[1.18]">
                {PROFILE.aspiration}
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="mt-4 font-display text-sm sm:text-base text-blue-200/90 italic"
            >
              &ldquo;{PROFILE.headline}&rdquo;
            </motion.p>

            {/* Short Introduction */}
            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-xl text-sm sm:text-base text-slate-300/90 leading-relaxed"
            >
              {PROFILE.shortBio}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(0,229,255,0.28)] hover:shadow-[0_0_38px_rgba(0,229,255,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href={SITE_META.resumePdfPath}
                download={SITE_META.resumePdfFileName}
                onClick={() => onNotify?.('Downloading Prajapati_Jainil_Resume.pdf')}
                className="group inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-[#081229]/75 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md hover:border-cyan-400/55 hover:bg-cyan-400/10 hover:text-cyan-200 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="w-4 h-4 text-cyan-400 group-hover:text-cyan-200 transition-colors" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Links & Status */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-5 pt-6 border-t border-slate-800/80"
            >
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-800 bg-[#071126]/80 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/45 hover:shadow-[0_0_18px_rgba(0,229,255,0.2)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-800 bg-[#071126]/80 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/45 hover:shadow-[0_0_18px_rgba(0,229,255,0.2)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                {PROFILE.emailIsPlaceholder ? (
                  <button
                    type="button"
                    onClick={scrollToContact}
                    aria-label="Go to Contact section"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-800 bg-[#071126]/80 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/45 hover:shadow-[0_0_18px_rgba(0,229,255,0.2)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                  </button>
                ) : (
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Send email"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-800 bg-[#071126]/80 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/45 hover:shadow-[0_0_18px_rgba(0,229,255,0.2)] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
              </div>

              <span className="hidden sm:block h-5 w-px bg-slate-800" />

              <div className="font-mono text-[11px] tracking-[0.14em] text-slate-400 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                <span>{PROFILE.statusCode}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Futuristic Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-square flex items-center justify-center">
              <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.2),rgba(37,99,235,0.16)_52%,transparent_75%)] blur-2xl" />
              <div className="absolute inset-0 rounded-full border border-dashed border-cyan-400/25 animate-slow-spin" />
              <div className="absolute inset-4 rounded-full border border-blue-500/25 animate-slow-reverse-spin">
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#00e5ff]" />
                <span className="absolute bottom-4 right-6 h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_#3b82f6]" />
              </div>

              <div className="relative z-10 h-[76%] w-[76%] rounded-full p-1 bg-gradient-to-br from-cyan-400/65 via-blue-500/40 to-transparent shadow-[0_0_55px_rgba(0,229,255,0.22)]">
                <div className="h-full w-full overflow-hidden rounded-full bg-[#050b1c] border border-slate-900">
                  <img
                    src={developerAvatar}
                    alt="Developer-themed futuristic illustration"
                    className="h-full w-full object-cover scale-105"
                  />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55, duration: 0.55 }}
                className="animate-float-y absolute top-4 -left-2 sm:-left-6 z-20 glass-panel rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/15 border border-cyan-400/30 text-cyan-300">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Interest</p>
                  <p className="text-xs font-semibold text-slate-100">AI &amp; Software</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.55 }}
                className="animate-float-y absolute bottom-6 -right-1 sm:-right-5 z-20 glass-panel rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl"
                style={{ animationDelay: '2s' }}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/18 border border-blue-400/35 text-blue-300">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Institute</p>
                  <p className="text-xs font-semibold text-slate-100">RC Tech · GTU</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="hidden md:flex flex-col items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 text-slate-500 hover:text-cyan-400 transition-colors"
      >
        <span className="font-mono text-[10px] tracking-[0.26em] uppercase">Scroll</span>
        <span className="h-7 w-px bg-gradient-to-b from-cyan-400/70 to-transparent" />
      </motion.a>
    </section>
  );
}
