import {
  Bone,
  Box,
  Film,
  GitBranch,
  Layers,
  LayoutGrid,
  Megaphone,
  Mountain,
  Music,
  Paintbrush,
  PenTool,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  ANIMATION_TOOLS,
  STUDIO_SERVICES,
  type AnimationToolIconKey,
  type ServiceIconKey,
} from '../data/studioData';
import { useInView } from '../hooks/useInView';

const ICON_MAP: Record<ServiceIconKey, typeof Film> = {
  film: Film,
  'pen-tool': PenTool,
  music: Music,
  megaphone: Megaphone,
  'layout-grid': LayoutGrid,
  mountain: Mountain,
  'git-branch': GitBranch,
  sparkles: Sparkles,
};

const TOOL_ICON_MAP: Record<AnimationToolIconKey, typeof Layers> = {
  layers: Layers,
  bone: Bone,
  paintbrush: Paintbrush,
  box: Box,
  smartphone: Smartphone,
};

export function ServicesSection() {
  const { ref, isVisible } = useInView<HTMLElement>(0.08);

  return (
    <section
      id="services"
      ref={ref}
      aria-labelledby="services-heading"
      className="relative scroll-mt-16 lg:scroll-mt-[72px] border-t border-black/[0.07] bg-[#f4f3f1] py-24 lg:py-32 dark:border-white/[0.07] dark:bg-[#0c0c10] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div
          className={`flex flex-col justify-between gap-6 md:flex-row md:items-end reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Our Services</p>
            <h2
              id="services-heading"
              className="font-display mt-3 font-semibold tracking-[-0.025em] leading-[1.12] text-[#141210] dark:text-white"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
            >
              Crafted Across Every Stage of Animation.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.65] text-[#57524c] dark:text-[#b2aba4]">
            From initial storyboard panels to finished animated frames, every discipline is built
            to serve clarity, character, and emotion.
          </p>
        </div>

        {/* 8-Service Grid */}
        <div
          className={`mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '80ms' }}
        >
          {STUDIO_SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <article
                key={service.id}
                className="group flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/45 dark:border-white/[0.09] dark:bg-[#131110] dark:hover:border-orange-400/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-600/[0.09] text-orange-600 transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white dark:bg-orange-400/[0.12] dark:text-orange-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="tabular-nums text-xs font-medium text-[#68708a] dark:text-[#8288a1]">
                      {service.index}.
                    </span>
                  </div>

                  <h3 className="font-display mt-6 text-lg font-semibold leading-snug tracking-tight text-[#10121a] dark:text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.65] text-[#555c72] dark:text-[#a6acc2]">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Animation Software & Tools */}
        <div
          className={`mt-20 border-t border-black/[0.08] pt-16 dark:border-white/[0.08] reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '140ms' }}
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                Tools &amp; Software
              </p>
              <h3
                className="font-display mt-2 font-semibold tracking-[-0.025em] leading-[1.15] text-[#141210] dark:text-white"
                style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
              >
                Software Behind the Scenes.
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-[1.65] text-[#57524c] dark:text-[#b2aba4]">
              My main workflow runs on Adobe Animate, with Moho for select projects and a few
              trusted tools for sketches, 3D reference, and mobile ideas.
            </p>
          </div>

          {/* Primary & Secondary Row (2 columns) */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ANIMATION_TOOLS.filter((tool) => tool.tier !== 'occasional').map((tool) => {
              const Icon = TOOL_ICON_MAP[tool.icon];
              const isPrimary = tool.tier === 'primary';
              return (
                <article
                  key={tool.id}
                  className={`group flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 ${
                    isPrimary
                      ? 'border-orange-500/40 bg-white shadow-[0_12px_36px_-18px_rgba(234,88,12,0.25)] dark:border-orange-400/45 dark:bg-[#15110e] dark:shadow-[0_14px_40px_-20px_rgba(249,115,22,0.3)]'
                      : 'border-black/[0.08] bg-white hover:border-orange-500/45 dark:border-white/[0.09] dark:bg-[#131110] dark:hover:border-orange-400/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      {tool.logoPath ? (
                        <span
                          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                            tool.logoPadded
                              ? 'bg-white p-1.5 ring-1 ring-black/[0.07] dark:bg-white/95 dark:ring-white/10'
                              : 'shadow-sm'
                          }`}
                        >
                          <img
                            src={tool.logoPath}
                            alt={`${tool.name} logo`}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </span>
                      ) : (
                        <span
                          className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-200 ${
                            isPrimary
                              ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white'
                              : 'bg-orange-600/[0.09] text-orange-600 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white dark:bg-orange-400/[0.12] dark:text-orange-300'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      )}
                      <span
                        className={`text-xs font-medium ${
                          isPrimary
                            ? 'text-orange-600 dark:text-orange-400'
                            : 'text-[#6e675f] dark:text-[#9c948c]'
                        }`}
                      >
                        {tool.usageLabel}
                      </span>
                    </div>

                    <div className="mt-6 flex items-baseline justify-between gap-3">
                      <h4 className="font-display text-xl font-semibold tracking-tight text-[#141210] dark:text-white">
                        {tool.name}
                      </h4>
                      <span className="text-xs text-[#7b756e] dark:text-[#867e76]">
                        {tool.platform}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-[1.65] text-[#57524c] dark:text-[#b2aba4]">
                      {tool.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Occasional Tools Row (3 columns) */}
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {ANIMATION_TOOLS.filter((tool) => tool.tier === 'occasional').map((tool) => {
              const Icon = TOOL_ICON_MAP[tool.icon];
              return (
                <article
                  key={tool.id}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/40 dark:border-white/[0.09] dark:bg-[#131110] dark:hover:border-orange-400/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      {tool.logoPath ? (
                        <span
                          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                            tool.logoPadded
                              ? 'bg-white p-1.5 ring-1 ring-black/[0.07] dark:bg-white/95 dark:ring-white/10'
                              : 'shadow-sm'
                          }`}
                        >
                          <img
                            src={tool.logoPath}
                            alt={`${tool.name} logo`}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </span>
                      ) : (
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-600/[0.08] text-orange-600 transition-colors duration-200 group-hover:bg-orange-600 group-hover:text-white dark:bg-orange-400/[0.1] dark:text-orange-300">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                      )}
                      <span className="text-xs font-medium text-[#6e675f] dark:text-[#9c948c]">
                        {tool.usageLabel}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-3">
                      <h4 className="font-display text-lg font-semibold tracking-tight text-[#141210] dark:text-white">
                        {tool.name}
                      </h4>
                      <span className="text-xs text-[#7b756e] dark:text-[#867e76]">
                        {tool.platform}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-[1.6] text-[#57524c] dark:text-[#b2aba4]">
                      {tool.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
