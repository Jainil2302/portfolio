import React from 'react';
import { motion } from 'framer-motion';
import { Compass, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';
import developerAvatar from '../assets/developer-avatar.jpg';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number="01"
          eyebrow="About Me"
          title="Learning fast. Building practical projects."
          subtitle="Honest representation of my current Diploma IT journey, foundational skills, and hands-on learning across web, app, and IoT development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative & Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4 text-sm sm:text-[15.5px] leading-[1.78] text-slate-300/95">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Quick Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {ABOUT_CONTENT.quickStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.06 * idx }}
                  className="glass-panel glass-panel-hover rounded-2xl p-4"
                >
                  <p className="font-display text-xl sm:text-2xl font-bold text-cyan-300">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-200">{stat.label}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-slate-500">{stat.hint}</p>
                </motion.div>
              ))}
            </div>

            {/* Honest Skill Groups */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_CONTENT.skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-3">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-[#050d22]/85 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors"
                      >
                        <span>{skill.name}</span>
                        {skill.level && (
                          <span className="font-mono text-[9.5px] text-cyan-300/80 border-l border-slate-700 pl-1.5">
                            {skill.level}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Profile Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel glass-panel-hover rounded-3xl p-5 sm:p-6 overflow-hidden relative">
              <div className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-cyan-400/12 blur-3xl pointer-events-none" />

              <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#050b1c] aspect-[4/3.6]">
                <img
                  src={developerAvatar}
                  alt={`Developer-themed illustration for ${PROFILE.fullName}`}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b1c] via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-bold text-white leading-tight">
                      {PROFILE.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-cyan-300">
                      {PROFILE.roleTitle}
                    </p>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#030712]/80 border border-cyan-400/35 px-2.5 py-1 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    Open 2027
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{PROFILE.institute} · {PROFILE.university}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Compass className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>Goal: {PROFILE.aspiration}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{PROFILE.location}</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>{PROFILE.availabilityDetail}</span>
                </li>
              </ul>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between font-mono text-[11px] text-slate-500">
                <span>ILLUSTRATION</span>
                <span className="text-cyan-400/85">REPLACEABLE ANYTIME</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
