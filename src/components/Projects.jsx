import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import travellerThumb from '../assets/traveller-thumb.jpg';
import kitchenmateThumb from '../assets/kitchenmate-thumb.jpg';
import animeverseThumb from '../assets/animeverse-thumb.jpg';
import nexbandThumb from '../assets/nexband-thumb.jpg';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';

const IMAGE_MAP = {
  traveller: travellerThumb,
  kitchenmate: kitchenmateThumb,
  animeverse: animeverseThumb,
  nexband: nexbandThumb,
};

export default function Projects({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.status === activeFilter);

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="[&>div]:mb-0">
            <SectionHeader
              number="02"
              eyebrow="Featured Projects"
              title="Projects & ongoing builds."
              subtitle="Four individual projects spanning web development and IoT hardware—clearly distinguishing completed builds from work in progress."
            />
          </div>

          {/* Filter by Status */}
          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#071126]/80 border border-slate-800/80 p-1.5 self-start md:self-auto"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-xl transition-colors cursor-pointer ${
                    isSelected ? 'text-cyan-200' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/20 to-blue-500/22 border border-cyan-400/40"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scalable 2-Column Individual Card Grid */}
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {filteredProjects.map((project) => {
              const thumbSrc = project.imageKey ? IMAGE_MAP[project.imageKey] : null;
              const isCompleted = project.status === 'Completed';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col"
                >
                  {/* Thumbnail Header */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open details for ${project.title}`}
                    className="relative aspect-[16/9.4] w-full overflow-hidden bg-[#04091a] text-left cursor-pointer"
                  >
                    {thumbSrc ? (
                      <img
                        src={thumbSrc}
                        alt={`${project.title} — ${project.subtitle}`}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-[#071126] via-[#0c1f44] to-[#04091a]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060f24] via-transparent to-transparent opacity-90" />

                    {/* Top Status & Category Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#030712]/82 border border-slate-700/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-200 backdrop-blur-md">
                        <Sparkles className="w-3 h-3 text-cyan-400" />
                        {project.category}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md border ${
                          isCompleted
                            ? 'bg-cyan-400/15 border-cyan-400/45 text-cyan-200'
                            : 'bg-blue-500/20 border-blue-400/50 text-blue-200'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isCompleted ? 'bg-cyan-300' : 'bg-blue-300 animate-pulse'
                          }`}
                        />
                        {project.status}
                      </span>
                    </div>

                    {/* Hover inspect hint */}
                    <span className="absolute bottom-3.5 right-4 inline-flex items-center gap-1.5 rounded-xl bg-[#030712]/85 border border-cyan-400/40 px-3 py-1.5 text-[11px] font-semibold text-cyan-200 backdrop-blur-md opacity-95 sm:opacity-0 sm:translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[11px] tracking-[0.18em] text-cyan-400">
                          PROJECT_{project.number}
                        </span>
                        <span className="font-mono text-[10.5px] text-slate-500">
                          {project.facts[1]?.label}: {project.facts[1]?.value}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-slate-50 group-hover:text-cyan-200 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-blue-300/90">
                        {project.subtitle}
                      </p>
                      <p className="mt-3.5 text-sm leading-relaxed text-slate-300/90">
                        {project.description}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-lg px-2.5 py-1 font-mono text-[10.5px] border ${
                              tag.startsWith('[')
                                ? 'bg-blue-500/10 border-blue-400/30 text-blue-200'
                                : 'bg-cyan-400/[0.07] border-cyan-400/20 text-cyan-100/90'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-[0_0_18px_rgba(0,229,255,0.2)] hover:shadow-[0_0_26px_rgba(0,229,255,0.36)] transition-all cursor-pointer"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>View Details</span>
                      </button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#050d22]/80 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#050d22]/50 px-3 py-2 font-mono text-[10.5px] text-slate-500">
                          <Github className="w-3.5 h-3.5" />
                          <span>{project.githubNote || 'No Repo'}</span>
                        </span>
                      )}

                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#050d22]/80 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/25 bg-blue-500/10 px-3 py-2 font-mono text-[10.5px] text-blue-300">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{project.demoNote || 'Coming Soon'}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </AnimatePresence>

        <p className="mt-8 text-center font-mono text-[11px] text-slate-500">
          Project visuals are stylized dark-mode concepts and can be swapped with real screenshots anytime in src/assets/.
        </p>
      </div>
    </section>
  );
}
