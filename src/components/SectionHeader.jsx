import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ number, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-14"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs sm:text-sm font-medium tracking-[0.2em] text-cyan-400">
          {number}.
        </span>
        <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-slate-400">
          {eyebrow}
        </span>
        <span className="h-px flex-1 max-w-[180px] bg-gradient-to-r from-cyan-400/45 via-blue-500/25 to-transparent" />
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-50 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
