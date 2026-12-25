import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, GraduationCap, MapPin, Target } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EDUCATION_ITEMS, PROFILE } from '../data/portfolioData';

export default function Education() {
  const [diploma] = EDUCATION_ITEMS;

  return (
    <section id="education" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number="04"
          eyebrow="Education"
          title="Academic foundation."
          subtitle="Currently pursuing my Diploma in Information Technology in Ahmedabad, Gujarat."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Diploma Card */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-blue-500/12 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="inline-flex items-center gap-2.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/12 border border-cyan-400/35 text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.16)]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="rounded-full bg-cyan-400/10 border border-cyan-400/30 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-200">
                    {diploma.status}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  {diploma.period}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {diploma.degree}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base font-medium text-blue-300">
                {diploma.institution}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-cyan-400" />
                  Affiliated with {diploma.affiliation}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  {diploma.location}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300/90">
                {diploma.description}
              </p>

              <div className="mt-6 rounded-2xl bg-[#050d22]/90 border border-slate-800/90 p-4">
                <div className="flex items-center justify-between gap-2 mb-2.5 text-xs">
                  <span className="font-mono uppercase tracking-wider text-slate-400">
                    Academic Progress
                  </span>
                  <span className="font-mono font-semibold text-cyan-300">
                    Semester 6 / 6
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {[1, 2, 3, 4, 5, 6].map((sem) => (
                    <div
                      key={sem}
                      className={`h-2 rounded-full ${
                        sem < 6
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-500/80'
                          : 'bg-cyan-400 shadow-[0_0_12px_rgba(0,229,255,0.7)]'
                      }`}
                      title={`Semester ${sem}`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400">
                    Areas of Focus
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {diploma.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-slate-700/75 bg-[#050d22]/85 px-2.5 py-1 text-xs text-slate-200 hover:border-cyan-400/45 transition-colors"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* Companion Internship Goal Panel */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-300 mb-5">
                <Target className="w-4 h-4" />
              </div>

              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-2">
                Next Milestone
              </p>
              <h3 className="font-display text-xl font-bold text-slate-50 leading-snug">
                Internship Readiness · 2027
              </h3>
              <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
                Looking forward to joining a development team where I can apply my foundational knowledge, learn real-world engineering workflows, and grow under experienced mentors.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">Target Role</span>
                <span className="font-mono text-cyan-200">AI / Software Intern</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">Work Mode</span>
                <span className="font-mono text-slate-200">Remote / On-site / Hybrid</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400">Location</span>
                <span className="font-mono text-slate-200">{PROFILE.location}</span>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
