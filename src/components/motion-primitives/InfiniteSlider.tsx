import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface InfiniteSliderProps {
  children: ReactNode;
  duration?: number;
  className?: string;
  gap?: number;
}

export function InfiniteSlider({
  children,
  duration = 28,
  className,
  gap = 32,
}: InfiniteSliderProps) {
  return (
    <div className={cn('overflow-hidden flex select-none', className)}>
      <motion.div
        className="flex shrink-0 items-center"
        style={{ gap }}
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
        }}
      >
        <div className="flex shrink-0 items-center" style={{ gap }}>
          {children}
        </div>
        <div className="flex shrink-0 items-center" style={{ gap }} aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
