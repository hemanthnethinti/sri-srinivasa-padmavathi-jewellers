import SilverImage from '../ui/SilverImage.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import homeData from '../../data/home.json';

export default function CategoryGrid() {
  const { collections } = homeData;

  return (
    <section id="collections" className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={collections.eyebrow}
          title={collections.title}
          accent={collections.accent}
          intro={collections.intro}
          align="left"
          className="mb-7 sm:mb-10"
        />

        <div id="categories" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {collections.cards.map((category, index) => (
            <article
              key={category.title}
              className="group relative rounded-2xl overflow-hidden min-h-[260px] sm:min-h-[310px] lg:min-h-[340px] bg-cream border border-border shadow-[0_8px_22px_rgba(37,37,37,0.04)]"
            >
              {category.comingSoon ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#f4efe4] via-[#e9dfcb] to-[#d8c59e]">
                  <div className="text-center px-5">
                    <span className="eyebrow !text-[#8b713c]">SRI SRINIVASA PADMAVATHI</span>
                    <p className="font-display text-3xl sm:text-4xl text-charcoal mt-3">Coming Soon</p>
                    <span className="block w-12 h-0.5 bg-gold mx-auto mt-4" />
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0">
                  <SilverImage src={category.image} alt={category.imageAlt} width={800} height={600} loading="lazy" className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent" />
                </div>
              )}

              <div className={`absolute inset-x-0 bottom-0 p-4 sm:p-5 ${category.comingSoon ? 'text-charcoal' : 'text-white'}`}>
                <p className="eyebrow mb-2 !text-gold">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="h3-card mb-1">
                  {category.title}
                </h3>
                <p className="body-copy text-white/90">
                  {category.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
