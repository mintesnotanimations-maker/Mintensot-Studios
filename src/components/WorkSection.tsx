import { useState } from 'react';
import { ArrowUpRight, Film } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/studioData';
import { useInView } from '../hooks/useInView';
import { PortfolioArtwork } from './PortfolioArtwork';
import { TikTokShowcase } from './TikTokShowcase';

interface WorkSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | PortfolioCategory>('All');
  const { ref, isVisible } = useInView<HTMLElement>(0.08);

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="work"
      ref={ref}
      aria-labelledby="work-heading"
      className="relative scroll-mt-16 lg:scroll-mt-[72px] border-t border-black/[0.07] bg-[#fafafa] py-24 lg:py-32 dark:border-white/[0.07] dark:bg-[#060609] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div
          className={`flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12 reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Our Work</p>
            <h2
              id="work-heading"
              className="font-display mt-3 font-semibold tracking-[-0.025em] leading-[1.12] text-[#101218] dark:text-white"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
            >
              Featured Shorts &amp; Upcoming Slate.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-[1.65] text-[#4e5362] dark:text-[#a8aab8]">
            Watch our top animated TikTok hits below, or explore what is currently in development at
            the studio.
          </p>
        </div>

        {/* Real viral TikTok shorts showcase */}
        <TikTokShowcase />

        {/* Upcoming slate heading */}
        <div
          className={`flex flex-col justify-between gap-4 md:flex-row md:items-end reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <h3
              className="font-display font-semibold tracking-[-0.025em] leading-[1.15] text-[#101218] dark:text-white"
              style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
            >
              Upcoming Slate &amp; Portfolio Categories.
            </h3>
          </div>

          <p className="max-w-sm text-sm leading-[1.65] text-[#4e5362] dark:text-[#a8aab8]">
            Browse all studio categories below. New releases will be published here as production
            progresses.
          </p>
        </div>

        {/* Interactive category filter controls — all 6 categories preserved */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className={`mt-10 flex flex-wrap items-center gap-2 reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '60ms' }}
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-orange-600 text-white dark:bg-orange-500 dark:text-white'
                    : 'bg-black/[0.05] text-[#4e5362] hover:bg-black/[0.09] hover:text-[#101218] dark:bg-white/[0.06] dark:text-[#b4b5c2] dark:hover:bg-white/[0.12] dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Featured Upcoming Project Card or Clean Empty Category State */}
        <div
          className={`mt-10 reveal-item ${isVisible ? 'is-visible' : ''}`}
          style={{ transitionDelay: '110ms' }}
        >
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group relative grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-black/[0.08] bg-white text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500/45 focus-visible:ring-2 focus-visible:ring-orange-500 lg:grid-cols-12 dark:border-white/[0.1] dark:bg-[#0d0d11] dark:hover:border-orange-400/50 cursor-pointer"
                >
                  {/* Artwork */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0a0807] lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
                    <PortfolioArtwork
                      project={project}
                      imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/25"
                    />
                  </div>

                  {/* Concept Details */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <p className="text-xs font-medium text-orange-600 dark:text-orange-400">
                          <span>{project.category}</span>
                          <span aria-hidden="true" className="mx-2 text-[#9ca0b0] dark:text-white/30">
                            ·
                          </span>
                          <span>{project.statusLabel}</span>
                        </p>

                        <span
                          aria-hidden="true"
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#4e5362] transition-all duration-200 group-hover:border-orange-500 group-hover:bg-orange-600 group-hover:text-white dark:border-white/15 dark:text-white/80 dark:group-hover:border-orange-400 dark:group-hover:bg-orange-500"
                        >
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <h4 className="font-display mt-3 text-2xl font-semibold tracking-tight text-[#101218] dark:text-white sm:text-3xl">
                        {project.title}
                      </h4>

                      <p className="mt-5 text-xs font-medium text-[#686f80] dark:text-[#848698]">
                        Concept
                      </p>

                      <p
                        lang="am"
                        className="mt-2 text-base leading-[1.8] font-medium text-[#1c1b22] dark:text-[#f1f1f4] sm:text-lg"
                      >
                        &ldquo;{project.conceptAmharic || project.summary}&rdquo;
                      </p>

                      {project.englishSummary && (
                        <p className="mt-4 text-sm leading-[1.68] text-[#4e5362] dark:text-[#a8aab8]">
                          {project.englishSummary}
                        </p>
                      )}
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-black/[0.07] pt-5 text-xs text-[#686f80] dark:border-white/[0.08] dark:text-[#848698]">
                      <span>{project.frameLabel}</span>
                      <span className="font-medium text-orange-600 dark:text-orange-400">
                        View Concept Details
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/[0.14] bg-white/70 px-6 py-14 text-center dark:border-white/[0.14] dark:bg-[#0d0d11]/70">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/[0.1] text-orange-600 dark:bg-orange-400/[0.14] dark:text-orange-300">
                <Film className="h-5 w-5" aria-hidden="true" />
              </span>
              <h4 className="font-display mt-4 text-lg font-semibold text-[#101218] dark:text-white">
                {activeCategory} — Coming Soon
              </h4>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4e5362] dark:text-[#a8aab8]">
                No upcoming projects have been added to this category yet. View the upcoming short
                movie currently in development under Short Animations.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-orange-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-orange-700 cursor-pointer"
              >
                Show Upcoming Short Movie
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
