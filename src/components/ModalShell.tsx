import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  maxWidthClass?: string;
  children: ReactNode;
}

export function ModalShell({
  open,
  onClose,
  maxWidthClass = 'max-w-lg',
  children,
}: ModalShellProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0E08]/65 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[90vh] w-full ${maxWidthClass} overflow-y-auto rounded-3xl border border-[#E5CFB4] bg-[#FBF7F0] p-6 shadow-2xl sm:p-8`}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
