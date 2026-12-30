import { useState } from 'react';
import { ArrowUpRight, Clapperboard } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';
import { useInView } from '../hooks/useInView';
import { SocialIcon } from './SocialIcons';

export function FounderSection() {
  const { ref, isVisible } = useInView<HTMLElement>(0.1);
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="founder"
      ref={ref}
      aria-labelledby="founder-heading"
      className="relative scroll-mt-16 lg:scroll-mt-[72px] border-t border-black/[0.07] bg-[#f4f3f1] py-24 lg:py-32 dark:border-white/[0.07] dark:bg-[#0c0c10] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Real Founder Portrait */}
          <div className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-2xl border border-black/[0.08] bg-white dark:border-white/[0.1] dark:bg-[#131110]">
              <div className="relative aspect-[4/5] w-full lg:h-full lg:aspect-auto min-h-[380px] overflow-hidden bg-[#0e0b09]">
                {!imgError ? (
                  <img
                    src={STUDIO_CONFIG.founder.portraitImage}
                    alt={`Portrait of ${STUDIO_CONFIG.founder.name}, ${STUDIO_CONFIG.founder.role} from ${STUDIO_CONFIG.founder.location}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1f1008] via-[#170c08] to-[#080706] p-8 text-center text-white">
                    <Clapperboard className="h-10 w-10 text-orange-400/80" aria-hidden="true" />
                    <p className="font-display mt-4 text-lg font-medium">
                      {STUDIO_CONFIG.founder.name}
                    </p>
                    <p className="mt-1 text-xs text-white/60">
                      {STUDIO_CONFIG.founder.role} · {STUDIO_CONFIG.founder.location}
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-white">
                  <div>
                    <p className="font-display text-lg font-semibold leading-tight">
                      {STUDIO_CONFIG.founder.name}
                    </p>
                    <p className="mt-0.5 text-xs text-white/80">{STUDIO_CONFIG.founder.role}</p>
                  </div>
                  <span className="text-xs font-medium text-orange-300 whitespace-nowrap shrink-0">
                    {STUDIO_CONFIG.founder.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Founder Biography */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
              {STUDIO_CONFIG.founder.role}
              <span aria-hidden="true" className="mx-2 text-[#a8a099] dark:text-white/25">
                ·
              </span>
              {STUDIO_CONFIG.founder.location}
            </p>

            <h2
              id="founder-heading"
              className="font-display mt-3 font-semibold tracking-[-0.025em] leading-[1.12] text-[#10121a] dark:text-white"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
            >
              Meet the Founder.
            </h2>

            <p className="mt-5 max-w-[60ch] text-lg leading-[1.6] font-medium text-[#1b2030] dark:text-[#e6e9f5]">
              {STUDIO_CONFIG.founder.shortIntro}
            </p>

            <div className="mt-6 max-w-[65ch] space-y-4 text-[15.5px] leading-[1.72] text-[#4e556b] dark:text-[#b1b6ca]">
              {STUDIO_CONFIG.founder.biography.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-black/[0.08] pt-7 dark:border-white/[0.09]">
              <span className="mr-1 text-xs font-medium text-[#68708a] dark:text-[#8288a1]">
                Follow the journey:
              </span>
              {STUDIO_CONFIG.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/[0.1] bg-white px-4 py-2 text-xs font-medium text-[#141210] transition-colors hover:border-orange-500/50 hover:text-orange-600 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-white/90 dark:hover:border-orange-400/50 dark:hover:text-orange-300 whitespace-nowrap"
                >
                  <SocialIcon id={social.id} className="h-3.5 w-3.5" />
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Featured TV Interview — Addis Network Television */}
        <div
          className={`mt-20 border-t border-black/[0.08] pt-16 dark:border-white/[0.08] reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                Featured Interview
                <span aria-hidden="true" className="mx-2 text-[#a8a099] dark:text-white/25">
                  ·
                </span>
                {STUDIO_CONFIG.featuredInterview.outlet}
              </p>
              <h3
                className="font-display mt-2 font-semibold tracking-[-0.025em] leading-[1.15] text-[#141210] dark:text-white"
                style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
              >
                {STUDIO_CONFIG.featuredInterview.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-[#57524c] dark:text-[#b2aba4]">
                {STUDIO_CONFIG.featuredInterview.description}
              </p>
            </div>

            <a
              href={STUDIO_CONFIG.featuredInterview.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full border border-black/[0.1] bg-white px-4 py-2 text-xs font-medium text-[#141210] transition-colors hover:border-orange-500/50 hover:text-orange-600 sm:self-auto dark:border-white/[0.12] dark:bg-[#131110] dark:text-white/90 dark:hover:border-orange-400/50 dark:hover:text-orange-300 whitespace-nowrap shrink-0"
            >
              <SocialIcon id="youtube" className="h-3.5 w-3.5" />
              <span>Watch on YouTube</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-black/[0.08] bg-black shadow-sm dark:border-white/[0.1]">
            <div className="relative aspect-video w-full">
              <iframe
                src={STUDIO_CONFIG.featuredInterview.embedUrl}
                title={`${STUDIO_CONFIG.featuredInterview.outlet} interview with ${STUDIO_CONFIG.founder.name}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
