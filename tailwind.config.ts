import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0B0F19', // Grafito base
        surface: {
          dark: '#111827',
          card: '#1F2937',
          muted: '#374151',
        },
        brand: {
          violet: '#7928CA', // Violeta Eléctrico (Acento Primario)
          cobalt: '#1E40AF', // Azul Cobalto (Acento Técnico)
          cyan: '#00F2FE',   // Cian Neón (Acento de Conversión)
        },
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #7928CA 0%, #1E40AF 100%)',
        'glow-radial': 'radial-gradient(circle at 50% 50%, rgba(121, 40, 202, 0.15) 0%, transparent 70%)',
      },
      boxShadow: {
        'brand-glow': '0 0 25px -5px rgba(121, 40, 202, 0.4)',
        'cyan-glow': '0 0 25px -5px rgba(0, 242, 254, 0.4)',
      },
    },
  },
  plugins: [],
};

export default config;
