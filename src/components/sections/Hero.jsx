import { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Phone,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import homeData from '../../data/home.json';
import siteData from '../../data/site.json';
import SilverImage from '../ui/SilverImage.jsx';

const badgeIcons = {
  ShieldCheck,
  Tag,
  HeartHandshake,
};

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const { hero } = homeData;
  const { contact } = siteData;
  const slides = hero.slides;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[current];
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappGreeting
  )}`;

  return (
    <section id="home" className="pt-5 pb-6 sm:pt-7 sm:pb-10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="relative bg-white border border-border rounded-2xl overflow-hidden shadow-[0_12px_34px_rgba(37,37,37,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 lg:order-2 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[480px] bg-cream overflow-hidden">
              <SilverImage
                src={slide.image}
                alt={slide.alt}
                width={1200}
                height={900}
                loading={current === 0 ? 'eager' : 'lazy'}
                className={`w-full h-full object-cover ${slide.objectPosition} transition-all duration-500`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-charcoal/15 to-transparent pointer-events-none" />
              <div className="hidden lg:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
            </div>

            <div className="lg:col-span-6 lg:order-1 px-5 py-6 sm:px-10 sm:py-9 lg:pl-12 lg:pr-8">
              <p className="eyebrow mb-3">{hero.eyebrow}</p>

              <span className="inline-block px-3 py-1 rounded-full bg-gold-soft border border-gold/35 text-charcoal text-[11px] font-semibold mb-4">
                {slide.badge}
              </span>

              <h1 className="h1-hero text-charcoal mb-3.5">
                {slide.heading}
                {slide.accent && (
                  <>
                    <br />
                    <em className="accent">{slide.accent}</em>
                  </>
                )}
              </h1>

              <p className="intro max-w-lg mb-6">
                {slide.description}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-charcoal text-white text-xs sm:text-sm font-semibold rounded-full hover:bg-gold-hover transition-colors shadow-xs"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{hero.callNowLabel}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-ivory text-charcoal border border-border text-xs sm:text-sm font-semibold rounded-full hover:border-gold transition-colors"
                >
                  <span>{hero.whatsappLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap sm:grid sm:grid-cols-3 gap-x-4 gap-y-2 pt-4 border-t border-border text-[11px] sm:text-xs text-stone font-medium">
                {hero.trustBadges.map((badge) => {
                  const Icon = badgeIcons[badge.icon];
                  return (
                    <div key={badge.label} className="flex items-center gap-1.5">
                      {Icon && <Icon className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />}
                      <span>{badge.label}</span>
                    </div>
                  );
                })}
              </div>

              <p className="eyebrow mt-4 pt-3 border-t border-border/70 text-[10px] sm:text-[11px]">
                {hero.bottomStrip}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
            }
            aria-label={hero.prevSlideLabel}
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border border-border text-charcoal items-center justify-center hover:bg-charcoal hover:text-white transition-colors shadow-xs"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
            }
            aria-label={hero.nextSlideLabel}
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border border-border text-charcoal items-center justify-center hover:bg-charcoal hover:text-white transition-colors shadow-xs"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center gap-1.5 pb-4 lg:pb-0 lg:absolute lg:bottom-4 lg:right-8">
            {slides.map((item, idx) => (
              <button
                key={item.badge}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`${hero.slideDotLabel} ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === idx
                    ? 'w-6 bg-gold'
                    : 'w-2 bg-charcoal/25 hover:bg-charcoal/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
