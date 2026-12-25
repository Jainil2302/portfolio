import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import LogoMark from './LogoMark';
import { NAV_LINKS, PROFILE, SITE_META } from '../data/portfolioData';

export default function Navbar({ activeSection, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#030712]/80 backdrop-blur-xl border-b border-cyan-400/12 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <motion.div
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300"
        />

        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileOpen(false);
            }}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl"
            aria-label={`${PROFILE.fullName} — Home`}
          >
            <LogoMark initials={PROFILE.initials} className="w-9 h-9" />
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-sm font-semibold tracking-tight text-slate-100 group-hover:text-cyan-300 transition-colors">
                {PROFILE.fullName}
              </span>
              <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                {PROFILE.institute}
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-[#071126]/70 border border-slate-700/45 px-2 py-1.5 backdrop-blur-md"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium tracking-wide rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive ? 'text-cyan-200' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/18 to-blue-500/20 border border-cyan-400/35 shadow-[0_0_16px_rgba(0,229,255,0.18)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className={`font-mono text-[10px] ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}>
                      {item.number}
                    </span>
                    <span>{item.label}</span>
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold tracking-wide text-cyan-200 hover:bg-cyan-400/18 hover:border-cyan-300 hover:text-white hover:shadow-[0_0_24px_rgba(0,229,255,0.22)] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#071126]/85 border border-slate-700/60 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-[#020611]/75 backdrop-blur-md"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-[82%] max-w-xs bg-[#060d21] border-l border-cyan-400/20 px-6 pt-24 pb-8 flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-400/80 mb-5">
                  Navigation
                </p>
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx }}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-all ${
                        isActive
                          ? 'bg-cyan-400/12 border border-cyan-400/35 text-cyan-200'
                          : 'text-slate-300 border border-transparent hover:bg-slate-800/50 hover:text-white'
                      }`}
                    >
                      <span className="font-mono text-xs text-cyan-400">{item.number}.</span>
                      <span>{item.label}</span>
                    </motion.a>
                  );
                })}
              </div>

              <div className="space-y-3">
                <a
                  href={SITE_META.resumePdfPath}
                  download={SITE_META.resumePdfFileName}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(0,229,255,0.25)]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume (PDF)</span>
                </a>
                <p className="text-center font-mono text-[10px] tracking-widest text-slate-500 uppercase">
                  {PROFILE.institute} · GTU
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
