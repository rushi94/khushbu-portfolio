import { useState } from 'react';
import type { CaseStudyMedia as CaseStudyMediaContent } from '../content/case-study-schema';

interface CaseStudyMediaProps {
  label: string;
  bg: string;
  media: CaseStudyMediaContent;
}

export default function CaseStudyMedia({ label, bg, media }: CaseStudyMediaProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="media">
      <div className={`bg-gradient-to-br ${bg}`}>
        {!failed && media.type === 'image' && <img src={media.src} alt={media.alt} loading="lazy" onError={() => setFailed(true)} />}
        {/* src sits on the video itself: errors on a nested <source> never reach onError. */}
        {!failed && media.type === 'video' && (
          <video src={media.src} controls preload="metadata" poster={media.poster} autoPlay={media.autoplay} muted={media.autoplay} aria-label={media.alt} onError={() => setFailed(true)} />
        )}
        {failed && <span>{label}</span>}
      </div>
      <figcaption>{media.caption ?? label}</figcaption>
    </figure>
  );
}
