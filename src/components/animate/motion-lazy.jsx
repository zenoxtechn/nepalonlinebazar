'use client';

import { LazyMotion, MotionConfig } from 'framer-motion';

// ----------------------------------------------------------------------

const loadFeaturesAsync = async () => import('./features').then((res) => res.default);

export function MotionLazy({ children }) {
  return (
    <LazyMotion strict features={loadFeaturesAsync}>
      {/* Drops movement for people who ask their device to reduce motion */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
