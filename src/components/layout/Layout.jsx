import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import CtaBand from '../ui/CtaBand.jsx';
import WhatsAppFloat from '../ui/WhatsAppFloat.jsx';
import { scrollToSection } from '../../utils/navigation.js';

export default function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigateToSection = useCallback(
    (target) => {
      if (!target) return;
      if (target.startsWith('/')) {
        navigate(target);
        return;
      }
      if (target.startsWith('#')) {
        scrollToSection(target);
      }
    },
    [navigate]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip text-charcoal">
      <Navbar
        activeSection={pathname}
        isMobileOpen={isMobileMenuOpen}
        onMobileOpenChange={setIsMobileMenuOpen}
        onNavigate={navigateToSection}
      />

      <main className="flex-1 pb-24">
        <Outlet context={{ navigateToSection }} />
      </main>

      <CtaBand />
      <Footer />
      <WhatsAppFloat hidden={isMobileMenuOpen} />
    </div>
  );
}
