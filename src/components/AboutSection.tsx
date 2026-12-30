import { useState } from 'react';
import { Clapperboard } from 'lucide-react';
import { ABOUT_COPY, STUDIO_CONFIG } from '../data/studioData';
import { useInView } from '../hooks/useInView';

export function AboutSection() {
  const { ref, isVisible } = useInView<HTMLElement>(0.1);
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className="relative scroll-mt-16 lg:scroll-mt-[72px] py-24 lg:py-32 bg-[#fafafa] dark:bg-[#080706] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left Column: Studio Story */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                About the Studio
                <span aria-hidden="true" className="mx-2 text-[#a8a099] dark:text-white/25">
                  ·
                </span>
                {STUDIO_CONFIG.location}
              </p>

              <h2
                id="about-heading"
                className="font-display mt-3 font-semibold tracking-[-0.025em] leading-[1.12] text-[#10121a] dark:text-white"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
              >
                {ABOUT_COPY.title}
              </h2>

              <div className="mt-7 max-w-[65ch] space-y-5 text-[15.5px] leading-[1.72] text-[#4e556b] dark:text-[#b1b6ca]">
                {ABOUT_COPY.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* 4 Pillars: Intro, Founder, Philosophy, Vision */}
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-black/[0.09] pt-9 sm:grid-cols-2 dark:border-white/[0.09]">
              {ABOUT_COPY.pillars.map((pillar) => (
                <div key={pillar.index} className="space-y-2">
                  <p className="tabular-nums text-xs font-semibold text-orange-600 dark:text-orange-400">
                    {pillar.index}.
                  </p>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#10121a] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#555c72] dark:text-[#a6acc2]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Studio Desk Artwork */}
          <div className="flex flex-col lg:col-span-5">
            <figure className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-white dark:border-white/[0.1] dark:bg-[#131110]">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] w-full flex-1 overflow-hidden bg-[#0e0b09]">
                {!imgError ? (
                  <img
                    src={STUDIO_CONFIG.founder.studioIllustrationImage}
                    alt="2D animated illustration of Mintesnot sketching on a drawing tablet by a sunset city window"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-[48%_50%] transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1f1008] via-[#170c08] to-[#080706] p-8 text-center">
                    <Clapperboard className="h-10 w-10 text-orange-400/80" aria-hidden="true" />
                    <p className="font-display mt-4 text-lg font-medium text-white">
                      {STUDIO_CONFIG.name}
                    </p>
                    <p className="mt-1 text-xs text-white/60">
                      {STUDIO_CONFIG.tagline} · {STUDIO_CONFIG.location}
                    </p>
                  </div>
                )}

                {/* Subtle contrast scrim for caption legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                />

                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="font-display text-lg font-semibold leading-tight">
                      {STUDIO_CONFIG.name}
                    </p>
                    <p className="mt-0.5 text-xs text-white/75">
                      {STUDIO_CONFIG.tagline} · {STUDIO_CONFIG.location}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-orange-300 whitespace-nowrap shrink-0">
                    2D Animation
                  </span>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
