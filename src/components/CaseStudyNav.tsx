import { useEffect, useState } from 'react';

export interface CaseStudyNavItem {
  /** The id of the section on the page. */
  id: string;
  label: string;
}

/** A section becomes current once its top is this close to the top of the screen, just below the header. */
const ACTIVATION_LINE_PX = 200;

/**
 * Floating navigation for the sections of a case study, styled like the menu in the header. It is
 * a bar on the left of the page, or along the bottom on phones and tablets, where there is no room
 * beside the text.
 */
export default function CaseStudyNav({ items }: { items: CaseStudyNavItem[] }) {
  const [activeId, setActiveId] = useState(items[0].id);
  const itemIds = items.map((item) => item.id).join(' ');

  useEffect(() => {
    const ids = itemIds.split(' ');
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const atEnd = scrollable > 0 && window.scrollY >= scrollable - 4;
      const topOf = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      const passed = ids.filter((id) => topOf(id) <= ACTIVATION_LINE_PX);

      // At the very top it is always the first section, even when a tall screen shows more.
      if (window.scrollY <= 4) setActiveId(ids[0]);
      else if (atEnd) {
        // The last sections can be too close to the end of the page to reach the line. Mark the
        // one that was clicked if it is still on screen, or else the last.
        const clicked = window.location.hash.slice(1);
        setActiveId(ids.includes(clicked) && topOf(clicked) >= 0 ? clicked : ids[ids.length - 1]);
      } else setActiveId(passed[passed.length - 1] ?? ids[0]);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, [itemIds]);

  return (
    <nav aria-label="Case study sections" className="case-nav">
      <ul className="case-nav-list">
        {items.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className="case-nav-link" data-label={label} aria-current={activeId === id ? 'location' : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
