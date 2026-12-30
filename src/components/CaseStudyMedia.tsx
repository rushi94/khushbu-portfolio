import { useState } from 'react';

interface CaseStudyMediaProps {
  projectId: string;
  slot: number;
  label: string;
  bg: string;
}

export default function CaseStudyMedia({ projectId, slot, label, bg }: CaseStudyMediaProps) {
  const base = `/case-studies/${projectId}`;
  const imageExtensions = ['jpg', 'jpeg', 'png', 'webp'];
  const videoExtensions = ['mp4', 'webm'];
  const [imageCandidate, setImageCandidate] = useState(0);
  const [videoCandidate, setVideoCandidate] = useState(0);
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);
  const [hasFallback, setHasFallback] = useState(false);

  const numberedSlot = String(slot).padStart(2, '0');
  const imageSrc = `${base}/images/${numberedSlot}.${imageExtensions[imageCandidate]}`;
  const videoSrc = `${base}/videos/${numberedSlot}.${videoExtensions[videoCandidate]}`;

  const handleImageError = () => {
    if (imageCandidate < imageExtensions.length - 1) {
      setImageCandidate((candidate) => candidate + 1);
      return;
    }

    if (videoCandidate < videoExtensions.length) {
      setMediaType('video');
      setImageCandidate(0);
      return;
    }

    setHasFallback(true);
  };

  const handleVideoError = () => {
    if (videoCandidate < videoExtensions.length - 1) {
      setVideoCandidate((candidate) => candidate + 1);
      return;
    }
    setHasFallback(true);
  };

  return (
    <figure className="rounded-xl overflow-hidden border border-[#E5E7EB] bg-white">
      <div className={`aspect-[16/10] bg-gradient-to-br ${bg} flex items-center justify-center overflow-hidden`}>
        {!hasFallback && mediaType !== 'video' && (
          <img
            src={imageSrc}
            alt={`${label} — ${projectId.replaceAll('-', ' ')}`}
            loading="lazy"
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
        )}

        {!hasFallback && mediaType === 'video' && (
          <video
            controls
            preload="metadata"
            aria-label={`${label} — ${projectId.replaceAll('-', ' ')}`}
            className="w-full h-full object-contain bg-[#111827]"
            onError={handleVideoError}
          >
            <source src={videoSrc} />
          </video>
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
        {label}
      </figcaption>
    </figure>
  );
}
