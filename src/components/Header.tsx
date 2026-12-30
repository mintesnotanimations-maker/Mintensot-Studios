import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';
import type { Theme } from '../hooks/useTheme';
import { SocialIcon } from './SocialIcons';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'founder', label: 'Founder', href: '#founder' },
];

const MOBILE_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  ...NAV_ITEMS,
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Header({ theme, onToggleTheme, activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const openButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isSwipingRef = useRef(false);
  const wasOpenRef = useRef(false);

  const unlockScroll = () => {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  // Lock page scroll while drawer is open and manage focus cleanly.
  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus({ preventScroll: true });
      }, 60);
      return () => {
        window.clearTimeout(timer);
        unlockScroll();
      };
    }

    unlockScroll();
    setDragOffset(0);
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      openButtonRef.current?.focus({ preventScroll: true });
    }
  }, [mobileOpen]);

  // Close drawer automatically if resized up to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Ensure smooth anchor scrolling after closing the drawer and unlocking scroll immediately.
  const handleMobileNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) {
      setMobileOpen(false);
      return;
    }

    e.preventDefault();
    const targetId = href.slice(1);
    const targetEl = document.getElementById(targetId);

    // Release scroll lock synchronously so mobile browsers don't cancel smooth scrolling.
    unlockScroll();
    wasOpenRef.current = false;
    setDragOffset(0);
    setMobileOpen(false);

    if (targetEl) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.requestAnimationFrame(() => {
        targetEl.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        window.history.replaceState(null, '', href);
      });
    }
  };

  // Native-feeling right-swipe-to-close gesture on the drawer panel.
  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    isSwipingRef.current = false;
  };

  const handleTouchMove = (e: TouchEvent<HTMLElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;

    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    // Only treat gesture as horizontal swipe when horizontal motion clearly dominates vertical scroll.
    if (!isSwipingRef.current) {
      if (Math.abs(deltaX) > 10 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4 && deltaX > 0) {
        isSwipingRef.current = true;
      } else if (Math.abs(deltaY) > 10) {
        touchStartRef.current = null;
        return;
      }
    }

    if (isSwipingRef.current && deltaX > 0) {
      setDragOffset(Math.min(deltaX, 340));
    }
  };

  const handleTouchEnd = () => {
    if (isSwipingRef.current && dragOffset > 72) {
      setMobileOpen(false);
    }
    setDragOffset(0);
    touchStartRef.current = null;
    isSwipingRef.current = false;
  };

  const overHero = !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
          overHero
            ? 'bg-transparent border-b border-black/[0.06] text-[#0c1224] dark:border-white/[0.06] dark:text-white'
            : 'bg-[#f7f8fc]/92 dark:bg-[#060609]/88 backdrop-blur-md border-b border-black/[0.08] dark:border-white/[0.09] text-[#10121a] dark:text-[#f5f6fa]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6 lg:h-[72px] lg:px-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#home"
            className={`font-display text-base sm:text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 ${
              overHero ? 'text-[#0c1224] dark:text-white' : 'text-[#10121a] dark:text-white'
            }`}
          >
            {STUDIO_CONFIG.name}
          </a>

          {/* Zone 2: Clean single-line desktop navigation links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    overHero
                      ? isActive
                        ? 'text-[#0c1224] dark:text-white'
                        : 'text-[#3d465f] hover:text-[#0c1224] dark:text-white/75 dark:hover:text-white'
                      : isActive
                        ? 'text-[#10121a] dark:text-white'
                        : 'text-[#4e556b] hover:text-[#10121a] dark:text-[#b1b6ca] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left rounded-full transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    } bg-orange-600 dark:bg-orange-400`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + compact theme switch + mobile trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`inline-flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-full border transition-colors cursor-pointer whitespace-nowrap shrink-0 touch-manipulation ${
                overHero
                  ? 'border-black/10 text-[#1e293b] hover:bg-black/[0.05] active:bg-black/[0.09] dark:border-white/15 dark:text-white/85 dark:hover:bg-white/10 dark:active:bg-white/15 dark:hover:text-white'
                  : 'border-black/10 text-[#33384a] hover:bg-black/[0.05] active:bg-black/[0.09] dark:border-white/12 dark:text-[#c7cce0] dark:hover:bg-white/[0.08] dark:active:bg-white/[0.14]'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <a
              href="#contact"
              className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                overHero
                  ? 'bg-orange-600 text-white hover:bg-orange-700 dark:bg-white dark:text-[#0b0a09] dark:hover:bg-orange-50'
                  : 'bg-[#141210] text-white hover:bg-[#2a2520] dark:bg-white dark:text-[#0b0a09] dark:hover:bg-orange-50'
              }`}
            >
              Get In Touch
            </a>

            <button
              ref={openButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border md:hidden transition-colors cursor-pointer shrink-0 touch-manipulation ${
                overHero
                  ? 'border-black/10 text-[#0c1224] hover:bg-black/[0.05] active:bg-black/[0.09] dark:border-white/15 dark:text-white dark:hover:bg-white/10 dark:active:bg-white/15'
                  : 'border-black/10 text-[#10121a] hover:bg-black/[0.05] active:bg-black/[0.09] dark:border-white/12 dark:text-white dark:hover:bg-white/[0.08] dark:active:bg-white/[0.14]'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Sidebar — sibling outside <header> so backdrop-filter never clips fixed positioning */}
      <div
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 md:hidden transition-[opacity,visibility] duration-300 ${
          mobileOpen
            ? 'visible pointer-events-auto opacity-100'
            : 'invisible pointer-events-none opacity-0'
        }`}
      >
        {/* Dark scrim backdrop — touch-none prevents scroll bleed on iOS/Android */}
        <div
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
          className="absolute inset-0 bg-black/60 backdrop-blur-[2px] touch-none"
        />

        {/* Slide-in Sidebar Panel with safe-area padding & swipe-right-to-close */}
        <aside
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          style={
            mobileOpen && dragOffset > 0
              ? { transform: `translate3d(${dragOffset}px, 0, 0)`, transition: 'none' }
              : undefined
          }
          className={`absolute top-0 right-0 bottom-0 flex h-[100dvh] w-[min(86vw,340px)] flex-col overflow-y-auto overscroll-contain border-l border-black/[0.08] bg-[#f7f8fc] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-[#10121a] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform dark:border-white/[0.1] dark:bg-[#090a10] dark:text-[#f5f6fa] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Sidebar Header */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-black/[0.07] px-5 sm:px-6 dark:border-white/[0.08]">
            <a
              href="#home"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={(e) => handleMobileNavClick(e, '#home')}
              className="font-display text-base font-semibold tracking-tight text-[#10121a] dark:text-white touch-manipulation"
            >
              {STUDIO_CONFIG.name}
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-[#10121a] transition-colors hover:bg-black/[0.05] active:bg-black/[0.09] dark:border-white/15 dark:text-white dark:hover:bg-white/[0.08] dark:active:bg-white/[0.14] cursor-pointer touch-manipulation"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Sidebar Nav Links */}
          <nav aria-label="Mobile navigation links" className="flex flex-1 flex-col px-5 py-4 sm:px-6 sm:py-6">
            <div className="flex flex-col">
              {MOBILE_NAV_ITEMS.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleMobileNavClick(e, item.href)}
                    className={`group flex min-h-[56px] items-center justify-between rounded-lg border-b border-black/[0.06] px-1 py-3 transition-colors active:bg-black/[0.04] dark:border-white/[0.07] dark:active:bg-white/[0.05] touch-manipulation ${
                      isActive
                        ? 'text-orange-600 dark:text-orange-400'
                        : 'text-[#141210] hover:text-orange-600 dark:text-white dark:hover:text-orange-400'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="tabular-nums text-xs font-medium text-[#7b756e] dark:text-[#7c756d]">
                        0{index + 1}.
                      </span>
                      <span className="font-display text-2xl font-medium tracking-tight">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isActive
                          ? 'text-orange-600 dark:text-orange-400'
                          : 'text-[#a39c94] dark:text-white/35'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            {/* Theme toggle row inside sidebar — full row tappable */}
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="mt-6 flex min-h-[52px] w-full items-center justify-between rounded-xl border border-black/[0.08] bg-white px-4 py-3 text-left transition-colors active:bg-black/[0.03] dark:border-white/[0.09] dark:bg-white/[0.03] dark:active:bg-white/[0.06] cursor-pointer touch-manipulation"
            >
              <span className="text-sm font-medium text-[#33384a] dark:text-[#c7cce0]">
                {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#10121a] dark:border-white/15 dark:text-white">
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>
          </nav>

          {/* Sidebar Footer */}
          <div className="shrink-0 space-y-5 border-t border-black/[0.07] px-5 py-5 sm:px-6 sm:py-6 dark:border-white/[0.08]">
            <a
              href="#contact"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={(e) => handleMobileNavClick(e, '#contact')}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-3 text-sm font-semibold text-white transition-all active:scale-[0.98] hover:opacity-95 touch-manipulation"
            >
              Get In Touch
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                {STUDIO_CONFIG.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={mobileOpen ? 0 : -1}
                    aria-label={`${social.label} (${social.handle})`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#57524c] transition-colors hover:border-orange-500/45 hover:text-orange-600 active:bg-black/[0.05] dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-[#b2aba4] dark:hover:border-orange-400/45 dark:hover:text-orange-300 dark:active:bg-white/[0.08] touch-manipulation"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
              <p className="text-xs text-[#68708a] dark:text-[#8288a1]">
                {STUDIO_CONFIG.tagline} · {STUDIO_CONFIG.location}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
