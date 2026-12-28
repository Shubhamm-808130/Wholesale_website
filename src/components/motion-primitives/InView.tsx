import { motion, type Transition, type Variants } from 'motion/react';
import type { ReactNode } from 'react';

interface InViewProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  transition?: Transition;
  once?: boolean;
  amount?: number | 'some' | 'all';
}

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function InView({
  children,
  className = '',
  variants = defaultVariants,
  transition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  once = true,
  amount = 0.2,
}: InViewProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
