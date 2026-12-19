import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react';
import homeData from '../../data/home.json';
import siteData from '../../data/site.json';
import SectionHeader from '../ui/SectionHeader.jsx';

export default function VisitStoreSection() {
  const { visitUs } = homeData;
  const { contact } = siteData;

  return (
    <section id="visit-us" className="py-8 sm:py-12 pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={visitUs.eyebrow}
          title={visitUs.title}
          accent={visitUs.accent}
          intro={visitUs.intro}
          align="left"
        />

        <div className="bg-white border border-border rounded-2xl p-5 sm:p-8 shadow-[0_8px_22px_rgba(37,37,37,0.04)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="eyebrow mb-2">{visitUs.addressLabel}</p>
                <p className="flex items-start gap-2.5 text-sm sm:text-base text-charcoal leading-relaxed">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <span>{contact.address}</span>
                </p>
              </div>

              <div>
                <p className="eyebrow mb-2">{visitUs.phoneLabel}</p>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-charcoal hover:text-gold-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span>{contact.phone}</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={contact.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-charcoal text-white text-xs sm:text-sm font-semibold rounded-full hover:bg-gold-hover transition-colors shadow-xs"
                >
                  <span>{visitUs.directionsLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-ivory text-charcoal border border-border text-xs sm:text-sm font-semibold rounded-full hover:border-gold transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{visitUs.callNowLabel}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-ivory/80 border border-border rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock3 className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <h3 className="eyebrow">{visitUs.hoursLabel}</h3>
              </div>
              <div className="space-y-2.5 text-xs sm:text-sm">
                {contact.hours.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <span className="text-stone">{entry.days}</span>
                    <span className="text-charcoal font-medium">{entry.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
