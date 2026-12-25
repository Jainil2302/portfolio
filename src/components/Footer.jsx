import React from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import LogoMark from './LogoMark';
import { NAV_LINKS, PROFILE, SITE_META } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#02050d]/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-3.5">
            <LogoMark initials={PROFILE.initials} className="w-10 h-10" />
            <div>
              <p className="font-display text-base font-bold text-slate-100">{PROFILE.fullName}</p>
              <p className="font-mono text-[11px] text-slate-400">
                {PROFILE.roleTitle} · {PROFILE.institute}
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover:text-cyan-300 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#071126] text-slate-400 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#071126] text-slate-400 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 transition-all cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
          <p>{SITE_META.footerNote}</p>
          <p className="shrink-0">© {new Date().getFullYear()} {PROFILE.fullName}</p>
        </div>
      </div>
    </footer>
  );
}
