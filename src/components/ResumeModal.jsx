import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, X } from 'lucide-react';
import {
  ABOUT_CONTENT,
  EDUCATION_ITEMS,
  EXPERIENCE_TIMELINE,
  PROFILE,
  PROJECTS,
  SITE_META,
} from '../data/portfolioData';

export default function ResumeModal({ open, onClose, onNotify }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#02050f]/82 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-3xl bg-[#071024] border border-cyan-400/28 shadow-[0_30px_90px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-800 bg-[#050c1d]">
              <div>
                <h3 id="resume-modal-title" className="font-display text-lg font-bold text-white">
                  ATS-Friendly Resume
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                  1-Page PDF &amp; Editable DOCX · Phone Left Blank
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-6 sm:p-7 space-y-5 text-sm text-slate-300">
              <div className="border-b border-slate-800 pb-4">
                <h4 className="font-display text-2xl font-bold text-white">{PROFILE.fullName}</h4>
                <p className="text-cyan-300 font-medium mt-0.5">
                  Diploma IT Student | {PROFILE.aspiration}
                </p>
                <p className="text-xs text-slate-400 mt-1.5 font-mono">
                  {PROFILE.email} · Phone: (blank — add manually) · {PROFILE.location}
                </p>
              </div>

              <div>
                <h5 className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-400 mb-2">
                  Technical Skills
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {ABOUT_CONTENT.skillGroups.slice(0, 3).flatMap((g) => g.items).map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-md bg-cyan-400/10 border border-cyan-400/20 px-2 py-0.5 font-mono text-[10.5px] text-cyan-100"
                    >
                      {skill.name}{skill.level ? ` (${skill.level})` : ''}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-400 mb-2">
                  Projects
                </h5>
                <div className="space-y-2">
                  {PROJECTS.map((p) => (
                    <div key={p.id} className="rounded-xl bg-[#050d22] border border-slate-800 p-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-white text-sm">
                          {p.title} <span className="font-normal text-slate-400">— {p.subtitle}</span>
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
                          {p.tech.join(' · ')}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[9.5px] text-cyan-200 uppercase">
                        {p.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-400 mb-2">
                  Training &amp; Education
                </h5>
                <div className="rounded-xl bg-[#050d22] border border-slate-800 p-3.5 space-y-2 text-xs">
                  <p className="text-slate-200">
                    <span className="font-semibold text-white">{EXPERIENCE_TIMELINE[0].organization}</span> — AI Fundamentals ({EXPERIENCE_TIMELINE[0].period})
                  </p>
                  <p className="text-slate-200">
                    <span className="font-semibold text-white">{EDUCATION_ITEMS[0].degree}</span> — {EDUCATION_ITEMS[0].institution} ({EDUCATION_ITEMS[0].affiliation}, {EDUCATION_ITEMS[0].period})
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Controls */}
            <div className="px-6 py-4 border-t border-slate-800 bg-[#050c1d] flex flex-wrap items-center justify-end gap-3">
              <a
                href={SITE_META.resumeDocxPath}
                download={SITE_META.resumeDocxFileName}
                onClick={() => onNotify?.('Downloading editable DOCX resume.')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#081229] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Download DOCX</span>
              </a>
              <a
                href={SITE_META.resumePdfPath}
                download={SITE_META.resumePdfFileName}
                onClick={() => onNotify?.('Downloading Prajapati_Jainil_Resume.pdf')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_0_20px_rgba(0,229,255,0.22)] hover:shadow-[0_0_28px_rgba(0,229,255,0.4)] transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
