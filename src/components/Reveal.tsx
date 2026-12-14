import type { ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import * as m from "motion/react-m";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  );
}
