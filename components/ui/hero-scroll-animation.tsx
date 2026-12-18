'use client';

/**
 * Hero scroll animation (from ui-layout): the hero stays pinned while the next section scrolls up over it; as it does,
 * the hero shrinks to 80% and tilts back -5°, and the incoming section grows from 80% and straightens from 5°.
 *
 * Generalised for HackVolt: pass any hero and any following content instead of the demo's placeholder text and images.
 * The second section keeps the original's dark gradient and masked grid. Honours reduced motion.
 *
 * Dependencies: react, motion.
 */

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { useRef } from 'react';

export interface HeroScrollAnimationProps {
  /** Pinned first screen (should be one viewport tall). */
  hero: ReactNode;
  /** The section that rides up over the hero. */
  children: ReactNode;
  className?: string;
}

const GRID =
  'pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]';

export function HeroScrollAnimation({ hero, children, className }: HeroScrollAnimationProps) {
  const container = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const heroRotate = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const nextScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const nextRotate = useTransform(scrollYProgress, [0, 1], [5, 0]);

  return (
    <div ref={container} className={`relative bg-black ${className ?? ''}`}>
      <motion.section
        style={reduce ? undefined : { scale: heroScale, rotate: heroRotate }}
        className='sticky top-0 h-screen overflow-hidden'
      >
        {hero}
      </motion.section>

      <motion.section
        style={reduce ? undefined : { scale: nextScale, rotate: nextRotate }}
        className='relative flex min-h-screen flex-col justify-center overflow-hidden bg-gradient-to-t from-[#06060e] to-[#1a1919] text-white'
      >
        <div aria-hidden='true' className={GRID} />
        <div className='relative z-10'>{children}</div>
      </motion.section>
    </div>
  );
}

export default HeroScrollAnimation;
