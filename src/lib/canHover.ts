/* True only for a real mouse or trackpad. On phones a tap also fires
   mouseenter, which would trigger hover effects (and on iOS can swallow the
   first tap), so hover-only effects check this first. */
export const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
