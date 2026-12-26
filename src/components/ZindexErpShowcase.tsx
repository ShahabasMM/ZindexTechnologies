'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { VolumeX, Lock } from 'lucide-react';

const ZINDEX_ERP_VIDEO_SRC = '/assets/aistudio/Zindex_ERP_Product_Film_Synced_dd317954.mp4';

export function ZindexErpShowcase({ compact = false }: { compact?: boolean }) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (!('IntersectionObserver' in window)) {
      setVideoReady(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVideoReady(true);
        observer.disconnect();
      }
    }, { rootMargin: '400px' });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Interactive 3D tilt spring values for the silver Studio Display
  const rawTiltX = useMotionValue(1.5);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 120, damping: 20, mass: 0.6 });
  const tiltY = useSpring(rawTiltY, { stiffness: 120, damping: 20, mass: 0.6 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoReady) return;
    video.defaultMuted = true;
    video.muted = true;
    video.volume = 0;
    video.loop = true;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [videoReady]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(nx * 7.5);
    rawTiltX.set(1.5 - ny * 4.5);
  };

  const handleMouseLeave = () => {
    rawTiltX.set(1.5);
    rawTiltY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative mx-auto ${compact ? 'max-w-6xl' : 'max-w-7xl'}`}
      data-testid="zindex-erp-showcase"
    >
      {/* Atmospheric Z-palette studio glow behind the MacBook */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-8 -top-6 bottom-8 rounded-full blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(circle at 26% 30%, rgba(128, 251, 127, 0.22), transparent 52%), radial-gradient(circle at 75% 58%, rgba(0, 249, 174, 0.18), transparent 52%), radial-gradient(circle at 22% 78%, rgba(251, 136, 78, 0.16), transparent 45%)',
        }}
      />

      {/* 3D Perspective Silver Studio Display Assembly (Screen Only — No Keyboard) */}
      <div style={{ perspective: '2000px' }} className="relative">
        <motion.div
          initial={shouldReduceMotion ? false : { rotateX: 12, rotateY: -4, scale: 0.95, opacity: 0.2 }}
          whileInView={{ rotateX: 0, rotateY: 0, scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center"
        >
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : {
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative w-full flex flex-col items-center"
          >
            {/* Brushed Silver Anodized Aluminum Outer Frame */}
            <div
              data-testid="silver-display-chassis"
              className="relative w-full sm:w-[97%] rounded-[30px] sm:rounded-[40px] p-[5px] sm:p-[7px] shadow-[0_38px_90px_-18px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.45),inset_0_1px_1px_rgba(255,255,255,0.92),inset_0_-2px_4px_rgba(0,0,0,0.45)]"
              style={{
                background:
                  'linear-gradient(135deg, #f3f5f8 0%, #c6ccd6 22%, #8e96a4 48%, #e5e9ef 74%, #a8b0bc 100%)',
              }}
            >
              {/* Crisp Black Glass Bezel Inside Silver Unibody Frame */}
              <div className="relative rounded-[24px] sm:rounded-[32px] bg-[#070709] p-[9px] sm:p-[13px] pt-[18px] sm:pt-[22px] ring-1 ring-black/70 shadow-[inset_0_1px_2px_rgba(255,255,255,0.08),inset_0_-2px_6px_rgba(0,0,0,0.9)]">
                {/* Minimal Centered Studio Camera Lens */}
                <div
                  aria-hidden="true"
                  className="absolute top-[6px] sm:top-[8px] left-1/2 -translate-x-1/2 flex items-center gap-1.5"
                >
                  <span className="w-2 h-2 rounded-full bg-[#12161f] ring-1 ring-white/15 flex items-center justify-center">
                    <span className="w-0.5 h-0.5 rounded-full bg-[#4f8ff7]/75" />
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[#28C840]/85" />
                </div>

                {/* Inner Retina Display Viewport */}
                <div className="relative rounded-[15px] sm:rounded-[20px] bg-black overflow-hidden border border-white/[0.08] flex flex-col">
                  {/* Clean macOS Desktop Window Bar */}
                  <div className="relative h-7 sm:h-8 px-3 sm:px-4 bg-[#0e0e13] border-b border-white/[0.08] flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#F5F5F5]/65 select-none z-10">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-[#F5F5F5]/80">
                      <Lock className="w-2.5 h-2.5 text-[#80FB7F]" />
                      <span>zindex-erp.app</span>
                    </div>

                    <div className="inline-flex items-center gap-1 text-[#F5F5F5]/45">
                      <VolumeX className="w-3 h-3 text-[#00F9AE]" />
                      <span className="hidden sm:inline text-[10px]">Muted</span>
                    </div>
                  </div>

                  {/* Active Looping Video Viewport Inside 3D Silver Mac Display */}
                  <div className="relative w-full aspect-video bg-black overflow-hidden">
                    <video
                      ref={videoRef}
                      src={videoReady ? ZINDEX_ERP_VIDEO_SRC : undefined}
                      muted
                      autoPlay
                      loop
                      playsInline
                      preload="metadata"
                      aria-label="Zindex ERP product film playing continuously without sound inside 3D silver Mac display"
                      data-testid="zindex-erp-video"
                      onLoadedMetadata={(e) => {
                        const vid = e.currentTarget;
                        vid.muted = true;
                        vid.volume = 0;
                        vid.loop = true;
                      }}
                      onVolumeChange={(e) => {
                        const vid = e.currentTarget;
                        if (!vid.muted || vid.volume !== 0) {
                          vid.muted = true;
                          vid.volume = 0;
                        }
                      }}
                      className="w-full h-full object-cover block pointer-events-none"
                    />

                    {/* Retina glass specular sheen + curved-screen edge shading */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-35"
                      style={{
                        background:
                          'linear-gradient(118deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 26%, transparent 48%), linear-gradient(90deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 7%, transparent 16%, transparent 84%, rgba(255,255,255,0.02) 93%, rgba(255,255,255,0.12) 100%), linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 14%, transparent 88%, rgba(0,0,0,0.35) 100%)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Slender Brushed Silver Aluminum Studio Display Stand (Zero Keyboard) */}
            <div
              aria-hidden="true"
              className="relative flex flex-col items-center pointer-events-none"
            >
              {/* Brushed Silver Tapered Neck */}
              <div
                className="w-24 sm:w-28 h-10 sm:h-12"
                style={{
                  clipPath: 'polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)',
                  background:
                    'linear-gradient(90deg, #6d7480 0%, #c8ced8 18%, #f3f6fa 45%, #d2d8e1 68%, #858d9a 88%, #5b616c 100%)',
                  boxShadow: 'inset 0 9px 12px -4px rgba(0,0,0,0.55)',
                }}
              />
              {/* Razor-Thin Brushed Silver Beveled Foot Plate */}
              <div
                className="relative w-52 sm:w-64 h-2.5 sm:h-3 -mt-px rounded-t-[2px] rounded-b-lg border-t border-white/90 border-b border-black/45 shadow-[0_14px_30px_rgba(0,0,0,0.92)]"
                style={{
                  background:
                    'linear-gradient(180deg, #f3f5f8 0%, #c7cdd7 46%, #7d8592 100%)',
                }}
              />
            </div>

            {/* Grounded Studio Floor Shadow */}
            <div
              aria-hidden="true"
              className="w-[66%] h-4 -mt-0.5 rounded-full blur-xl opacity-75 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(0, 0, 0, 0.98) 0%, rgba(128, 251, 127, 0.08) 55%, transparent 80%)',
              }}
            />
          </motion.div>
        </motion.div>
      </div>

    </div>
  );
}
