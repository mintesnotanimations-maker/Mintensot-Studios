import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';

/** Temporary hero animation GIF — swap this path when uploading the final studio loop. */
const HERO_ANIMATION_GIF = '/assets/aistudio/download__2__2b26967e.gif';

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-white text-[#111111] dark:bg-black dark:text-white pt-24 pb-20 transition-colors duration-200"
    >
      {/* Animated GIF Studio Background with Pure White / Black Theme Scrims */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Full-bleed looping animation GIF */}
        <img
          src={HERO_ANIMATION_GIF}
          alt=""
          decoding="async"
          className="h-full w-full scale-[1.02] object-cover object-[50%_38%] grayscale opacity-[0.86] contrast-[1.06] dark:opacity-[0.76] dark:contrast-[1.1] dark:brightness-[0.95]"
        />

        {/* Light mode: clean white wash so the animation reads clearly */}
        <div className="absolute inset-0 dark:hidden bg-[radial-gradient(ellipse_78%_68%_at_50%_46%,rgba(255,255,255,0.44)_0%,rgba(255,255,255,0.12)_58%,rgba(255,255,255,0.3)_100%)]" />
        <div className="absolute inset-0 dark:hidden bg-gradient-to-b from-white/55 via-transparent to-white/82" />

        {/* Dark mode: clean black scrim so the animation stands out */}
        <div className="hidden dark:block absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_46%,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.18)_58%,rgba(0,0,0,0.6)_100%)]" />
        <div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-black/58 via-transparent to-black/88" />

        {/* Subtle horizon crest matching current theme */}
        <div className="absolute -bottom-[340px] left-1/2 h-[420px] w-[180vw] min-w-[720px] -translate-x-1/2 rounded-[100%] bg-white shadow-[0_-1px_0_0_rgba(0,0,0,0.1),0_-18px_64px_-12px_rgba(255,255,255,0.6)] dark:bg-black dark:shadow-[0_-1px_0_0_rgba(255,255,255,0.22),0_-18px_72px_-12px_rgba(0,0,0,0.75)] sm:-bottom-[460px] sm:h-[580px] sm:w-[160vw] lg:-bottom-[640px] lg:h-[780px] lg:w-[150vw]" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-6 text-sm font-semibold tracking-wide text-orange-700 dark:text-orange-300 [text-shadow:0_1px_12px_rgba(255,250,245,0.9)] dark:[text-shadow:0_2px_16px_rgba(0,0,0,0.85)]">
            {STUDIO_CONFIG.name}
            <span aria-hidden="true" className="mx-2.5 text-[#14100d]/35 dark:text-white/40">
              ·
            </span>
            {STUDIO_CONFIG.location}
            <span aria-hidden="true" className="mx-2.5 text-[#14100d]/35 dark:text-white/40">
              ·
            </span>
            {STUDIO_CONFIG.tagline}
          </p>

          <h1
            className="font-display font-semibold tracking-[-0.035em] leading-[1.04] text-transparent bg-clip-text bg-gradient-to-b from-[#17110d] via-[#2b1a10] to-[#ea580c] dark:from-white dark:via-white dark:to-[#fed7aa] drop-shadow-[0_2px_18px_rgba(255,250,245,0.85)] dark:drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
            style={{
              fontSize: 'clamp(2.65rem, 6.2vw, 5.35rem)',
              textWrap: 'balance',
            }}
          >
            2D Animation &amp; Visual Storytelling.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base font-medium leading-[1.72] text-[#261f1a] dark:text-[#f2ece6] sm:text-lg [text-shadow:0_1px_16px_rgba(255,250,245,0.95)] dark:[text-shadow:0_2px_18px_rgba(0,0,0,0.85)]">
            We bring imagination to life through animation, creative storytelling, and unforgettable
            visual experiences. Welcome to Mintesnot Studios, an independent creative studio from
            Ethiopia.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#work"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-orange-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_32px_rgba(234,88,12,0.34)] transition-all duration-200 hover:bg-orange-700 hover:shadow-[0_14px_38px_rgba(234,88,12,0.44)] dark:bg-white dark:text-[#090705] dark:shadow-[0_8px_36px_rgba(251,146,60,0.28)] dark:hover:bg-orange-50 dark:hover:shadow-[0_12px_44px_rgba(249,115,22,0.38)] whitespace-nowrap"
            >
              Explore Our Work
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#14100d]/20 bg-white/85 px-7 py-3.5 text-sm font-semibold text-[#14100d] backdrop-blur-md transition-all duration-200 hover:border-orange-600/50 hover:bg-white dark:border-white/25 dark:bg-black/40 dark:text-white dark:hover:border-orange-400/55 dark:hover:bg-black/60 whitespace-nowrap"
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
