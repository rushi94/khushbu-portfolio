import { useState } from 'react';
import type { CaseStudyMedia as CaseStudyMediaContent } from '../content/case-study-schema';

interface CaseStudyMediaProps {
  label: string;
  bg: string;
  media: CaseStudyMediaContent;
  wide?: boolean;
}

export default function CaseStudyMedia({ label, bg, media, wide }: CaseStudyMediaProps) {
  const [hasFallback, setHasFallback] = useState(false);

  return (
    <figure className={`rounded-xl overflow-hidden border border-[#E5E7EB] bg-white ${wide ? 'sm:col-span-2' : ''}`}>
      <div className={`aspect-[16/10] bg-gradient-to-br ${bg} flex items-center justify-center overflow-hidden`}>
        {!hasFallback && media.type === 'image' && (
          <img
            src={media.src}
            alt={media.alt}
            loading="lazy"
            className="w-full h-full object-cover"
            onError={() => setHasFallback(true)}
          />
        )}

        {/* src sits on the video itself: errors on a nested <source> never reach onError. */}
        {!hasFallback && media.type === 'video' && (
          <video
            src={media.src}
            controls
            preload="metadata"
            poster={media.poster}
            autoPlay={media.autoplay}
            muted={media.autoplay}
            aria-label={media.alt}
            className="w-full h-full object-contain bg-[#111827]"
            onError={() => setHasFallback(true)}
          />
        )}

        {hasFallback && (
          <div className="w-full h-full p-4 sm:p-6 flex items-center justify-center">
            <div className="w-full h-full border border-dashed border-[#111827]/15 rounded-lg flex items-center justify-center">
              <span className="text-xs font-medium text-[#111827]/60 tracking-wide text-center px-2">
                {label}
              </span>
            </div>
          </div>
        )}
      </div>
      <figcaption className="px-4 py-3 text-xs text-[#52525B]">
        {media.caption ?? label}
      </figcaption>
    </figure>
  );
}
