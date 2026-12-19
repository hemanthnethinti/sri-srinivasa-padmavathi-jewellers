import { useEffect, useState } from 'react';
import { resolveImageAsset, SILVER_PLACEHOLDER_CLASS } from '../../utils/media.js';

/**
 * Renders an image from src/assets/images (or URL) and falls back to a CSS
 * silver-grey gradient placeholder when the file does not exist or fails to load.
 */
export default function SilverImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  width,
  height,
}) {
  const resolvedSrc = resolveImageAsset(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!resolvedSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${SILVER_PLACEHOLDER_CLASS} ${className}`}
      />
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      width={width}
      height={height}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
