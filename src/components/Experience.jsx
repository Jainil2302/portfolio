import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number="03"
          eyebrow="Experience & Training"
          title="Training & practical project work."
          subtitle="Structured AI fundamentals training alongside academic team and personal web development projects."
        />

        <div className="relative max-w-4xl">
          {/* Glowing vertical spine */}
          <div
            className="hidden sm:block absolute left-[22px] top-3 bottom-3 w-px bg-gradient-to-b from-cyan-400/70 via-blue-500/45 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-7 sm:space-y-8">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
                className="relative sm:pl-14"
              >
                {/* Timeline node dot */}
                <div
                  className="hidden sm:flex absolute left-0 top-6 h-[45px] w-[45px] items-center justify-center rounded-2xl bg-[#061026] border border-cyan-400/35 text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.16)]"
                  aria-hidden="true"
                >
                  <Briefcase className="w-4 h-4" />
                </div>

                {/* Card */}
                <article className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <span className="inline-block rounded-md bg-cyan-400/10 border border-cyan-400/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300 mb-2.5">
                        {item.type}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-50 leading-snug">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-blue-300">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-row sm:flex-col items-start sm:items-end gap-3 sm:gap-1.5 shrink-0 font-mono text-[11px] text-slate-400 mt-1 sm:mt-0">
                      <span className="inline-flex items-center gap-1.5 text-cyan-200/90">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-blue-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300/90 leading-relaxed mb-4">
                    {item.summary}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {item.achievements.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300/90">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0 shadow-[0_0_8px_rgba(0,229,255,0.75)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-700/70 bg-[#050d22]/85 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
