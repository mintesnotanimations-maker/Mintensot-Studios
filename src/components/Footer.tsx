import { STUDIO_CONFIG } from '../data/studioData';
import { SocialIcon } from './SocialIcons';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Founder', href: '#founder' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-black/[0.08] bg-[#f4f3f1] py-14 dark:border-white/[0.08] dark:bg-[#070606] transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          {/* Studio identity */}
          <div>
            <a
              href="#home"
              className="font-display text-xl font-semibold tracking-tight text-[#10121a] dark:text-white"
            >
              {STUDIO_CONFIG.name}
            </a>
            <p className="mt-2 text-sm text-[#4e556b] dark:text-[#a6acc2]">
              {STUDIO_CONFIG.tagline}
            </p>
            <p className="mt-1 text-xs text-[#68708a] dark:text-[#8288a1]">
              {STUDIO_CONFIG.location} · {STUDIO_CONFIG.domainLabel} ·{' '}
              <a
                href={`tel:${STUDIO_CONFIG.contactPhone}`}
                className="tabular-nums transition-colors hover:text-orange-600 dark:hover:text-orange-400"
              >
                {STUDIO_CONFIG.contactPhone}
              </a>
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#4e556b] transition-colors hover:text-[#10121a] dark:text-[#a6acc2] dark:hover:text-white whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social links */}
          <div className="flex items-center gap-2.5">
            {STUDIO_CONFIG.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (${social.handle})`}
                title={`${social.label} (${social.handle})`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.1] bg-white text-[#3b3632] transition-colors hover:border-orange-500/50 hover:text-orange-600 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-[#b2aba4] dark:hover:border-orange-400/50 dark:hover:text-orange-300"
              >
                <SocialIcon id={social.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-black/[0.07] pt-7 text-xs text-[#68708a] sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.07] dark:text-[#8288a1]">
          <p>
            &copy; {STUDIO_CONFIG.year} {STUDIO_CONFIG.name}. All rights reserved.
          </p>
          <p>2D Animation, Film &amp; Visual Storytelling · {STUDIO_CONFIG.location}</p>
        </div>
      </div>
    </footer>
  );
}
