import { Cormorant_Garamond, Outfit } from 'next/font/google';

/**
 * Luxury typography for discreet divorce real estate.
 * Display: Cormorant Garamond — editorial, estate-counsel feel.
 * Body: Outfit — refined geometric sans (not Inter/system defaults).
 */

export const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
  preload: true,
  weight: ['300', '400', '500', '600', '700'],
  adjustFontFallback: true,
});

export const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  preload: true,
  weight: ['400', '500', '600', '700'],
  adjustFontFallback: true,
});

/** @deprecated Use `outfit` — kept for any lingering imports during migration. */
export const inter = outfit;

/** @deprecated Use `cormorantGaramond` — kept for any lingering imports during migration. */
export const playfairDisplay = cormorantGaramond;
