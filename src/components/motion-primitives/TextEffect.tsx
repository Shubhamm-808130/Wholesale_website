import { motion, type Variants } from 'motion/react';
import React from 'react';

interface TextEffectProps {
  children: string;
  per?: 'word' | 'char';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
}

const defaultContainer: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: delay,
    },
  }),
};

const defaultItem: Variants = {
  hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export function TextEffect({
  children,
  per = 'word',
  as = 'p',
  className = '',
  delay = 0,
}: TextEffectProps) {
  const MotionTag = motion[as] as typeof motion.div;
  const segments = per === 'word' ? children.split(' ') : children.split('');

  return (
    <MotionTag
      key={children}
      variants={defaultContainer}
      custom={delay}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {segments.map((seg, idx) => (
        <React.Fragment key={`${seg}-${idx}`}>
          <motion.span variants={defaultItem} className="inline-block">
            {seg}
          </motion.span>
          {per === 'word' && idx < segments.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </MotionTag>
  );
}
