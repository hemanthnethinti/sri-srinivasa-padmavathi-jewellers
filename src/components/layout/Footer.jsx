import { useState } from 'react';
import { Link } from 'react-router-dom';
import siteData from '../../data/site.json';

function SocialIcon({ id, className }) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'x':
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'youtube':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6z" />
        </svg>
      );
  }
}

export default function Footer() {
  const [socialNote, setSocialNote] = useState('');
  const footer = siteData.footer;
  const contact = siteData.contact;

  const showSocialNote = (channel) => {
    setSocialNote(
      footer.social.noteTemplate
        .replace('{label}', channel.label)
        .replace('{handle}', channel.handle)
    );
  };

  return (
    <footer id="site-footer" className="bg-charcoal text-ivory">
      <div>
        <div className="footer-main mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div>
            <div className="mb-3.5 flex items-center gap-2.5">
              <span className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-gold/60 bg-[#2A1D18] shadow-xs">
                <img
                  src={footer.brand.monogramImage}
                  alt={footer.brand.monogramAlt}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex min-w-0 flex-col leading-none">
                <span className="eyebrow text-[9px] !text-gold">{footer.brand.topLine}</span>
                <span className="brand-wordmark mt-1 whitespace-nowrap text-[14px] tracking-wide text-white">
                  {footer.brand.mainLine}
                </span>
              </span>
            </div>
            <p className="body-copy mb-5 max-w-xs text-ivory/80">{footer.brand.blurb}</p>
            <div className="flex flex-wrap gap-2">
              {footer.social.channels.map((channel) => {
                const className =
                  'flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-ivory/85 transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';
                return channel.href ? (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                    aria-label={channel.label}
                    title={channel.label}
                  >
                    <SocialIcon id={channel.id} className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => showSocialNote(channel)}
                    className={className}
                    aria-label={channel.label}
                    title={channel.label}
                  >
                    <SocialIcon id={channel.id} className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
            {socialNote && <p className="mt-2.5 text-xs text-gold" aria-live="polite">{socialNote}</p>}
          </div>

          {Object.entries(footer.columns).filter(([key]) => key !== 'getInTouch').map(([key, column]) => (
            <div key={key}>
              <h2 className="eyebrow mb-3.5 !text-gold">{column.title}</h2>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {column.links.map((link) => (
                  <li key={link.to + link.label}>
                    <Link
                      to={link.to}
                      className="text-ivory/85 transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="eyebrow mb-3.5 !text-gold">{footer.columns.getInTouch.title}</h2>
            <ul className="space-y-2.5 text-xs text-ivory/85 sm:text-sm">
              <li>
                <a
                  href={contact.phoneHref}
                  className="transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {contact.email}
                </a>
              </li>
              <li className="leading-relaxed text-ivory/75">{contact.address}</li>
              <li>
                <a
                  href={contact.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-gold underline-offset-4 transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {contact.directionsLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom mx-auto grid max-w-7xl grid-cols-1 items-center justify-items-center gap-3 px-3 text-center text-xs text-ivory/75 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:justify-items-stretch lg:gap-0 lg:px-8 lg:text-left">
        <p className="sm:whitespace-nowrap lg:col-start-1 lg:row-start-1 lg:justify-self-start">
          {footer.bottomBar.copyright}
        </p>
        <div className="flex items-center gap-1 lg:col-start-2 lg:row-start-1 lg:justify-self-center">
          <span className="hidden text-ivory/50 lg:inline" aria-hidden="true">·</span>
          <p className="whitespace-nowrap">
            {footer.bottomBar.poweredBy.label}{' '}
            <a
              href={footer.bottomBar.poweredBy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline hover:underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {footer.bottomBar.poweredBy.name}
            </a>
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:col-start-3 lg:row-start-1 lg:justify-self-end"
        >
          {footer.bottomBar.backToTop}
        </button>
      </div>
    </footer>
  );
}
