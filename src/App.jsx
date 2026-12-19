import { Navigate, Route, Routes, Link, useOutletContext } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Hero from './components/sections/Hero.jsx';
import CategoryGrid from './components/sections/CategoryGrid.jsx';
import TrustBar from './components/sections/TrustBar.jsx';
import OccasionsSection from './components/sections/OccasionsSection.jsx';
import StoryTeaserSection from './components/sections/StoryTeaserSection.jsx';
import VisitStoreSection from './components/sections/VisitStoreSection.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import siteData from './data/site.json';

function HomeRoute() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <TrustBar />
      <OccasionsSection />
      <StoryTeaserSection />
      <VisitStoreSection />
    </>
  );
}

function AboutRoute() {
  const { navigateToSection } = useOutletContext();
  return <AboutPage onNavigate={navigateToSection} />;
}

function NotFoundRoute() {
  const { notFound } = siteData;
  return (
    <section className="mx-auto flex min-h-[40vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="eyebrow mb-2">{notFound.eyebrow}</p>
      <h1 className="h2-section mb-5 text-charcoal">{notFound.heading}</h1>
      <Link
        to="/"
        className="rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
      >
        {notFound.linkLabel}
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/categories" element={<Navigate to="/" replace />} />
        <Route path="/catalogue" element={<Navigate to="/" replace />} />
        <Route path="/wishlist" element={<Navigate to="/" replace />} />
        <Route path="/craftsmanship" element={<Navigate to="/" replace />} />
        <Route path="/boutique" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<AboutRoute />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundRoute />} />
      </Route>
    </Routes>
  );
}
