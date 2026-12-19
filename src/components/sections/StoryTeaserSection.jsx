import homeData from '../../data/home.json';
import SectionHeader from '../ui/SectionHeader.jsx';

export default function StoryTeaserSection() {
  const { storyTeaser } = homeData;

  return (
    <section id="our-story" className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="bg-white border border-border rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_8px_24px_rgba(37,37,37,0.04)]">
          <SectionHeader
            eyebrow={storyTeaser.eyebrow}
            title={storyTeaser.title}
            accent={storyTeaser.accent}
            intro={storyTeaser.intro}
            linkLabel={storyTeaser.linkLabel}
            linkTo={storyTeaser.linkTo}
            align="left"
            className="mb-0"
          />
        </div>
      </div>
    </section>
  );
}
