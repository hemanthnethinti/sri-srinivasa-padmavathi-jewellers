import { Shield, Gem, Sparkles, Users } from 'lucide-react';
import homeData from '../../data/home.json';
import SectionHeader from '../ui/SectionHeader.jsx';

const iconMap = {
  Shield,
  Gem,
  Sparkles,
  Users,
};

export default function TrustBar() {
  const { whyChoose } = homeData;

  return (
    <section aria-labelledby="why-choose-home-heading" className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={whyChoose.eyebrow}
          title={whyChoose.title}
          accent={whyChoose.accent}
          intro={whyChoose.intro}
          align="left"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {whyChoose.cards.map((card, index) => {
            const IconComponent = iconMap[card.icon];
            return (
              <article
                key={card.title}
                className="bg-gradient-to-br from-white via-white to-ivory border border-border rounded-2xl p-4 sm:p-6 shadow-[0_8px_22px_rgba(37,37,37,0.04)] flex flex-col items-start"
              >
                <div className="w-full flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-gold to-gold-hover text-white flex items-center justify-center shadow-[0_6px_14px_rgba(197,160,89,0.28)]">
                    {IconComponent && <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} aria-hidden="true" />}
                  </div>
                  <span className="eyebrow">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="h3-card text-charcoal mb-1.5">
                  {card.title}
                </h3>
                <p className="body-copy text-stone">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
