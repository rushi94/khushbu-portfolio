import { useEffect, useRef, type CSSProperties } from 'react';

/** A large statement whose words brighten one after another as the reader scrolls. */
export default function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = element.getBoundingClientRect();
      const view = window.innerHeight;
      // Starts as the first line enters the lower screen; finishes with the last line above the middle.
      const progress = (view * 0.85 - top) / (height + view * 0.3);
      element.style.setProperty('--progress', String(Math.min(Math.max(progress, 0), 1)));
    };
    const schedule = () => { frame ||= window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <p ref={ref} className="statement" style={{ '--count': words.length } as CSSProperties}>
      {words.map((word, index) => <span key={index} style={{ '--index': index } as CSSProperties}>{word} </span>)}
    </p>
  );
}
