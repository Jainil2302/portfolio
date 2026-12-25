import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  Github,
  Info,
  Layers,
  X,
} from 'lucide-react';
import travellerThumb from '../assets/traveller-thumb.jpg';
import kitchenmateThumb from '../assets/kitchenmate-thumb.jpg';
import animeverseThumb from '../assets/animeverse-thumb.jpg';
import nexbandThumb from '../assets/nexband-thumb.jpg';

const IMAGE_MAP = {
  traveller: travellerThumb,
  kitchenmate: kitchenmateThumb,
  animeverse: animeverseThumb,
  nexband: nexbandThumb,
};

const TABS = [
  { id: 'overview', label: 'Overview', Icon: Info },
  { id: 'architecture', label: 'System Flow', Icon: Cpu },
  { id: 'stack', label: 'Tech Stack', Icon: Layers },
];

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const isCompleted = project?.status === 'Completed';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#02050f]/82 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#071024] border border-cyan-400/25 shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
          >
            {project.imageKey && IMAGE_MAP[project.imageKey] ? (
              <div className="relative h-48 sm:h-64 overflow-hidden bg-[#04091a]">
                <img
                  src={IMAGE_MAP[project.imageKey]}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071024] via-[#071024]/35 to-transparent" />
              </div>
            ) : (
              <div className="relative h-24 bg-gradient-to-r from-[#071126] via-[#0b1f44] to-[#071126] border-b border-slate-800" />
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#030712]/80 border border-slate-700/70 text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200 backdrop-blur-md transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8 -mt-6 relative">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="rounded-full bg-slate-900/90 border border-slate-700 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-200">
                  {project.category}
                </span>
                <span
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider border ${
                    isCompleted
                      ? 'bg-cyan-400/15 border-cyan-400/45 text-cyan-200'
                      : 'bg-blue-500/20 border-blue-400/45 text-blue-200'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-white"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-300/90">{project.subtitle}</p>

              {/* Tabs */}
              <div className="mt-6 flex flex-wrap gap-1.5 border-b border-slate-800 pb-3">
                {TABS.map(({ id, label, Icon }) => {
                  const isActive = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveTab(id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-cyan-400/15 border border-cyan-400/40 text-cyan-200'
                          : 'text-slate-400 border border-transparent hover:text-slate-100 hover:bg-slate-800/50'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="mt-5 min-h-[160px]">
                {activeTab === 'overview' && (
                  <div className="space-y-5">
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-3">
                        {project.highlightsHeader || 'Key Features'}
                      </h4>
                      <ul className="space-y-2.5">
                        {project.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                            {isCompleted ? (
                              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            ) : (
                              <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                            )}
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'architecture' && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-400 mb-2">
                      {isCompleted
                        ? 'High-level overview of project modules:'
                        : 'Planned system architecture (project currently in progress):'}
                    </p>
                    {project.architecture.map((layer, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#050d22] border border-slate-800/90 px-4 py-3 flex items-start gap-3"
                      >
                        <span className="font-mono text-xs text-cyan-400 mt-0.5">
                          0{idx + 1}
                        </span>
                        <p className="text-sm text-slate-200 leading-relaxed">{layer}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'stack' && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {project.facts.map((f) => (
                        <div
                          key={f.label}
                          className="rounded-xl bg-[#050d22] border border-cyan-400/20 p-3.5"
                        >
                          <p className="font-display text-sm sm:text-base font-bold text-cyan-300">
                            {f.value}
                          </p>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 mt-0.5">
                            {f.label}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400 mb-3">
                        {isCompleted ? 'Technologies' : 'Planned Technology & Hardware'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className={`rounded-lg px-3 py-1.5 font-mono text-xs border ${
                              t.startsWith('[')
                                ? 'bg-blue-500/12 border-blue-400/35 text-blue-200'
                                : 'bg-cyan-400/10 border-cyan-400/25 text-cyan-100'
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    {project.techNote && (
                      <div className="flex items-start gap-2.5 rounded-xl bg-blue-500/10 border border-blue-400/30 p-3.5 text-xs text-blue-200 leading-relaxed">
                        <AlertCircle className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                        <span>{project.techNote}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="mt-8 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-slate-500">
                  {project.imageCaption || ''}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#050d22] px-4 py-2.5 text-xs font-semibold text-slate-100 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repo</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#050d22]/60 px-3.5 py-2.5 font-mono text-[11px] text-slate-500">
                      <Github className="w-3.5 h-3.5" />
                      <span>{project.githubNote || 'Not available'}</span>
                    </span>
                  )}

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_0_20px_rgba(0,229,255,0.22)] hover:shadow-[0_0_28px_rgba(0,229,255,0.4)] transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-blue-400/30 bg-blue-500/12 px-3.5 py-2.5 font-mono text-[11px] text-blue-200">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{project.demoNote || 'Coming Soon'}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
