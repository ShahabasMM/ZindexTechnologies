'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

export const ZINDEX_LOGO_SRC = '/assets/aistudio/zindexlogo_57afe75e.png';
export const ZINDEX_LOGO_TRANSPARENT_SRC = '/assets/aistudio/zindexlogo_transparent.png';

interface LogoMarkProps {
  size?: number;
  className?: string;
}

export function ZindexLogoMark({ size = 36, className = '' }: LogoMarkProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={ZINDEX_LOGO_TRANSPARENT_SRC}
        width={576}
        height={576}
        alt="Zindex Technologies logo"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain select-none"
        draggable={false}
      />
    </span>
  );
}

interface HeroZLogoRevealProps {
  onRevealComplete?: () => void;
}

export function HeroZLogoReveal({ onRevealComplete }: HeroZLogoRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const upperRef = useRef<HTMLImageElement>(null);
  const lowerRef = useRef<HTMLImageElement>(null);
  const mergedRef = useRef<HTMLImageElement>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isAutostart =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('autostart') === '1';

    if (prefersReduced || isAutostart) {
      setSettled(true);
      onRevealComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          setSettled(true);
          onRevealComplete?.();
        },
      });

      // Stage 1: Tiny central light spark appears in the darkness
      tl.fromTo(
        sparkRef.current,
        { opacity: 0, scale: 0.2 },
        { opacity: 1, scale: 1.4, duration: 0.32, ease: 'power2.out' }
      )
        .to(sparkRef.current, { opacity: 0, scale: 2.6, duration: 0.38, ease: 'power2.in' }, '+=0.05')
        // Stage 2 & 3: Upper and lower Z gradient halves emerge and glide diagonally into alignment
        .fromTo(
          upperRef.current,
          { opacity: 0, x: -18, y: -16, scale: 0.9, filter: 'blur(8px)' },
          { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.72, ease: 'expo.out' },
          '-=0.22'
        )
        .fromTo(
          lowerRef.current,
          { opacity: 0, x: 18, y: 16, scale: 0.9, filter: 'blur(8px)' },
          { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.72, ease: 'expo.out' },
          '<'
        )
        // Stage 4: Subtle gradient glow spreads behind the mark
        .fromTo(
          glowRef.current,
          { opacity: 0, scale: 0.65 },
          { opacity: 1, scale: 1, duration: 0.75, ease: 'power2.out' },
          '-=0.45'
        )
        // Stage 5: Crossfade to unified pristine logo mark and hide split halves
        .fromTo(
          mergedRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25 },
          '-=0.25'
        )
        .to(
          [upperRef.current, lowerRef.current],
          { opacity: 0, duration: 0.2 },
          '<'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onRevealComplete]);

  const radialFeatherMask =
    'radial-gradient(closest-side, #000000 66%, rgba(0, 0, 0, 0.6) 82%, transparent 98%)';

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 mx-auto select-none"
      data-testid="hero-z-logo"
      data-settled={settled ? 'true' : 'false'}
    >
      {/* Subtle atmospheric Z-palette glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute -inset-8 rounded-full pointer-events-none blur-2xl"
        style={{
          opacity: settled ? 1 : 0,
          background:
            'radial-gradient(circle at 35% 35%, rgba(254, 245, 245, 0.14), transparent 45%), radial-gradient(circle at 68% 35%, rgba(128, 251, 127, 0.22), transparent 55%), radial-gradient(circle at 35% 70%, rgba(251, 136, 78, 0.2), transparent 52%), radial-gradient(circle at 68% 70%, rgba(0, 249, 174, 0.22), transparent 55%)',
        }}
      />

      {/* Stage 1 central pinpoint spark */}
      <div
        ref={sparkRef}
        aria-hidden="true"
        className="absolute w-3 h-3 rounded-full pointer-events-none"
        style={{
          opacity: 0,
          background: 'radial-gradient(circle, #FEF5F5 0%, #80FB7F 55%, transparent 100%)',
          boxShadow: '0 0 28px 8px rgba(128, 251, 127, 0.45)',
        }}
      />

      {/* Upper Z gradient section (cleanly clipped right through the black diagonal gap at y=54.3%) */}
      <img
        ref={upperRef}
        src={ZINDEX_LOGO_SRC}
        width={1254}
        height={1254}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="absolute inset-0 w-full h-full object-contain mix-blend-screen scale-[1.28] pointer-events-none"
        style={{
          clipPath: 'inset(0 0 45.7% 0)',
          WebkitMaskImage: radialFeatherMask,
          maskImage: radialFeatherMask,
          opacity: settled ? 0 : undefined,
        }}
      />

      {/* Lower Z gradient section */}
      <img
        ref={lowerRef}
        src={ZINDEX_LOGO_SRC}
        width={1254}
        height={1254}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="absolute inset-0 w-full h-full object-contain mix-blend-screen scale-[1.28] pointer-events-none"
        style={{
          clipPath: 'inset(54.3% 0 0 0)',
          WebkitMaskImage: radialFeatherMask,
          maskImage: radialFeatherMask,
          opacity: settled ? 0 : undefined,
        }}
      />

      {/* Unified final pristine Z logo asset */}
      <img
        ref={mergedRef}
        src={ZINDEX_LOGO_SRC}
        width={1254}
        height={1254}
        alt="Zindex Technologies"
        referrerPolicy="no-referrer"
        draggable={false}
        className="relative w-full h-full object-contain mix-blend-screen scale-[1.28]"
        style={{
          opacity: settled ? 1 : 0,
          WebkitMaskImage: radialFeatherMask,
          maskImage: radialFeatherMask,
        }}
      />
    </div>
  );
}
