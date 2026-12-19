export const HEADER_SCROLL_OFFSET = 76;

/**
 * Smoothly scroll to a page section while accounting for the sticky navbar height.
 * Scrolling to #home returns cleanly to the top of the document.
 * @param {string} selector
 */
export function scrollToSection(selector) {
  if (!selector) return;

  if (selector === '#home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const target = document.querySelector(selector);
  if (target) {
    const y = target.getBoundingClientRect().top + window.scrollY - HEADER_SCROLL_OFFSET;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }
}
