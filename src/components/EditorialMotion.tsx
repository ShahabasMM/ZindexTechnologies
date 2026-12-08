'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface AnimatedRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function AnimatedReveal({
  children,
  delay = 0,
  y = 18,
  className = '',
}: AnimatedRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignment} ${className}`}>
      <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#80FB7F] mb-3">
        {eyebrow}
      </span>
      <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white text-balance leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#F5F5F5]/70 leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
