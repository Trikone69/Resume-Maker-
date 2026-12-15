import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => {
  const dims =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl bg-black border border-zinc-700/80 shadow-[0_0_20px_rgba(34,211,238,0.22)] group-hover:shadow-[0_0_26px_rgba(168,85,247,0.45)] transition-all duration-300 ${dims} ${className}`}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full p-1"
      >
        <defs>
          <linearGradient id="auracvGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#a3e635" />
          </linearGradient>
          <linearGradient id="auracvSparkle" x1="36" y1="6" x2="58" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        {/* Sleek black-glass document silhouette with neon gradient stroke */}
        <rect
          x="13"
          y="12"
          width="34"
          height="42"
          rx="7"
          fill="#09090b"
          stroke="url(#auracvGrad)"
          strokeWidth="3.2"
        />

        {/* Stylized 'A' monogram + resume lines inside */}
        <path
          d="M23 40L29.5 23L36 40"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.2 35H33.8"
          stroke="url(#auracvGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line
          x1="21"
          y1="46"
          x2="39"
          y2="46"
          stroke="#52525b"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* 4-point Gen-Z Aura Sparkle overlapping top-right */}
        <path
          d="M47 6L49.3 13.7L57 16L49.3 18.3L47 26L44.7 18.3L37 16L44.7 13.7L47 6Z"
          fill="url(#auracvSparkle)"
          stroke="#000000"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
