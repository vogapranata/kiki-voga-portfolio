import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState<'default' | 'project' | 'link'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer / desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const projectCard = target.closest('[data-cursor="project"]');
      const interactive = target.closest('a, button, input, textarea, [role="button"]');

      if (projectCard) {
        setCursorType('project');
      } else if (interactive) {
        setCursorType('link');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', updateMouse);
    window.addEventListener('mouseover', handleMouseOver);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updateMouse);
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      id="custom-cursor-layer"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-300"
    >
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center pointer-events-none"
        animate={{
          x: mousePosition.x - (cursorType === 'project' ? 36 : cursorType === 'link' ? 16 : 8),
          y: mousePosition.y - (cursorType === 'project' ? 36 : cursorType === 'link' ? 16 : 8),
          width: cursorType === 'project' ? 72 : cursorType === 'link' ? 32 : 16,
          height: cursorType === 'project' ? 72 : cursorType === 'link' ? 32 : 16,
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 350,
          mass: 0.5,
        }}
      >
        {cursorType === 'project' ? (
          <div className="w-full h-full rounded-full bg-blue-600/90 text-white backdrop-blur-sm flex items-center justify-center shadow-lg border border-blue-400/40">
            <span className="text-[11px] font-bold tracking-widest uppercase">VIEW</span>
          </div>
        ) : cursorType === 'link' ? (
          <div className="w-full h-full rounded-full bg-neutral-900/20 dark:bg-white/20 border border-neutral-800/40 dark:border-white/40" />
        ) : (
          <div className="w-full h-full rounded-full bg-neutral-900/60 dark:bg-white/80" />
        )}
      </motion.div>
    </div>
  );
};
