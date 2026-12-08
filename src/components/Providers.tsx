'use client';

import { MotionConfig } from 'motion/react';
import { ScrollManager } from './ScrollManager';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      {children}
    </MotionConfig>
  );
}
