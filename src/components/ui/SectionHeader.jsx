import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SectionHeader({
  eyebrow,
  title,
  accent,
  intro,
  description,
  linkLabel,
  linkTo,
  align = 'center',
  className = 'mb-7 sm:mb-9',
  children,
}) {
  const alignment = align === 'left' ? 'text-left mx-0' : 'text-center mx-auto';
  const introText = intro || description;

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="h2-section text-charcoal mb-2">
        {title}
        {accent && (
          <>
            <br />
            <em className="accent">{accent}</em>
          </>
        )}
      </h2>
      {introText && (
        <p className="intro mb-3">{introText}</p>
      )}
      <span className="section-accent-bar" />
      {linkLabel && linkTo && (
        <Link
          to={linkTo}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-charcoal underline decoration-gold underline-offset-4 transition-colors hover:text-gold-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          {linkLabel}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
      {children}
    </div>
  );
}
