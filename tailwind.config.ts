import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        outfit:   ['Outfit', 'system-ui', 'sans-serif'],
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        mono:     ['"DM Mono"', '"Courier New"', 'monospace'],
      },
      colors: {
        gold:      '#c8a96e',
        'gold-dark':'#a8893e',
        cream:     '#fafaf8',
        dark:      '#0f0f0f',
      },
      keyframes: {
        slideInRight: { from:{ transform:'translateX(100%)' }, to:{ transform:'translateX(0)' } },
        fadeUp:       { from:{ opacity:'0', transform:'translateY(24px)' }, to:{ opacity:'1', transform:'translateY(0)' } },
      },
      animation: {
        'slide-in-right': 'slideInRight 0.35s cubic-bezier(0.16,1,0.3,1)',
        'fade-up':        'fadeUp 0.6s cubic-bezier(0.16,1,0.3,1)',
      },
    },
  },
  plugins: [],
};
export default config;
