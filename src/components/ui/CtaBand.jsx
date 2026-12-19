import { ArrowUpRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import ctaData from '../../data/cta.json';
import siteData from '../../data/site.json';

export default function CtaBand() {
  const { pathname } = useLocation();
  const pagePath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const page = ctaData.pages[pagePath] || ctaData.default;
  const message = siteData.contact.whatsappGreeting || ctaData.default.whatsappMessage;
  const whatsappUrl = `https://wa.me/${siteData.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  const heading = page.heading || ctaData.default.heading;
  const accent = page.accent ?? ctaData.default.accent;

  return (
    <section className="cta-band relative isolate overflow-hidden border-b border-white/15 bg-charcoal text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_88%_18%,rgba(197,160,89,0.17),transparent_44%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 bg-[linear-gradient(115deg,transparent_0%,rgba(197,160,89,0.06)_48%,transparent_62%)]"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-end gap-x-7 gap-y-4 px-3 py-10 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-8 lg:py-16">
        <div className="min-w-0 lg:col-span-2">
          <p className="eyebrow mb-3 !text-gold">{ctaData.default.eyebrow}</p>
          <h2 className="h1-hero max-w-[28ch] text-[clamp(1.2rem,5.5vw,2.5rem)] text-balance text-white lg:text-[clamp(2.8rem,4vw,4rem)]">
            {heading}
            {accent && (
              <>
                {' '}
                <span className="accent !text-gold">{accent}</span>
              </>
            )}
          </h2>
        </div>
        <p className="intro max-w-2xl !text-white/85">{ctaData.default.intro}</p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:w-auto lg:justify-self-end"
        >
          {ctaData.default.buttonLabel}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
