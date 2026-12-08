'use client';

import { motion } from 'motion/react';

export type ServiceVisualId =
  | 'custom-software'
  | 'web-applications'
  | 'enterprise-solutions'
  | 'ai-automation'
  | 'ui-ux-design'
  | 'tech-consulting';

interface ServiceVisualProps {
  variant: ServiceVisualId;
  active?: boolean;
}

export function ServiceVisual({ variant, active = false }: ServiceVisualProps) {
  return (
    <div className="relative w-full h-56 sm:h-64 rounded-2xl bg-[#050505] border border-white/[0.08] overflow-hidden flex items-center justify-center p-6 group">
      {/* Subtle Z-palette radial aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50 group-hover:opacity-80 transition-opacity duration-500"
        style={{
          background:
            variant === 'custom-software' || variant === 'enterprise-solutions'
              ? 'radial-gradient(circle at 70% 30%, rgba(128, 251, 127, 0.14), transparent 60%)'
              : variant === 'web-applications' || variant === 'ai-automation'
              ? 'radial-gradient(circle at 30% 70%, rgba(0, 249, 174, 0.14), transparent 60%)'
              : 'radial-gradient(circle at 60% 60%, rgba(251, 136, 78, 0.15), transparent 60%)',
        }}
      />

      {variant === 'custom-software' && (
        <div className="relative w-full max-w-[260px] h-36 flex flex-col justify-center gap-3">
          {[0, 1, 2].map((layer) => (
            <motion.div
              key={layer}
              animate={{ x: active ? layer * 8 - 8 : 0 }}
              whileHover={{ x: layer * 6 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-8 rounded-lg border border-white/15 bg-black/80 px-3 flex items-center justify-between"
              style={{
                marginLeft: `${layer * 14}px`,
                borderColor: layer === 1 ? 'rgba(128, 251, 127, 0.45)' : undefined,
              }}
            >
              <span className="font-mono text-[11px] text-[#F5F5F5]/75">
                {layer === 0 ? 'Domain Core' : layer === 1 ? 'Service Mesh' : 'Data Layer'}
              </span>
              <span
                className="w-8 h-1.5 rounded-full"
                style={{
                  background:
                    layer === 0 ? '#FEF5F5' : layer === 1 ? '#80FB7F' : '#00F9AE',
                }}
              />
            </motion.div>
          ))}
        </div>
      )}

      {variant === 'web-applications' && (
        <div className="relative w-full max-w-[280px] h-36 rounded-xl border border-white/15 bg-black/85 p-3 flex flex-col gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="ml-2 h-2 w-24 rounded-full bg-white/10" />
          </div>
          <div className="grid grid-cols-3 gap-2 flex-1">
            <motion.div
              animate={{ scale: active ? 1.03 : 1 }}
              className="col-span-2 rounded-md border border-[#00F9AE]/35 bg-[#00F9AE]/[0.07] p-2 flex flex-col justify-between"
            >
              <span className="w-12 h-1.5 rounded bg-[#00F9AE]/70" />
              <div className="space-y-1">
                <span className="block w-full h-1.5 rounded bg-white/15" />
                <span className="block w-3/4 h-1.5 rounded bg-white/10" />
              </div>
            </motion.div>
            <div className="rounded-md border border-white/10 bg-white/[0.03] p-2 flex flex-col justify-end gap-1.5">
              <span className="block w-full h-6 rounded bg-[#80FB7F]/30" />
              <span className="block w-full h-3 rounded bg-white/10" />
            </div>
          </div>
        </div>
      )}

      {variant === 'enterprise-solutions' && (
        <svg viewBox="0 0 260 130" className="w-full max-w-[260px] h-36" aria-hidden="true">
          <defs>
            <linearGradient id="entGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF5F5" />
              <stop offset="50%" stopColor="#80FB7F" />
              <stop offset="100%" stopColor="#00F9AE" />
            </linearGradient>
          </defs>
          <path
            d="M40 65 L130 28 L220 65 L130 102 Z"
            fill="none"
            stroke="url(#entGrad)"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <line x1="130" y1="28" x2="130" y2="102" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="40" y1="65" x2="220" y2="65" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          {[
            { cx: 130, cy: 28, fill: '#FEF5F5' },
            { cx: 220, cy: 65, fill: '#80FB7F' },
            { cx: 130, cy: 102, fill: '#00F9AE' },
            { cx: 40, cy: 65, fill: '#FB884E' },
          ].map((pt, i) => (
            <circle key={i} cx={pt.cx} cy={pt.cy} r={active ? 6.5 : 5} fill={pt.fill} />
          ))}
          <circle cx="130" cy="65" r="10" fill="#050505" stroke="#80FB7F" strokeWidth="1.5" />
        </svg>
      )}

      {variant === 'ai-automation' && (
        <div className="relative w-full max-w-[260px] h-36 flex items-center justify-between px-2">
          <div className="flex flex-col gap-3">
            <span className="w-12 h-6 rounded border border-white/15 bg-black/80" />
            <span className="w-12 h-6 rounded border border-white/15 bg-black/80" />
          </div>
          <div className="flex-1 h-12 mx-3 relative flex items-center">
            <div className="w-full h-[2px] bg-gradient-to-r from-[#FB884E] via-[#80FB7F] to-[#00F9AE]" />
            <motion.div
              animate={{ x: active ? [0, 82, 0] : [0, 68, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-0 w-3 h-3 rounded-full bg-[#FFE047] shadow-[0_0_14px_#FFE047]"
            />
          </div>
          <div className="w-16 h-16 rounded-xl border border-[#80FB7F]/45 bg-[#80FB7F]/10 flex items-center justify-center font-mono text-[11px] text-[#80FB7F]">
            Output
          </div>
        </div>
      )}

      {variant === 'ui-ux-design' && (
        <div className="relative w-full max-w-[260px] h-36 flex items-center justify-center">
          <div className="w-44 h-28 rounded-xl border border-white/15 bg-black/85 p-3 relative">
            <div className="w-20 h-3 rounded bg-[#FEF5F5]/85 mb-2" />
            <div className="w-28 h-2 rounded bg-white/20 mb-4" />
            <div className="w-24 h-7 rounded-lg bg-[#FFE047] border border-black shadow-[0_3px_0_#000]" />
            <motion.div
              animate={{ y: active ? -4 : 0 }}
              transition={{ duration: 0.35 }}
              className="absolute -right-5 -bottom-4 w-20 h-16 rounded-lg border border-[#FB884E]/50 bg-[#0b0b0c] p-2 flex flex-col justify-between"
            >
              <span className="w-8 h-1.5 rounded bg-[#FB884E]" />
              <span className="w-12 h-1.5 rounded bg-white/25" />
            </motion.div>
          </div>
        </div>
      )}

      {variant === 'tech-consulting' && (
        <div className="relative w-full max-w-[260px] h-36 flex items-end justify-between gap-2.5 px-4 pb-3">
          {[36, 56, 48, 76, 94].map((heightPct, idx) => (
            <motion.div
              key={idx}
              animate={{ height: `${active ? Math.min(100, heightPct + 8) : heightPct}%` }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="flex-1 rounded-t-md border border-white/10"
              style={{
                background:
                  idx === 4
                    ? 'linear-gradient(180deg, #80FB7F 0%, #00F9AE 100%)'
                    : 'rgba(255,255,255,0.08)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
