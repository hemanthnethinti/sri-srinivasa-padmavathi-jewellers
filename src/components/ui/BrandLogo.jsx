import siteData from '../../data/site.json';
import { handleImageError } from '../../utils/media.js';

/**
 * Reusable brand monogram badge paired with the Sri Srinivasa Padmavathi Jewellers wordmark.
 * Supports light (header/drawer) and dark (footer) surfaces.
 */
export default function BrandLogo({ variant = 'light', compact = false }) {
  const isDark = variant === 'dark';
  const brand = siteData.brand;

  return (
    <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
      <span
        className={`shrink-0 rounded-xl overflow-hidden border shadow-xs transition-transform duration-200 group-hover:scale-[1.03] ${
          compact ? 'w-9 h-9' : 'w-10 h-10 sm:w-11 sm:h-11'
        } ${isDark ? 'border-gold/60 bg-[#2A1D18]' : 'border-gold/55 bg-[#2A1D18]'}`}
      >
        <img
          src={brand.monogramImage}
          alt={brand.monogramAlt}
          onError={handleImageError}
          className="w-full h-full object-cover"
        />
      </span>

      <div className="flex flex-col leading-none min-w-0">
        <span
          className={`text-[9px] sm:text-[10px] font-bold tracking-[0.18em] uppercase ${
            isDark ? 'text-gold' : 'text-gold-hover'
          }`}
        >
          {brand.topLine}
        </span>
        <span
          className={`brand-wordmark tracking-wide whitespace-nowrap mt-0.5 ${
            compact ? 'text-sm' : 'text-[13.5px] sm:text-[15px] xl:text-[17px]'
          } ${isDark ? 'text-white' : 'text-charcoal'}`}
        >
          {brand.mainLine}
        </span>
        {isDark && (
          <span className="text-[10px] tracking-[0.18em] uppercase text-ivory/75 mt-1">
            {brand.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
