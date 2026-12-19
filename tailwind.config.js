/** Tailwind v3 config with the glassmorphism portfolio tokens (see DESIGN_SPEC.md §2).
 *  Using Tailwind v4 instead? Put the same values in an @theme block in src/index.css.
 *  The page background and the .glass utility are in tokens.css. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0f1117',
        glass: 'rgba(255,255,255,0.07)',
        'glass-strong': 'rgba(255,255,255,0.10)',
        'glass-inner': 'rgba(255,255,255,0.05)',
        'glass-border': 'rgba(255,255,255,0.12)',
        rail: 'rgba(10,9,9,0.55)',
        field: 'rgba(0,0,0,0.25)',
        fg: '#ffffff',
        muted: 'rgba(255,255,255,0.70)',
        lime: '#c9f07c',
        yellow: '#e9e56b',
        green: '#4ade80',
        cat: {
          ai: '#5b8def',
          'ai-tile': 'rgba(91,141,239,0.25)',
          'ai-icon': '#a9c4ff',
          data: '#f06ba8',
          'data-tile': 'rgba(240,107,168,0.25)',
          'data-icon': '#ffb3d4',
          web: '#fb923c',
          'web-tile': 'rgba(251,146,60,0.25)',
          'web-icon': '#ffc79a',
        },
      },
      fontFamily: {
        display: ['"Sora Variable"', 'Sora', '"Inter Variable"', 'Inter', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      fontSize: {
        hero: ['4rem', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '600' }],
        'hero-sm': ['2.75rem', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '600' }],
        display: ['2.75rem', { lineHeight: '1.08', letterSpacing: '-0.03em', fontWeight: '600' }],
        title: ['2rem', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
        heading: ['1.625rem', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
        highlight: ['3.25rem', { lineHeight: '1', letterSpacing: '-0.03em', fontWeight: '600' }],
        stat: ['2rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '600' }],
      },
      borderRadius: {
        card: '32px',
        tile: '22px',
        strip: '24px',
        btn: '14px',
      },
      backdropBlur: {
        glass: '24px',
      },
      boxShadow: {
        glass: 'inset 0 1px 0 rgba(255,255,255,0.10), 0 24px 60px rgba(0,0,0,0.25)',
      },
      maxWidth: {
        content: '1240px',
      },
    },
  },
  plugins: [],
};
