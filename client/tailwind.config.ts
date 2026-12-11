import type { Config } from 'tailwindcss';

/**
 * Design tokens extracted from the Figma file "MAOUAJ combination theme".
 * See /DESIGN_TOKENS.md. Components must use these tokens, never raw hex values.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1440px' },
    extend: {
      colors: {
        /* ---- Redesign 2026-12 ("Moauj Design – Asbaat", ~/maouaj-redesign/tokens.css). Same values as the CSS
           variables in src/index.css; the older palettes below are still used by the admin portal. ---- */
        ds: {
          navy: '#050A18', // --brand-navy
          navy2: '#0B1430', // --brand-navy-2
          blue: '#3B6CF6', // --brand-blue
          blueHover: '#2F5DE0', // Button Primary hover
          blueText: '#2F5DE0', // blue text on white and light tints (AA for small text; #3B6CF6 is 4.0–4.5:1)
          sky: '#7AA8FF', // --brand-sky
          violet: '#6A4CE0', // --brand-violet
          mint: '#3DDC97', // --brand-mint
          canvas: '#F6F7FB', // --surface-canvas
          muted: '#EFF1F4', // --surface-muted
          soft: '#E9EDF5', // --surface-soft
          line: '#E3E8F3', // --surface-line
          body: '#5A6580', // --text-body
          subtle: '#9AA4BC', // --text-subtle
          dim: '#8A93A8', // --text-muted
          onDark: '#E8EEFF', // --text-on-dark
          placeholder: '#98A1B3', // --extended-98a1b3
          slate: '#5B6680', // --extended-5b6680
          grey: '#7A849B', // --extended-7a849b
          graphite: '#3A404B', // --extended-3a404b
          steel: '#4A5672', // --extended-4a5672
          ink: '#33405E', // --extended-33405e
          tint: '#EEF1F6', // --extended-eef1f6
          tintBlue: '#EEF2FE', // --extended-eef2fe
          tintCool: '#EEF2F9', // --extended-eef2f9
          tintPale: '#F1F4F9', // --extended-f1f4f9
          tintGrey: '#F2F3F6', // --extended-f2f3f6
          green: '#139A63', // --extended-139a63
          card: '#141416', // dark focus cards
          rule: '#C9D3E6', // step connector line
          slash: '#D5DCEB',
          dot: '#CBD3E3',
          // Small-text variant of --text-subtle / --text-muted that meets WCAG AA (4.5:1) on white and canvas.
          label: '#667087',
        },
        navy: { 950: '#050a18', 900: '#0a1640', 800: '#0e2c56', 700: '#0a1e39', form: '#0b1430' },
        ink: { DEFAULT: '#0a1330', 700: '#3a4670', 500: '#5a6791' },
        surface: { DEFAULT: '#ffffff', soft: '#f4f7ff', tint: '#eaf0ff' },
        line: {
          DEFAULT: '#d3ddf3',
          form: '#d8e2f8',
          dash: '#c9d6f5',
          chip: 'rgba(198, 210, 240, 0.4)',
          chipBg: 'rgba(198, 210, 240, 0.14)',
        },
        brand: {
          DEFAULT: '#2456ff',
          press: '#2c57f6',
          sky: '#6fb1ff',
          cyan: '#69c5ff',
          ice: '#81c1ff',
          mist: '#68a7f2',
          pale: '#9bd2ff',
          bright: '#3a8cff',
          deep: '#143c74',
          steel: '#144a8d',
          navy: '#0a1e86',
          indigo: '#1d4ed8',
          violet: '#6d28d9',
          teal: '#0e7490',
          light: '#60a5fa',
          electric: '#2f4bff',
        },
        text: {
          onDark: '#eaf0ff',
          muted: '#9fb0d6',
          soft: '#c9dbff',
          cta: '#dde8ff',
        },
        danger: { DEFAULT: '#c4263d', soft: '#fdecef' },
        success: { DEFAULT: '#15803d', soft: '#e7f7ed' },
        warn: { DEFAULT: '#b45309', soft: '#fef3e2' },
        policy: { sidebarBorder: '#2c5d96' },
        // Home page: hero/product UI mockups + inquiry form (Figma "MAOUAJ Homepage combination")
        mock: {
          cardText: '#e6eeff',
          violetChip: 'rgba(167, 139, 250, 0.22)',
          mintChip: 'rgba(52, 211, 153, 0.18)',
          cyanBorder: 'rgba(91, 209, 255, 0.4)',
          cyanBg: 'rgba(34, 211, 238, 0.14)',
          muted: '#8fa0c8',
          cyan: '#5bd1ff',
          pale: '#dde6ff',
          label: '#c6d2f0',
          violet: '#c9b8ff',
          mint: '#6ee7b7',
          blue: '#3b82f6',
          panel: 'rgba(12, 19, 48, 0.92)',
          field: '#f6f9ff',
          fieldLine: '#d8e2f8',
          placeholder: '#8a97b5',
          label2: '#2a3760',
          consent: '#51608a',
          faqOpen: '#eaf1ff',
          dark: '#060c26',
        },
      },
      fontFamily: {
        sans: ['Sora', '"Sora Fallback"', 'system-ui', 'sans-serif'],
        mono: ['"Roboto Mono"', '"Roboto Mono Fallback"', 'ui-monospace', 'monospace'],
        ui: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        nav: ['13.5px', { lineHeight: 'normal' }],
        eyebrow: ['12px', { lineHeight: 'normal', letterSpacing: '0.16em' }],
        'body-sm': ['15px', { lineHeight: '23px' }],
        body: ['17px', { lineHeight: '27px' }],
        lead: ['20px', { lineHeight: '30px' }],
        'h-section': ['56px', { lineHeight: '62px', letterSpacing: '-1.68px' }],
        'h-page': ['64px', { lineHeight: '84px', letterSpacing: '-1.92px' }],
        'h-hero': ['52px', { lineHeight: '1.1' }],
        'h-card-lg': ['32px', { lineHeight: '38px', letterSpacing: '-0.32px' }],
        'h-card': ['24px', { lineHeight: '30px', letterSpacing: '-0.24px' }],
      },
      borderRadius: {
        // Redesign radius tokens (radius/sm … radius/2xl, full = Tailwind's rounded-full).
        'ds-sm': '12px',
        'ds-md': '18px',
        'ds-lg': '22px',
        'ds-xl': '24px',
        'ds-2xl': '29px',
        chip: '9px',
        pill: '100px',
        xl2: '28px',
        xl3: '36px',
        xl4: '44px',
      },
      boxShadow: {
        // Redesign effect styles (shadows-effects.md).
        'ds-xs': '0 1px 2px 0 rgba(5, 10, 24, 0.06)',
        'ds-ring': '0 0 0 1px rgba(5, 10, 24, 0.06), 0 1px 2px 0 rgba(5, 10, 24, 0.06)',
        'ds-sm': '0 0 8px 0 rgba(5, 10, 24, 0.08)',
        'ds-md': '0 8px 20px -8px rgba(5, 10, 24, 0.25)',
        'ds-lg': '0 0 0 1px rgba(5, 10, 24, 0.04), 0 40px 60px -30px rgba(5, 10, 24, 0.25), 0 18px 30px -20px rgba(5, 10, 24, 0.18)',
        'ds-phone': '0 30px 60px -20px rgba(5, 10, 24, 0.45)',
        card: '0px 10px 30px 0px rgba(10, 31, 102, 0.08)',
        policy: '0px 10px 15px rgba(10, 31, 102, 0.08)',
        // Home page mockup illustrations
        'mock-card-lg': '0px 24px 50px 0px rgba(0, 0, 0, 0.5)',
        'mock-card-md': '0px 20px 40px 0px rgba(0, 0, 0, 0.5)',
      },
      dropShadow: {
        'mock-phone': '0px 30px 30px rgba(0, 0, 0, 0.55)',
        'mock-glass': '0px 20px 20px rgba(0, 0, 0, 0.4)',
        'mock-reader': '0px 24px 25px rgba(0, 0, 0, 0.5)',
        'mock-panel': '0px 30px 30px rgba(0, 0, 0, 0.5)',
        'mock-tile': '0px 18px 18px rgba(0, 0, 0, 0.4)',
      },
      backgroundImage: {
        hero: 'linear-gradient(to bottom, #050a18, #0a1640)',
        keyline: 'linear-gradient(to bottom, #3a8cff, #143c74)',
        logo: 'linear-gradient(135deg, #60a5fa 14.645%, #2f4bff 85.355%)',
        'icon-tile': 'linear-gradient(135deg, #0a1e86 14.645%, #2456ff 85.355%)',
        'cta-card': 'linear-gradient(148.64deg, #1d4ed8 13.397%, #6d28d9 57.321%, #0e7490 86.603%)',
        'vision-card': 'linear-gradient(132deg, #1d4ed8 13.139%, #6d28d9 56.934%, #0e7490 86.131%)',
        'purpose-card': 'linear-gradient(153deg, #1d4ed8 13.139%, #6d28d9 56.934%, #0e7490 86.131%)',
        sidebar: 'linear-gradient(to bottom, #0e2c56, #0a1e39)',
        // Home page mockups / sections
        'mock-phone': 'linear-gradient(144.16deg, #0f1a3d 10.99%, #0a1127 89.01%)',
        'mock-check': 'linear-gradient(135deg, #22d3ee 14.645%, #3b82f6 85.355%)',
        'mock-balance': 'linear-gradient(143.63deg, rgba(47, 107, 255, 0.9) 14.099%, rgba(109, 61, 240, 0.9) 85.901%)',
        'mock-card': 'linear-gradient(138.82deg, #2563eb 14.099%, #7c3aed 57.18%, #06b6d4 85.901%)',
        'mock-chip': 'linear-gradient(143.97deg, #fde68a 14.645%, #f59e0b 85.355%)',
        'mock-bus': 'linear-gradient(154.55deg, #1d4ed8 13.397%, #0b1a5c 86.603%)',
        'mock-reader': 'linear-gradient(151.37deg, #18255a 10.99%, #0a1130 89.01%)',
        'mock-bar': 'linear-gradient(to bottom, #5bd1ff, #3b82f6)',
        'mock-money': 'linear-gradient(151.42deg, #4c1d95 13.397%, #0b1a5c 86.603%)',
        'mock-confirm': 'linear-gradient(139.23deg, #3b82f6 6.8391%, #6366f1 93.161%)',
        'tile-focus': 'linear-gradient(135deg, rgba(10, 30, 134, 0.9) 14.645%, rgba(36, 86, 255, 0.9) 85.355%)',
        'tile-project': 'linear-gradient(160deg, #0a1e86 10.99%, #2456ff 89.01%)',
        'blog-art': 'linear-gradient(171.85deg, #0a1e86 10.99%, #2456ff 89.01%)',
        'blog-thumb': 'linear-gradient(156.87deg, #0a1e86 10.99%, #2456ff 89.01%)',
        send: 'linear-gradient(150.54deg, #2f5bff 6.8391%, #1e3fbf 93.161%)',
        'section-dark': 'linear-gradient(to bottom, #0a1640, #060c26)',
        'section-dark-rev': 'linear-gradient(to bottom, #050a18, #0a1640)',
      },
      maxWidth: { page: '1296px', ds: '1320px', 'ds-narrow': '1200px' },
      spacing: { gutter: '72px' },
    },
  },
  plugins: [],
};

export default config;
