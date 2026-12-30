import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';
import { useInView } from '../hooks/useInView';
import { SocialIcon } from './SocialIcons';

export function ContactSection() {
  const { ref, isVisible } = useInView<HTMLElement>(0.1);

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className="relative scroll-mt-16 lg:scroll-mt-[72px] border-t border-black/[0.07] bg-[#fafafa] py-24 lg:py-32 dark:border-white/[0.07] dark:bg-[#060609] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div
          className={`flex flex-col justify-between gap-6 md:flex-row md:items-end reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Contact</p>
            <h2
              id="contact-heading"
              className="font-display mt-3 font-semibold tracking-[-0.025em] leading-[1.12] text-[#101218] dark:text-white"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
            >
              Let&apos;s Create Something Together.
            </h2>
          </div>

          <p className="max-w-md text-[15.5px] leading-[1.7] text-[#4e5362] dark:text-[#b4b5c2]">
            Have a story, an idea, or a project in mind? Reach out directly by email, phone, or on
            social media.
          </p>
        </div>

        {/* Direct Contact Channels */}
        <div
          className={`mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '80ms' }}
        >
          {/* Email */}
          <a
            href={`mailto:${STUDIO_CONFIG.contactEmail}`}
            className="group flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/45 dark:border-white/[0.09] dark:bg-[#0d0d11] dark:hover:border-orange-400/45"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/[0.1] text-orange-600 transition-colors duration-200 group-hover:bg-orange-600 group-hover:text-white dark:bg-orange-400/[0.14] dark:text-orange-300 dark:group-hover:bg-orange-500 dark:group-hover:text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-[#848698] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600 dark:group-hover:text-orange-400"
                aria-hidden="true"
              />
            </div>

            <div className="mt-8">
              <p className="text-xs font-medium text-[#686f80] dark:text-[#848698]">
                Direct Email
                {STUDIO_CONFIG.isEmailPlaceholder ? ' (Placeholder)' : ''}
              </p>
              <p className="font-display mt-1.5 text-lg font-semibold tracking-tight text-[#101218] dark:text-white break-all">
                {STUDIO_CONFIG.contactEmail}
              </p>
            </div>
          </a>

          {/* Phone */}
          <a
            href={`tel:${STUDIO_CONFIG.contactPhone}`}
            className="group flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/45 dark:border-white/[0.09] dark:bg-[#0d0d11] dark:hover:border-orange-400/45"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/[0.1] text-orange-600 transition-colors duration-200 group-hover:bg-orange-600 group-hover:text-white dark:bg-orange-400/[0.14] dark:text-orange-300 dark:group-hover:bg-orange-500 dark:group-hover:text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-[#848698] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600 dark:group-hover:text-orange-400"
                aria-hidden="true"
              />
            </div>

            <div className="mt-8">
              <p className="text-xs font-medium text-[#686f80] dark:text-[#848698]">Phone</p>
              <p className="font-display mt-1.5 tabular-nums text-lg font-semibold tracking-tight text-[#101218] dark:text-white">
                {STUDIO_CONFIG.contactPhone}
              </p>
            </div>
          </a>

          {/* Location */}
          <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 dark:border-white/[0.09] dark:bg-[#0d0d11]">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/[0.1] text-orange-600 dark:bg-orange-400/[0.14] dark:text-orange-300">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-8">
              <p className="text-xs font-medium text-[#686f80] dark:text-[#848698]">Studio</p>
              <p className="font-display mt-1.5 text-lg font-semibold tracking-tight text-[#101218] dark:text-white">
                {STUDIO_CONFIG.name} · {STUDIO_CONFIG.location}
              </p>
            </div>
          </div>
        </div>

        {/* Social Media Channels */}
        <div
          className={`mt-10 flex flex-col gap-4 border-t border-black/[0.08] pt-8 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.08] reveal-item ${
            isVisible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '130ms' }}
        >
          <p className="text-sm font-medium text-[#4e5362] dark:text-[#b4b5c2]">
            Connect on social media
          </p>

          <div className="flex flex-wrap gap-3">
            {STUDIO_CONFIG.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/[0.1] bg-white px-5 py-2.5 text-sm font-medium text-[#101218] transition-colors hover:border-orange-500/50 hover:text-orange-600 dark:border-white/[0.12] dark:bg-[#0d0d11] dark:text-white/90 dark:hover:border-orange-400/50 dark:hover:text-orange-300 whitespace-nowrap"
              >
                <SocialIcon id={social.id} className="h-4 w-4" />
                <span>{social.label}</span>
                <span className="text-xs text-[#848698]">{social.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
