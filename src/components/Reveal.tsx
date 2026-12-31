import type { ReactNode } from 'react';
import useRevealOnScroll from '../hooks/useRevealOnScroll';

/** Eases its children up into place the first time they scroll into view. */
export default function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [ref, visible] = useRevealOnScroll<HTMLDivElement>();
  return <div ref={ref} className={`reveal${visible ? ' is-visible' : ''} ${className}`}>{children}</div>;
}
