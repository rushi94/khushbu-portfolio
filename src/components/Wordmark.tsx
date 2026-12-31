import { useCallback, useEffect, useRef, useState } from 'react';

/** Phones and tablets, where there is no hover to reveal the effect. */
const SMALL_OR_TOUCH = '(hover: none), (max-width: 767px)';
const LANDING_DELAY_MS = 900;
const SELECTED_MS = 2200;

const matches = (query: string) => typeof window.matchMedia === 'function' && window.matchMedia(query).matches;

interface WordmarkProps {
  /** False while something covers the header, such as the logo intro. */
  ready?: boolean;
}

/**
 * The name in spaced capitals. It is "selected" like a layer in a design tool: the letters
 * spread, a frame snaps around them and a cursor tag flies in. Pointer users see this on hover
 * or focus; on small or touch screens it plays on landing, on returning to the top and on tap.
 */
export default function Wordmark({ ready = true }: WordmarkProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [selected, setSelected] = useState(false);

  const play = useCallback((delay = 0) => {
    if (!matches(SMALL_OR_TOUCH) || matches('(prefers-reduced-motion: reduce)')) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setSelected(true);
      timer.current = window.setTimeout(() => setSelected(false), SELECTED_MS);
    }, delay);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (ready) play(LANDING_DELAY_MS);
  }, [ready, play]);

  useEffect(() => {
    let leftTop = window.scrollY > 200;
    const handleScroll = () => {
      if (window.scrollY > 200) leftTop = true;
      else if (leftTop && window.scrollY <= 8) {
        leftTop = false;
        play();
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [play]);

  useEffect(() => {
    const link = ref.current?.closest('a');
    if (!link) return;
    const handleTap = (event: MouseEvent) => {
      if (!matches(SMALL_OR_TOUCH) || event.metaKey || event.ctrlKey || event.shiftKey) return;
      // Already home: scroll up instead of reloading, so the effect is not cut off.
      if (window.location.pathname === '/') {
        event.preventDefault();
        window.history.replaceState(window.history.state, '', '/');
        window.scrollTo({ top: 0, behavior: matches('(prefers-reduced-motion: reduce)') ? 'auto' : 'smooth' });
      }
      play();
    };
    link.addEventListener('click', handleTap);
    return () => link.removeEventListener('click', handleTap);
  }, [play]);

  return (
    <span ref={ref} className={`wordmark${selected ? ' is-selected' : ''}`}>
      Khushbu <em>Patel</em>
      <span className="wordmark-frame" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
      <span className="wordmark-tag" aria-hidden="true">UX/UI + Visual</span>
    </span>
  );
}
