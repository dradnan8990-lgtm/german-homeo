/**
 * DESIGN TOKENS: German Homoeopathic Clinic
 * ------------------------------------------
 * One source for colour, type, spacing, radius and shadow. Tailwind reads these
 * (tailwind.config.ts), so every page uses the same values.
 *
 * Contrast (WCAG 2.2 AA, checked with the WCAG formula):
 *  - white on green-600 = 5.0:1, white on green-700 = 6.6:1   (buttons)
 *  - green-700 on white = 6.6:1, green-700 on green-50 = 6.2:1 (links, labels)
 *  - navy-500 on white  = 5.2:1 (secondary text). Do NOT use navy-400 for text on white (3.0:1).
 *  - green-300 on navy-950 = 10.2:1, navy-300 on navy-950 = 9.8:1 (text on dark bands)
 *  - Do NOT put white text on green-500 (3.4:1). Use green-600 or darker.
 */
export const tokens = {
  color: {
    /** Brand navy (also mapped to Tailwind `gray`, so old pages pick it up). */
    navy: {
      50: '#f5f7fa',
      100: '#eaeef4',
      200: '#d5dde8',
      300: '#b3c0d1',
      400: '#8396ad',
      500: '#5b6f87',
      600: '#46586e',
      700: '#344559',
      800: '#1f2f42',
      900: '#12233a',
      950: '#0a1628',
    },
    /** Brand green (mapped to Tailwind `green`). */
    green: {
      50: '#effaf5',
      100: '#d8f3e6',
      200: '#b2e6cf',
      300: '#7dd3b0',
      400: '#45b98c',
      500: '#1f9d70',
      600: '#0e7f59',
      700: '#0b6a4b',
      800: '#0c553e',
      900: '#0b4534',
      950: '#04271d',
    },
    /** Brand teal accent (mapped to Tailwind `teal`). */
    teal: {
      50: '#effcfa',
      100: '#cdf5ef',
      200: '#9eebe0',
      300: '#5eead4',
      400: '#2dd4bf',
      500: '#14b8a6',
      600: '#0f766e',
      700: '#0f5f59',
      800: '#114c48',
      900: '#123f3c',
      950: '#042624',
    },
  },
  /** 4px base spacing scale (Tailwind default units: 1 = 4px). Sections use 16/20/24. */
  space: { section: { sm: '3.5rem', md: '5rem', lg: '6rem' } },
  radius: { sm: '0.5rem', md: '0.75rem', lg: '1rem', xl: '1.5rem' },
  shadow: {
    card: '0 1px 2px rgba(10,22,40,0.04), 0 4px 16px -4px rgba(10,22,40,0.08)',
    raised: '0 2px 4px rgba(10,22,40,0.05), 0 12px 32px -8px rgba(10,22,40,0.16)',
    bar: '0 -4px 20px rgba(10,22,40,0.10)',
  },
  /** Type scale (rem, so text grows with browser zoom and font settings). */
  type: {
    display: 'clamp(2rem, 1.4rem + 2.6vw, 3.25rem)',
    h2: 'clamp(1.5rem, 1.2rem + 1.2vw, 2.125rem)',
    h3: '1.25rem',
    body: '1rem',
    small: '0.875rem',
  },
} as const;

export type Tokens = typeof tokens;
