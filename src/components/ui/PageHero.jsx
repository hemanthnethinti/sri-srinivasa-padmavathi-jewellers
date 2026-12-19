import SilverImage from './SilverImage.jsx';

export default function PageHero({ eyebrow, title, accent, intro, image, imageAlt }) {
  return (
    <section>
      <div className="relative min-h-[280px] sm:min-h-[340px] rounded-b-2xl overflow-hidden bg-charcoal">
        <SilverImage
          src={image}
          alt={imageAlt}
          width={1600}
          height={680}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/65 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent" />
        <div className="relative z-10 min-h-[280px] sm:min-h-[340px] flex flex-col justify-end">
          <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-7 sm:pb-10 lg:pb-14 text-white">
            <p className="eyebrow mb-3 !text-gold">
              {eyebrow}
            </p>
            <h1 className="h1-hero mb-3">
              {title}
              {accent && (
                <>
                  {' '}
                  <em className="accent !text-gold">{accent}</em>
                </>
              )}
            </h1>
            <p className="intro max-w-2xl !text-white/90">
              {intro}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
