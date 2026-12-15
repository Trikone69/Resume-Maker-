import React from 'react';

interface StickerProps {
  className?: string;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  title?: string;
}

const StickerWrap: React.FC<
  StickerProps & { children: React.ReactNode; baseClass: string }
> = ({ href, onClick, title, className = '', baseClass, children }) => {
  const combined = `${baseClass} ${className} cursor-pointer hover:[animation-play-state:paused] active:scale-95`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        title={title}
        className={combined}
      >
        {children}
      </a>
    );
  }

  return (
    <div onClick={onClick} title={title} className={combined}>
      {children}
    </div>
  );
};

/**
 * Animated die-cut vinyl style Gen-Z stickers for AuraCV
 */
export const StickerAtsPass: React.FC<StickerProps> = (props) => (
  <StickerWrap
    {...props}
    baseClass="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-lime-400 text-black font-black text-[11px] tracking-tight uppercase border-2 border-white shadow-[0_8px_24px_rgba(163,230,53,0.38)] select-none transition-transform duration-300 hover:scale-110 hover:rotate-0 animate-sticker-wiggle"
  >
    <svg viewBox="0 0 20 20" className="w-4 h-4 fill-black shrink-0">
      <path d="M10 1.5l2.3 4.8 5.2.7-3.8 3.6.9 5.2L10 13.3l-4.6 2.5.9-5.2L2.5 7l5.2-.7L10 1.5z" />
    </svg>
    <span>100% ATS PASS</span>
  </StickerWrap>
);

export const StickerMainCharacter: React.FC<StickerProps> = (props) => (
  <StickerWrap
    {...props}
    baseClass="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-400 text-white font-black text-[11px] tracking-wide uppercase border-2 border-white/95 shadow-[0_10px_28px_rgba(168,85,247,0.48)] select-none transition-transform duration-300 hover:scale-110 hover:rotate-0 animate-sticker-wiggle"
  >
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white shrink-0">
      <path d="M12 2L14.2 9.2L21.5 11.5L14.2 13.8L12 21L9.8 13.8L2.5 11.5L9.8 9.2L12 2Z" />
    </svg>
    <span>MAIN CHARACTER CV</span>
  </StickerWrap>
);

export const StickerNoCapPdf: React.FC<StickerProps> = (props) => (
  <StickerWrap
    {...props}
    baseClass="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-950 text-cyan-300 font-extrabold text-[11px] tracking-tight border-2 border-cyan-400 shadow-[0_8px_24px_rgba(34,211,238,0.34)] select-none transition-transform duration-300 hover:scale-110 hover:rotate-0 animate-sticker-wiggle"
  >
    <span className="inline-block w-2 h-2 rounded-full bg-lime-400 animate-ping" />
    <span>NO CAP • 0 BORDERS</span>
  </StickerWrap>
);

export const StickerHiredBolt: React.FC<StickerProps> = (props) => (
  <StickerWrap
    {...props}
    baseClass="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-300 text-black font-black text-[11px] tracking-tight uppercase border-2 border-white shadow-[0_8px_24px_rgba(252,211,77,0.38)] select-none transition-transform duration-300 hover:scale-110 hover:rotate-0 animate-sticker-wiggle"
  >
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-black shrink-0">
      <path d="M13 2L3 14h8l-1 8 11-12h-8l0-8z" />
    </svg>
    <span>GET HIRED FAST</span>
  </StickerWrap>
);

export const StickerY2KChromeStar: React.FC<StickerProps> = ({
  className = '',
  href,
  onClick,
  title
}) => {
  const svg = (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      <defs>
        <linearGradient id="chromeSticker" x1="10" y1="10" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#22d3ee" />
          <stop offset="70%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#a3e635" />
        </linearGradient>
      </defs>
      <path
        d="M40 4L48 29L74 37L48 45L40 74L32 45L6 37L32 29L40 4Z"
        fill="url(#chromeSticker)"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="39" r="5" fill="#000000" />
    </svg>
  );

  const starClasses = `inline-block select-none transition-transform duration-300 hover:scale-125 animate-star-twinkle cursor-pointer ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} title={title} className={starClasses}>
        {svg}
      </a>
    );
  }

  return (
    <div onClick={onClick} title={title} className={starClasses}>
      {svg}
    </div>
  );
};

export const StickerAuraStamp: React.FC<StickerProps & { label?: string }> = ({
  label = '+999 AURA',
  ...props
}) => (
  <StickerWrap
    {...props}
    baseClass="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white text-black font-black text-[10.5px] tracking-wider uppercase border-2 border-black ring-2 ring-fuchsia-400 shadow-[4px_4px_0px_#a855f7] select-none transition-transform duration-300 hover:scale-110 hover:rotate-0 animate-sticker-wiggle"
  >
    <span className="text-fuchsia-600">✦</span>
    <span>{label}</span>
  </StickerWrap>
);
