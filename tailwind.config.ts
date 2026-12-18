import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0A',
        canvas: '#1A1A1A',
        card: '#111111',
        pill: '#1E1E1E',
        accent: '#FF4500',
        chip: { bg: '#3A1A0F', text: '#FF6A2B' },
        ink: '#FFFFFF',
        // Slightly lighter than the reference #777 so 11px text passes AA contrast.
        muted: '#8C8C8C',
        peach: '#FFD98A',
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        field: '10px',
      },
      fontSize: {
        hero: ['clamp(2.75rem, 11vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        title: ['0.9375rem', { lineHeight: '1.3' }],
        meta: ['0.6875rem', { lineHeight: '1.4' }],
        chip: ['0.625rem', { lineHeight: '1' }],
      },
      keyframes: {
        caret: { '50%': { opacity: '0' } },
        'page-in': { from: { opacity: '0', transform: 'translateX(48px)' } },
        'page-out': { to: { opacity: '0', transform: 'translateX(-48px)' } },
        'fade-in': { from: { opacity: '0' } },
      },
      animation: {
        caret: 'caret 1s step-end 5',
        'page-in': 'page-in 0.45s ease-out',
        // Holds its last frame so the old page cannot flash back before it is replaced.
        'page-out': 'page-out 0.3s ease-in forwards',
        'fade-in': 'fade-in 0.4s ease-out',
      },
      backgroundImage: {
        ember: 'linear-gradient(to bottom, #0A0A0A 0%, #0A0A0A 8%, #FF4500 68%, #FFD98A 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
