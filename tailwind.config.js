/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: { center: true, padding: '1rem' },
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        base: '#0A0A0A',
        soft: '#EAEAEA',
        muted: '#B0B0B0',
        brand: {
          DEFAULT: '#7A0026',
          dark: '#5C001C',
        },
        divider: 'rgba(255,255,255,0.08)',
        glass: 'rgba(255,255,255,0.05)'
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(90deg, #7A0026, #CBB7C3)',
        'lux-accent': 'linear-gradient(90deg, #FF005C 0%, #D000FF 50%, #007BFF 100%)',
        'radial-fade': 'radial-gradient(600px 300px at 50% -10%, rgba(203,183,195,0.22), rgba(10,10,10,0))',
        'dark-matte': 'linear-gradient(180deg, #050505 0%, #0A0A0A 100%)'
      },
      boxShadow: {
        glow: '0 0 22px rgba(122,0,38,0.45)',
        lux: '0 0 32px rgba(208,0,255,0.25)',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0, transform: 'translateY(6px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-4px)' } },
        pulseGlow: { '0%, 100%': { boxShadow: '0 0 0 rgba(122,0,38,0)' }, '50%': { boxShadow: '0 0 24px rgba(122,0,38,0.5)' } },
        sheen: { '0%': { backgroundPosition: '0% 50%' }, '100%': { backgroundPosition: '100% 50%' } },
      },
      animation: {
        fadeIn: 'fadeIn 600ms ease-out both',
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.5s ease-in-out infinite',
        sheen: 'sheen 6s ease-in-out infinite',
      },
      borderColor: {
        glass: 'rgba(255,255,255,0.08)'
      }
    },
  },
  plugins: [],
};
