import { ArrowRight, ArrowUpRight } from 'lucide-react';
import aboutData from '../data/about.json';
import siteData from '../data/site.json';
import PageHero from '../components/ui/PageHero.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import SilverImage from '../components/ui/SilverImage.jsx';

export default function AboutPage({ onNavigate }) {
  const { hero, aboutBlock, highlights, whyChoose } = aboutData;

  const handlePageLink = (event, path) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        accent={hero.accent}
        intro={hero.intro}
        image={hero.image}
        imageAlt={hero.imageAlt}
      />

      <section aria-labelledby="about-story-heading" className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <figure className="bg-white border border-border rounded-2xl p-3 sm:p-4 shadow-[0_8px_24px_rgba(37,37,37,0.05)]">
              <div className="aspect-square w-full lg:max-w-[560px] lg:max-h-[560px] lg:mx-auto overflow-hidden rounded-xl bg-ivory">
                <SilverImage
                  src={aboutBlock.image}
                  alt={aboutBlock.imageAlt}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="eyebrow px-1 pt-3">
                {aboutBlock.caption}
              </figcaption>
            </figure>

            <div className="py-1 sm:py-3">
              <p className="eyebrow mb-2">
                {aboutBlock.eyebrow}
              </p>
              <h2 id="about-story-heading" className="h2-section text-charcoal mb-5">
                {aboutBlock.title}
              </h2>
              <div className="space-y-4 mb-6">
                {aboutBlock.paragraphs.map((paragraph) => (
                  <p key={paragraph.text} className="body-copy text-stone">
                    {paragraph.text}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {aboutBlock.links.map((link) => {
                  const href = link.external ? siteData.contact[link.hrefKey] : link.to;
                  const className =
                    link.style === 'primary'
                      ? 'inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal hover:text-gold-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold transition-colors'
                      : 'inline-flex items-center gap-1.5 text-sm font-medium text-stone underline underline-offset-4 decoration-gold hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold transition-colors';

                  return (
                    <a
                      key={link.label}
                      href={href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      onClick={link.external ? undefined : (event) => handlePageLink(event, link.to)}
                      className={className}
                    >
                      {link.label}
                      {link.style === 'primary' ? (
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 sm:mt-10">
            {highlights.map((highlight) => (
              <article
                key={highlight.label}
                className="bg-ivory/80 border border-border rounded-xl px-4 py-4 sm:px-5 sm:py-5"
              >
                <p className="eyebrow mb-1.5">
                  {highlight.label}
                </p>
                <p className="body-copy text-charcoal font-medium">
                  {highlight.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="why-choose-heading" className="py-10 sm:py-14 bg-ivory/60">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={whyChoose.eyebrow}
            title={whyChoose.title}
            accent={whyChoose.accent}
            intro={whyChoose.intro}
            align="left"
            className="mb-7 sm:mb-9"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {whyChoose.cards.map((card, index) => (
              <article
                key={card.title}
                className="bg-white border border-border rounded-2xl p-5 sm:p-6 shadow-[0_6px_18px_rgba(37,37,37,0.04)]"
              >
                <p className="eyebrow mb-3">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="h3-card text-charcoal mb-2">
                  {card.title}
                </h3>
                <p className="body-copy text-stone">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
