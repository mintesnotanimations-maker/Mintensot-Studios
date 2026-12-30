import { useState } from 'react';
import { Clapperboard } from 'lucide-react';
import type { PortfolioProject } from '../data/studioData';

interface PortfolioArtworkProps {
  project: PortfolioProject;
  className?: string;
  imageClassName?: string;
}

function CollaborationStoryboardFrame() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0c0907] p-6 sm:p-10">
      {/* Subtle orange/amber atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full bg-orange-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-24 h-64 w-64 rounded-full bg-amber-500/20 blur-3xl"
      />

      {/* Bespoke 3x2 animation storyboard grid */}
      <svg
        viewBox="0 0 640 320"
        role="img"
        aria-label="Illustrated storyboard panel grid representing upcoming creative collaborations"
        className="relative z-10 h-full max-h-[260px] w-full max-w-[560px]"
      >
        <defs>
          <linearGradient id="sb-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="sb-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c2d12" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#92400e" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Row 1 Panels */}
        <rect x="16" y="16" width="192" height="128" rx="10" fill="url(#sb-fill)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.25" />
        <path d="M40 112 Q88 52 140 94 T192 66" fill="none" stroke="url(#sb-stroke)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="88" cy="64" r="10" fill="none" stroke="rgba(251,146,60,0.5)" strokeWidth="1.5" />

        <rect x="224" y="16" width="192" height="128" rx="10" fill="url(#sb-fill)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.25" />
        <circle cx="320" cy="80" r="34" fill="none" stroke="url(#sb-stroke)" strokeWidth="1.75" strokeDasharray="5 5" />
        <path d="M294 80 L320 56 L346 80 L320 104 Z" fill="none" stroke="rgba(251,191,36,0.65)" strokeWidth="1.5" />

        <rect x="432" y="16" width="192" height="128" rx="10" fill="url(#sb-fill)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.25" />
        <path d="M454 114 L506 60 L548 92 L602 44" fill="none" stroke="url(#sb-stroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="454" y1="122" x2="602" y2="122" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />

        {/* Row 2 Panels */}
        <rect x="16" y="170" width="192" height="128" rx="10" fill="url(#sb-fill)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.25" />
        <rect x="44" y="200" width="136" height="68" rx="6" fill="none" stroke="rgba(255,255,255,0.18)" strokeDasharray="4 4" />
        <line x1="112" y1="190" x2="112" y2="278" stroke="rgba(251,146,60,0.38)" strokeWidth="1.2" />
        <line x1="34" y1="234" x2="190" y2="234" stroke="rgba(251,191,36,0.35)" strokeWidth="1.2" />

        <rect x="224" y="170" width="192" height="128" rx="10" fill="url(#sb-fill)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.25" />
        <path d="M248 258 C278 192, 362 192, 392 258" fill="none" stroke="url(#sb-stroke)" strokeWidth="2" strokeLinecap="round" />
        <path d="M268 266 C294 216, 346 216, 372 266" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.4" strokeLinecap="round" />

        <rect x="432" y="170" width="192" height="128" rx="10" fill="url(#sb-fill)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.25" />
        <path d="M492 234 L564 234 M548 218 L564 234 L548 250" fill="none" stroke="url(#sb-stroke)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="484" cy="234" r="7" fill="rgba(251,146,60,0.6)" />
      </svg>
    </div>
  );
}

export function PortfolioArtwork({
  project,
  className = '',
  imageClassName = '',
}: PortfolioArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (!project.imagePath || imgError) {
    if (!project.imagePath) {
      return (
        <div className={`relative h-full w-full ${className}`}>
          <CollaborationStoryboardFrame />
        </div>
      );
    }

    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1f1008] via-[#170c08] to-[#080706] p-6 text-center text-white ${className}`}
      >
        <Clapperboard className="h-9 w-9 text-orange-400/80" aria-hidden="true" />
        <p className="font-display mt-3 text-base font-medium">{project.title}</p>
        <p className="mt-1 text-xs text-white/60">{project.category}</p>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#0c0907] ${className}`}>
      <img
        src={project.imagePath}
        alt={project.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className={`h-full w-full object-cover object-center ${imageClassName}`}
      />
    </div>
  );
}
