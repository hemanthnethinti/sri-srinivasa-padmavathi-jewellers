import homeData from '../../data/home.json';
import SectionHeader from '../ui/SectionHeader.jsx';
import SilverImage from '../ui/SilverImage.jsx';

export default function OccasionsSection() {
  const { occasions } = homeData;

  return (
    <section id="occasions" className="py-8 sm:py-12 bg-ivory/60">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={occasions.eyebrow}
          title={occasions.title}
          accent={occasions.accent}
          intro={occasions.intro}
          align="left"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {occasions.tiles.map((tile, index) => (
            <article
              key={tile.title}
              className="bg-white border border-border rounded-2xl p-3 sm:p-4 shadow-[0_6px_18px_rgba(37,37,37,0.04)] flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl mb-3">
                {tile.comingSoon ? (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#f4efe4] via-[#e9dfcb] to-[#d8c59e] text-center px-3">
                    <div>
                      <p className="eyebrow !text-[#8b713c]">SRI SRINIVASA PADMAVATHI</p>
                      <p className="font-display text-2xl sm:text-3xl text-charcoal mt-2">Coming Soon</p>
                      <span className="block w-10 h-0.5 bg-gold mx-auto mt-3" />
                    </div>
                  </div>
                ) : (
                  <SilverImage src={tile.image} alt={tile.imageAlt} width={600} height={450} loading="lazy" className="w-full h-full object-cover object-center" />
                )}
              </div>
              <p className="eyebrow mb-1.5">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="h3-card text-charcoal">
                {tile.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
