import React, { useEffect, useState } from 'react';

export default function BackgroundEffects() {
  const [pointer, setPointer] = useState({ x: 50, y: 20, active: false });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!media.matches) return;

    let rafId = null;
    const handleMove = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setPointer({
          x: (e.clientX / window.innerWidth) * 100,
          y: (e.clientY / window.innerHeight) * 100,
          active: true,
        });
      });
    };

    const handleLeave = () => {
      setPointer((prev) => ({ ...prev, active: false }));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_45%,transparent_100%)]" />

      {/* Top electric cyan & royal blue ambient aura */}
      <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.12),rgba(37,99,235,0.08)_45%,transparent_72%)] blur-3xl" />

      {/* Secondary left navy-blue glow */}
      <div className="absolute top-[38%] -left-48 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14),transparent_70%)] blur-3xl" />

      {/* Secondary right cyan-blue glow */}
      <div className="absolute top-[68%] -right-48 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.09),transparent_70%)] blur-3xl" />

      {/* Mouse-follow subtle spotlight (Denis Casian inspired touch) */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(620px circle at ${pointer.x}% ${pointer.y}%, rgba(0, 229, 255, 0.065), rgba(37, 99, 235, 0.03) 35%, transparent 65%)`,
        }}
      />

      {/* Minimal ambient depth rings */}
      <div className="hidden lg:block absolute top-[14%] right-[8%] h-2.5 w-2.5 rounded-full bg-cyan-400/50 blur-[1px] animate-float-y" />
      <div
        className="hidden lg:block absolute top-[56%] left-[6%] h-2 w-2 rounded-full bg-blue-500/60 blur-[1px] animate-float-y"
        style={{ animationDelay: '1.8s' }}
      />
      <div
        className="hidden lg:block absolute top-[82%] right-[14%] h-2 w-2 rounded-full bg-cyan-300/40 blur-[1px] animate-float-y"
        style={{ animationDelay: '3.2s' }}
      />
    </div>
  );
}
