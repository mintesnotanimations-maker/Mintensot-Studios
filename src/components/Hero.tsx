import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#fffaf5] text-[#14100d] dark:bg-[#050404] dark:text-white pt-24 pb-20 transition-colors duration-200"
    >
      {/* Modern Cinematic Studio Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Tonal base: warm white-orange in light mode, obsidian-warm in dark mode */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_65%_at_50%_-5%,rgba(249,115,22,0.16),rgba(255,237,213,0.42)_45%,rgba(255,250,245,1)_82%)] dark:bg-[radial-gradient(ellipse_90%_65%_at_50%_-5%,rgba(234,88,12,0.22),rgba(28,14,8,0.2)_45%,rgba(5,4,4,1)_82%)]" />

        {/* Architectural perspective dot grid — Light */}
        <div
          className="absolute inset-0 opacity-[0.6] dark:hidden"
          style={{
            backgroundImage:
              'radial-gradient(rgba(234, 88, 12, 0.24) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage:
              'radial-gradient(ellipse 72% 58% at 50% 24%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.28) 55%, transparent 86%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 72% 58% at 50% 24%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.28) 55%, transparent 86%)',
          }}
        />

        {/* Architectural perspective dot grid — Dark */}
        <div
          className="hidden dark:block absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(253, 186, 116, 0.26) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage:
              'radial-gradient(ellipse 72% 58% at 50% 24%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.25) 55%, transparent 86%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 72% 58% at 50% 24%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.25) 55%, transparent 86%)',
          }}
        />

        {/* Sculpted sweeping diagonal aurora light beams — Light (White & Orange) */}
        <div
          className="animate-hero-ribbon-a dark:hidden absolute -top-[22%] left-1/2 h-[34rem] w-[78rem] -translate-x-1/2 -rotate-[14deg] rounded-full blur-[96px] md:h-[38rem] md:w-[96rem]"
          style={{
            background:
              'linear-gradient(90deg, rgba(249, 115, 22, 0) 0%, rgba(249, 115, 22, 0.26) 32%, rgba(251, 146, 60, 0.22) 66%, rgba(253, 186, 116, 0) 100%)',
          }}
        />
        <div
          className="animate-hero-ribbon-b dark:hidden absolute top-[14%] left-1/2 h-[22rem] w-[62rem] -translate-x-1/2 rotate-[9deg] rounded-full blur-[88px] md:h-[26rem] md:w-[78rem]"
          style={{
            background:
              'linear-gradient(90deg, rgba(234, 88, 12, 0) 0%, rgba(251, 146, 60, 0.22) 40%, rgba(245, 158, 11, 0.16) 72%, rgba(249, 115, 22, 0) 100%)',
          }}
        />

        {/* Sculpted sweeping diagonal aurora light beams — Dark (Black, Orange & Warm Amber) */}
        <div
          className="animate-hero-ribbon-a hidden dark:block absolute -top-[22%] left-1/2 h-[34rem] w-[78rem] -translate-x-1/2 -rotate-[14deg] rounded-full blur-[96px] md:h-[38rem] md:w-[96rem]"
          style={{
            background:
              'linear-gradient(90deg, rgba(194, 65, 12, 0) 0%, rgba(234, 88, 12, 0.42) 32%, rgba(249, 115, 22, 0.34) 64%, rgba(245, 158, 11, 0) 100%)',
          }}
        />
        <div
          className="animate-hero-ribbon-b hidden dark:block absolute top-[14%] left-1/2 h-[22rem] w-[62rem] -translate-x-1/2 rotate-[9deg] rounded-full blur-[88px] md:h-[26rem] md:w-[78rem]"
          style={{
            background:
              'linear-gradient(90deg, rgba(180, 83, 9, 0) 0%, rgba(245, 158, 11, 0.26) 40%, rgba(251, 146, 60, 0.22) 72%, rgba(234, 88, 12, 0) 100%)',
          }}
        />

        {/* Subtle kinetic animation timing-arc curves — Light */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-80 dark:hidden"
        >
          <defs>
            <linearGradient id="hero-arc-light-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ea580c" stopOpacity="0" />
              <stop offset="42%" stopColor="#ea580c" stopOpacity="0.28" />
              <stop offset="68%" stopColor="#f97316" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero-arc-light-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
              <stop offset="50%" stopColor="#ea580c" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-120 620 C 260 280, 680 180, 1560 410"
            fill="none"
            stroke="url(#hero-arc-light-1)"
            strokeWidth="1.25"
            className="animate-hero-arc"
          />
          <path
            d="M-80 260 C 360 490, 920 560, 1520 210"
            fill="none"
            stroke="url(#hero-arc-light-2)"
            strokeWidth="1"
            className="animate-hero-arc-slow"
          />
        </svg>

        {/* Subtle kinetic animation timing-arc curves — Dark */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="hidden dark:block absolute inset-0 h-full w-full opacity-70"
        >
          <defs>
            <linearGradient id="hero-arc-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ea580c" stopOpacity="0" />
              <stop offset="42%" stopColor="#fb923c" stopOpacity="0.34" />
              <stop offset="68%" stopColor="#f59e0b" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero-arc-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
              <stop offset="50%" stopColor="#f97316" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#fdba74" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-120 620 C 260 280, 680 180, 1560 410"
            fill="none"
            stroke="url(#hero-arc-1)"
            strokeWidth="1.25"
            className="animate-hero-arc"
          />
          <path
            d="M-80 260 C 360 490, 920 560, 1520 210"
            fill="none"
            stroke="url(#hero-arc-2)"
            strokeWidth="1"
            className="animate-hero-arc-slow"
          />
        </svg>

        {/* Cinematic luminous horizon crest emerging at the bottom */}
        <div className="absolute -bottom-[340px] left-1/2 h-[420px] w-[180vw] min-w-[720px] -translate-x-1/2 rounded-[100%] bg-[#fffaf5] shadow-[0_-1px_0_0_rgba(234,88,12,0.28),0_-18px_72px_-12px_rgba(249,115,22,0.22),0_-48px_130px_-24px_rgba(253,186,116,0.34)] dark:bg-[#050404] dark:shadow-[0_-1px_0_0_rgba(253,186,116,0.45),0_-18px_80px_-10px_rgba(249,115,22,0.38),0_-48px_140px_-24px_rgba(234,88,12,0.3)] sm:-bottom-[460px] sm:h-[580px] sm:w-[160vw] lg:-bottom-[640px] lg:h-[780px] lg:w-[150vw]" />

        {/* Subtle fine cinema grain overlay to eliminate gradient banding */}
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-6 text-sm font-medium tracking-wide text-orange-600 dark:text-orange-300/95">
            {STUDIO_CONFIG.name}
            <span aria-hidden="true" className="mx-2.5 text-[#14100d]/25 dark:text-white/30">
              ·
            </span>
            {STUDIO_CONFIG.location}
            <span aria-hidden="true" className="mx-2.5 text-[#14100d]/25 dark:text-white/30">
              ·
            </span>
            {STUDIO_CONFIG.tagline}
          </p>

          <h1
            className="font-display font-semibold tracking-[-0.035em] leading-[1.04] text-transparent bg-clip-text bg-gradient-to-b from-[#17110d] via-[#2b1a10] to-[#ea580c] dark:from-white dark:via-white dark:to-[#fed7aa]"
            style={{
              fontSize: 'clamp(2.65rem, 6.2vw, 5.35rem)',
              textWrap: 'balance',
            }}
          >
            2D Animation &amp; Visual Storytelling.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-[1.72] text-[#4b433c] dark:text-[#d0cac4] sm:text-lg">
            We bring imagination to life through animation, creative storytelling, and unforgettable
            visual experiences. Welcome to Mintesnot Studios, an independent creative studio from
            Ethiopia.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#work"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-orange-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_32px_rgba(234,88,12,0.28)] transition-all duration-200 hover:bg-orange-700 hover:shadow-[0_14px_38px_rgba(234,88,12,0.38)] dark:bg-white dark:text-[#090705] dark:shadow-[0_8px_36px_rgba(251,146,60,0.24)] dark:hover:bg-orange-50 dark:hover:shadow-[0_12px_44px_rgba(249,115,22,0.34)] whitespace-nowrap"
            >
              Explore Our Work
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#14100d]/15 bg-white/75 px-7 py-3.5 text-sm font-semibold text-[#14100d] backdrop-blur-md transition-all duration-200 hover:border-orange-600/45 hover:bg-white dark:border-white/18 dark:bg-white/[0.045] dark:text-white dark:hover:border-orange-400/40 dark:hover:bg-white/[0.1] whitespace-nowrap"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Subtle animated scroll indicator — desktop only */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden lg:flex absolute bottom-7 left-1/2 z-10 -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium text-[#4b433c]/80 transition-colors hover:text-orange-600 dark:text-white/60 dark:hover:text-orange-300"
      >
        <span>Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#14100d]/25 dark:border-white/25 pt-1.5">
          <span className="animate-scroll-cue block h-1.5 w-1 rounded-full bg-orange-600 dark:bg-orange-400" />
        </span>
        <ArrowDown className="sr-only" aria-hidden="true" />
      </a>
    </section>
  );
}
