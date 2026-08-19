import React from 'react';

interface MarqueeProps {
  items?: string[];
  className?: string;
  speed?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  items = [
    'BRAND IDENTITY',
    'DIGITAL MARKETING',
    'WEB DESIGN',
    'UI/UX STRATEGY',
    'CREATIVE DEVELOPMENT',
    'CONTENT CREATION',
    'CAMPAIGN DIRECTION',
    'EDITORIAL DESIGN',
  ],
  className = '',
}) => {
  return (
    <div
      id="marquee-ticker"
      className={`relative w-full overflow-hidden border-y border-neutral-200 dark:border-neutral-800/80 bg-neutral-100/50 dark:bg-neutral-900/40 py-4 select-none ${className}`}
    >
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {[...items, ...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="font-accent text-xs md:text-sm font-semibold tracking-wider text-neutral-600 dark:text-neutral-400 uppercase">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600/70" />
          </div>
        ))}
      </div>
    </div>
  );
};
