/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Semantic theme-aware palette (CSS custom properties in src/index.css)
        canvas: 'rgb(var(--color-canvas) / <alpha-value>)',
        panel: 'rgb(var(--color-panel) / <alpha-value>)',
        elevated: 'rgb(var(--color-elevated) / <alpha-value>)',
        keycap: 'rgb(var(--color-keycap) / <alpha-value>)',
        'keycap-border': 'rgb(var(--color-keycap-border) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'accent-ink': 'rgb(var(--color-accent-ink) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        subtle: 'rgb(var(--color-subtle) / <alpha-value>)',
        coral: 'rgb(var(--color-coral) / <alpha-value>)',
        'coral-bg': 'rgb(var(--color-coral-bg) / <alpha-value>)',
        sage: 'rgb(var(--color-sage) / <alpha-value>)',
        hairline: 'rgb(var(--color-hairline) / <alpha-value>)',

        // Extracted Stitch Design System tokens (from .stitch/designs/*.html)
        'primary-container': '#e2b714',
        'obsidian-slate': '#2c2e31',
        'deep-carbon': '#1e1f22',
        'graphite-keycap': '#282a2d',
        'warm-off-white': '#d1d0c5',
        'ash-gray': '#646669',
        'soft-coral': '#ca4754',
        'muted-sage': '#7ec89b',
        'paper-alabaster': '#f5f4f0',
        'muted-stone': '#eae8e1',
        'honey-amber': '#c28e0e',

        // Touch-typing finger zone colors (soft, eye-friendly)
        'finger-pinky': 'rgb(var(--finger-pinky) / <alpha-value>)',
        'finger-ring': 'rgb(var(--finger-ring) / <alpha-value>)',
        'finger-middle': 'rgb(var(--finger-middle) / <alpha-value>)',
        'finger-index-l': 'rgb(var(--finger-index-l) / <alpha-value>)',
        'finger-index-r': 'rgb(var(--finger-index-r) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        key: '0.375rem',
        pill: '0.5rem',
        card: '0.75rem',
      },
      spacing: {
        'stage-max': '64rem',
      },
      keyframes: {
        caretPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
        keyTap: {
          '0%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(2px) scale(0.96)' },
          '100%': { transform: 'translateY(0px) scale(1)' },
        },
        comboPop: {
          '0%': { transform: 'scale(0.92)', opacity: '0.7' },
          '50%': { transform: 'scale(1.08)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'caret-pulse': 'caretPulse 1.1s ease-in-out infinite',
        'key-tap': 'keyTap 120ms ease-out',
        'combo-pop': 'comboPop 180ms ease-out',
        'fade-in-up': 'fadeInUp 220ms ease-out',
      },
    },
  },
  plugins: [],
};
