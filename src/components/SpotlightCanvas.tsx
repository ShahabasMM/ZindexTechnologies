'use client';

import { useEffect, useRef } from 'react';
import { Hero3DSpotlight } from './Hero3DSpotlight';

interface SpotlightCanvasProps {
  intensity?: 'hero' | 'subtle';
  className?: string;
}

export function SpotlightCanvas({ intensity = 'hero', className = '' }: SpotlightCanvasProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let targetX = 50;
    let targetY = 36;
    let currentX = 50;
    let currentY = 36;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = (e.clientX / window.innerWidth) * 100;
      targetY = (e.clientY / window.innerHeight) * 100;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.setProperty('--mx', `${currentX.toFixed(2)}%`);
      el.style.setProperty('--my', `${currentY.toFixed(2)}%`);
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const alpha = intensity === 'hero' ? 0.14 : 0.08;

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        ['--mx' as string]: '50%',
        ['--my' as string]: '36%',
      }}
    >
      {/* Fine architectural grid */}
      <div className="absolute inset-0 z-grid-bg opacity-35" />

      {/* Real 3D WebGL Motion Graphics Spotlight on Home Hero */}
      {intensity === 'hero' && <Hero3DSpotlight />}

      {/* Soft cursor-following Z-palette spotlight illumination */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(640px circle at var(--mx) var(--my), rgba(128, 251, 127, ${alpha}), rgba(0, 249, 174, ${
            alpha * 0.6
          }) 34%, rgba(251, 136, 78, ${alpha * 0.42}) 58%, rgba(0, 0, 0, 0) 78%)`,
        }}
      />
    </div>
  );
}
