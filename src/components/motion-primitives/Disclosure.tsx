import {
  AnimatePresence,
  motion,
  MotionConfig,
  type Transition,
  type Variants,
} from 'motion/react';
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useId,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/utils';

type DisclosureContextType = {
  open: boolean;
  toggle: () => void;
  variants?: { expanded: Variants[string]; collapsed: Variants[string] };
};

const DisclosureContext = createContext<DisclosureContextType | undefined>(undefined);

function useDisclosure() {
  const ctx = useContext(DisclosureContext);
  if (!ctx) throw new Error('useDisclosure must be used within a Disclosure');
  return ctx;
}

export interface DisclosureProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
  className?: string;
  variants?: { expanded: Variants[string]; collapsed: Variants[string] };
  transition?: Transition;
}

export function Disclosure({
  open: openProp,
  onOpenChange,
  children,
  className,
  variants,
  transition,
}: DisclosureProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = openProp !== undefined ? openProp : internalOpen;

  const toggle = () => {
    const next = !open;
    if (openProp === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <MotionConfig transition={transition}>
      <div className={className}>
        <DisclosureContext.Provider value={{ open, toggle, variants }}>
          {children}
        </DisclosureContext.Provider>
      </div>
    </MotionConfig>
  );
}

export function DisclosureTrigger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { toggle, open } = useDisclosure();

  return (
    <>
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const el = child as ReactElement<{
          onClick?: (e: React.MouseEvent) => void;
          className?: string;
          'aria-expanded'?: boolean;
        }>;
        return cloneElement(el, {
          onClick: (e: React.MouseEvent) => {
            el.props.onClick?.(e);
            toggle();
          },
          'aria-expanded': open,
          className: cn(className, el.props.className),
        });
      })}
    </>
  );
}

export function DisclosureContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { open, variants } = useDisclosure();
  const uniqueId = useId();

  const BASE_VARIANTS: Variants = {
    expanded: { height: 'auto', opacity: 1 },
    collapsed: { height: 0, opacity: 0 },
  };

  const combinedVariants: Variants = {
    expanded: { ...BASE_VARIANTS.expanded, ...(variants?.expanded as object) },
    collapsed: { ...BASE_VARIANTS.collapsed, ...(variants?.collapsed as object) },
  };

  return (
    <div className={cn('overflow-hidden', className)}>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={uniqueId}
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            variants={combinedVariants}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
