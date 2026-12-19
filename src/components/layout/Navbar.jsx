import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import siteData from '../../data/site.json';
import { scrollToSection } from '../../utils/navigation.js';
import BrandLogo from '../ui/BrandLogo.jsx';

export default function Navbar({
  activeSection = '/',
  isMobileOpen = false,
  onMobileOpenChange,
  onNavigate,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { brand, nav, contact } = siteData;

  const setMobileOpen = useCallback(
    (next) => {
      if (!onMobileOpenChange) return;
      onMobileOpenChange(typeof next === 'function' ? next(isMobileOpen) : next);
    },
    [isMobileOpen, onMobileOpenChange]
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMobileOpen) {
        setMobileOpen(false);
      }
    };
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileOpen, setMobileOpen]);

  const handleNavClick = useCallback(
    (e, href) => {
      e.preventDefault();
      setMobileOpen(false);
      if (onNavigate) {
        onNavigate(href);
      } else {
        scrollToSection(href);
      }
    },
    [onNavigate, setMobileOpen]
  );

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-border ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_16px_rgba(37,37,37,0.06)]'
            : 'bg-white shadow-[0_2px_10px_rgba(37,37,37,0.03)]'
        }`}
      >
        <nav
          aria-label={nav.primaryAriaLabel}
          className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8"
        >
          <div className="flex items-center justify-between h-16 sm:h-[68px] gap-3 lg:gap-5">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="group min-w-0"
              aria-label={`${brand.fullName} — ${brand.homeAriaSuffix}`}
            >
              <BrandLogo />
            </a>

            <div className="hidden lg:flex items-center lg:gap-3.5 xl:gap-6">
              {nav.links.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative py-1.5 text-[13px] xl:text-[13.5px] font-semibold whitespace-nowrap transition-colors duration-200 ${
                        isActive ? 'text-charcoal' : 'text-stone hover:text-charcoal'
                      }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-gold to-[#DEC38A]" />
                    )}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <a
                href={contact.phoneHref}
                className="hidden min-[360px]:inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 xl:px-4 py-1.5 sm:py-2 rounded-full bg-charcoal text-white text-[11px] sm:text-xs font-semibold hover:bg-gold-hover transition-colors whitespace-nowrap shadow-xs"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{nav.callNowLabel}</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden p-2 -mr-1 text-charcoal hover:text-gold-hover transition-colors"
                aria-label={isMobileOpen ? nav.closeMenuLabel : nav.openMenuLabel}
                aria-expanded={isMobileOpen}
              >
                {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isMobileOpen}
      >
        <div
          className="absolute inset-0 bg-charcoal/50 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />

        <aside
          aria-label={nav.mobileAriaLabel}
          className={`absolute top-0 right-0 h-full w-72 max-w-[85vw] sm:w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out flex flex-col ${
            isMobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-border gap-2">
            <BrandLogo compact />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-2 -mr-1 text-stone hover:text-charcoal transition-colors shrink-0"
              aria-label={nav.closeDrawerLabel}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col py-3 overflow-y-auto flex-1">
            {nav.links.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-5 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-gold-hover bg-gold-soft/55 border-l-2 border-gold'
                      : 'text-charcoal hover:text-gold-hover hover:bg-ivory'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="px-5 pt-5 mt-2 border-t border-border">
              <a
                href={contact.phoneHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-xs font-semibold rounded-full bg-charcoal text-white hover:bg-gold-hover transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{nav.callNowLabel}</span>
              </a>
            </div>
          </div>

          <div className="px-5 py-4 border-t border-border text-xs text-stone">
            <p className="font-medium text-charcoal">{brand.fullName}</p>
            <p className="mt-1 leading-relaxed">{contact.address}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
