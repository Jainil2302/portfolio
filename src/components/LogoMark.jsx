import React from 'react';

export default function LogoMark({ initials = 'AM', className = 'w-9 h-9' }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl bg-[#071126] border border-cyan-400/30 shadow-[0_0_20px_rgba(0,229,255,0.12)] group-hover:border-cyan-400/70 group-hover:shadow-[0_0_26px_rgba(0,229,255,0.28)] transition-all duration-300 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="w-full h-full p-1.5" fill="none">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <path
          d="M20 2.5L35 11.2V28.8L20 37.5L5 28.8V11.2L20 2.5Z"
          stroke="url(#logoGrad)"
          strokeWidth="1.6"
          strokeOpacity="0.65"
        />
        <text
          x="50%"
          y="54%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="13.5"
          fontWeight="700"
          fontFamily="'Space Grotesk', sans-serif"
          letterSpacing="-0.03em"
        >
          {initials}
        </text>
      </svg>
    </div>
  );
}
