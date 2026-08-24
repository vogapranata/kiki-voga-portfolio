import React, { useEffect, useRef } from 'react';
import './AnimatedBackground.css';

const AnimatedBackground: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

    if (reduceMotion || coarsePointer) {
      el.style.setProperty('--mx', '0');
      el.style.setProperty('--my', '0');
      return;
    }

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth;
      const y = event.clientY / window.innerHeight;
      targetX = (x - 0.5) * 2;
      targetY = (y - 0.5) * 2;
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;

      el.style.setProperty('--mx', currentX.toFixed(4));
      el.style.setProperty('--my', currentY.toFixed(4));

      frame = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onPointerLeave);
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('mouseleave', onPointerLeave);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="kv-motion-bg" aria-hidden="true">
      <div className="kv-motion-bg__wash" />
      <div className="kv-motion-bg__grid kv-motion-bg__depth-1" />
      <div className="kv-motion-bg__line kv-motion-bg__line--a kv-motion-bg__depth-2" />
      <div className="kv-motion-bg__line kv-motion-bg__line--b kv-motion-bg__depth-3" />
      <div className="kv-motion-bg__arc kv-motion-bg__arc--1 kv-motion-bg__depth-2" />
      <div className="kv-motion-bg__arc kv-motion-bg__arc--2 kv-motion-bg__depth-3" />
      <div className="kv-motion-bg__orb kv-motion-bg__orb--1 kv-motion-bg__depth-3" />
      <div className="kv-motion-bg__orb kv-motion-bg__orb--2 kv-motion-bg__depth-2" />
      <div className="kv-motion-bg__orb kv-motion-bg__orb--3 kv-motion-bg__depth-1" />
      <div className="kv-motion-bg__dot kv-motion-bg__dot--1 kv-motion-bg__depth-4" />
      <div className="kv-motion-bg__dot kv-motion-bg__dot--2 kv-motion-bg__depth-3" />
      <div className="kv-motion-bg__dot kv-motion-bg__dot--3 kv-motion-bg__depth-2" />
      <div className="kv-motion-bg__noise" />
    </div>
  );
};

export default AnimatedBackground;
