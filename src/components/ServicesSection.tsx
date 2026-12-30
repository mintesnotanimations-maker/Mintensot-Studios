import {
  Film,
  GitBranch,
  LayoutGrid,
  Megaphone,
  Mountain,
  Music,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { STUDIO_SERVICES, type ServiceIconKey } from '../data/studioData';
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
      </div>
    </section>
  );
}
