const assetImages = import.meta.glob('/src/assets/images/**/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
  import: 'default',
});

export const SILVER_PLACEHOLDER_CLASS =
  'bg-gradient-to-br from-[#F3F4F6] via-[#E5E7EB] to-[#D1D5DB]';

/**
 * Resolve an asset path from src/assets/images or return a public/external URL.
 * Returns null if a src/assets/images path does not exist on disk yet.
 * @param {string | undefined} path
 * @returns {string | null}
 */
export function resolveImageAsset(path) {
  if (!path) return null;
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized.startsWith('/src/assets/images/')) {
    return assetImages[normalized] || null;
  }
  return path;
}

/**
 * Hide broken brand monogram images cleanly rather than showing a broken icon.
 * @param {React.SyntheticEvent<HTMLImageElement>} event
 */
export function handleImageError(event) {
  const img = event.currentTarget;
  img.onerror = null;
  img.style.display = 'none';
}
