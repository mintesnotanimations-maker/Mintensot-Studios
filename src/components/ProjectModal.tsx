import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { PortfolioProject } from '../data/studioData';
import { PortfolioArtwork } from './PortfolioArtwork';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquire: () => void;
}

export function ProjectModal({ project, onClose, onInquire }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="animate-backdrop-enter absolute inset-0 bg-black/78 backdrop-blur-sm"
      />

      {/* Modal Panel */}
      <div className="animate-modal-enter relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-black/10 bg-white text-[#101218] shadow-2xl dark:border-white/[0.12] dark:bg-[#0d0d11] dark:text-white">
        {/* Top media viewer */}
        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#060609]">
          <PortfolioArtwork project={project} />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/60 to-transparent"
          />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#060609] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Details body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <p className="text-xs font-medium text-orange-600 dark:text-orange-400">
            <span>{project.category}</span>
            <span aria-hidden="true" className="mx-2 text-[#9ca0b0] dark:text-white/30">
              ·
            </span>
            <span>{project.statusLabel}</span>
            <span aria-hidden="true" className="mx-2 text-[#9ca0b0] dark:text-white/30">
              ·
            </span>
            <span className="text-[#686f80] dark:text-[#848698]">{project.frameLabel}</span>
          </p>

          <h3
            id="project-modal-title"
            className="font-display mt-2.5 text-2xl font-semibold tracking-tight text-[#101218] dark:text-white sm:text-3xl"
          >
            {project.title}
          </h3>

          <p className="mt-5 text-xs font-medium text-[#686f80] dark:text-[#848698]">Concept</p>

          <p
            lang="am"
            className="mt-2 max-w-[65ch] text-base leading-[1.85] font-medium text-[#18171c] dark:text-[#f5f5f7] sm:text-lg"
          >
            &ldquo;{project.conceptAmharic || project.summary}&rdquo;
          </p>

          {project.englishSummary && (
            <p className="mt-3 max-w-[65ch] text-sm leading-[1.7] text-[#4e5362] dark:text-[#b4b5c2]">
              {project.englishSummary}
            </p>
          )}

          <p className="mt-5 rounded-xl border border-black/[0.07] bg-[#f7f4f0] p-4 text-sm leading-relaxed text-[#4e5362] dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#a8aab8]">
            {project.productionNote}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onInquire}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-700 cursor-pointer"
            >
              Get In Touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-black/10 px-5 py-3 text-sm font-medium text-[#4e5362] transition-colors hover:bg-black/[0.04] hover:text-[#101218] dark:border-white/15 dark:text-[#b4b5c2] dark:hover:bg-white/[0.06] dark:hover:text-white cursor-pointer"
            >
              Back to Slate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
