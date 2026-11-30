import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#09090B',
          card: '#111115',
          border: '#1F1F26',
          muted: '#272732',
        },
        brand: {
          violet: '#8B5CF6',       // Violeta Neón
          'violet-deep': '#7C3AED',
          cyan: '#06B6D4',         // Cian Eléctrico
          'cyan-glow': '#22D3EE',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
        'radial-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139, 92, 246, 0.25), transparent)',
        'card-glow': 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.12), transparent 70%)',
      },
      boxShadow: {
        'glow-violet': '0 0 30px -5px rgba(139, 92, 246, 0.35)',
        'glow-cyan': '0 0 30px -5px rgba(6, 182, 212, 0.35)',
        'glow-combo': '0 0 40px -10px rgba(139, 92, 246, 0.3), 0 0 40px -10px rgba(6, 182, 212, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
