import React, { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = backgroundRef.current;
    if (!element) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (reducedMotion || !finePointer) return;

    let frame = 0;

    const handlePointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 26;
        const y = (event.clientY / window.innerHeight - 0.5) * 20;
        element.style.setProperty('--bg-parallax-x', `${x}px`);
        element.style.setProperty('--bg-parallax-y', `${y}px`);
      });
    };

    const handlePointerLeave = () => {
      element.style.setProperty('--bg-parallax-x', '0px');
      element.style.setProperty('--bg-parallax-y', '0px');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <div ref={backgroundRef} className="animated-bg" aria-hidden="true">
      <div className="animated-bg__parallax">
        <div className="animated-bg__orb animated-bg__orb--1" />
        <div className="animated-bg__orb animated-bg__orb--2" />
        <div className="animated-bg__orb animated-bg__orb--3" />
        <div className="animated-bg__orb animated-bg__orb--4" />
      </div>
      <div className="animated-bg__grid" />
      <div className="animated-bg__vignette" />
    </div>
  );
}
