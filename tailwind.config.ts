import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Semantic accent colors
        accent: {
          water: '#0D9488',
          calories: '#F97316',
          workout: '#8B5CF6',
          success: '#10B981',
          alert: '#F43F5E',
        },
        // Glassmorphism surfaces
        glass: {
          light: 'rgba(255, 255, 255, 0.12)',
          dark: 'rgba(30, 41, 59, 0.6)',
          borderLight: 'rgba(255, 255, 255, 0.3)',
          borderDark: 'rgba(148, 163, 184, 0.2)',
        },
        // Text on glass
        textOnGlass: {
          light: '#0F172A',
          dark: '#F8FAFC',
          mutedLight: '#475569',
          mutedDark: '#94A3B8',
        },
        // High contrast mode
        hc: {
          bg: '#FFFFFF',
          bgDark: '#0F172A',
          card: '#FFFFFF',
          cardDark: '#1E293B',
          border: '#CBD5E1',
          borderDark: '#475569',
          text: '#0F172A',
          textDark: '#F8FAFC',
          muted: '#475569',
          mutedDark: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['Atkinson Hyperlegible', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Atkinson Hyperlegible', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.875rem', { lineHeight: '1.4' }],      // 14px
        'sm': ['1rem', { lineHeight: '1.5' }],           // 16px
        'base': ['1.125rem', { lineHeight: '1.6' }],     // 18px - MINIMUM
        'lg': ['1.25rem', { lineHeight: '1.5' }],        // 20px
        'xl': ['1.5rem', { lineHeight: '1.4' }],         // 24px
        '2xl': ['2rem', { lineHeight: '1.3' }],          // 32px
        '3xl': ['2.5rem', { lineHeight: '1.2' }],        // 40px
        '4xl': ['3.5rem', { lineHeight: '1.1' }],        // 56px
      },
      spacing: {
        '1': '0.25rem',   // 4px
        '2': '0.5rem',    // 8px
        '3': '0.75rem',   // 12px
        '4': '1rem',      // 16px
        '5': '1.25rem',   // 20px
        '6': '1.5rem',    // 24px
        '8': '2rem',      // 32px
        '10': '2.5rem',   // 40px
        '12': '3rem',     // 48px
        '16': '4rem',     // 64px
      },
      borderRadius: {
        'sm': '0.5rem',    // 8px
        'md': '1rem',      // 16px
        'lg': '1.5rem',    // 24px
        'xl': '2rem',      // 32px
        '2xl': '2.5rem',   // 40px
        'full': '9999px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(15, 23, 42, 0.12)',
        'glass-dark': '0 8px 32px rgba(0, 0, 0, 0.4)',
        'glass-hover': '0 12px 40px rgba(15, 23, 42, 0.16)',
        'glass-hover-dark': '0 12px 40px rgba(0, 0, 0, 0.5)',
        'inner-glow': 'inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        'inner-glow-dark': 'inset 0 1px 0 rgba(148, 163, 184, 0.1)',
        'focus': '0 0 0 3px rgba(13, 148, 136, 0.4)',
        'focus-dark': '0 0 0 3px rgba(13, 148, 136, 0.6)',
      },
      backdropBlur: {
        'glass': '20px',
        'glass-lg': '30px',
      },
      animation: {
        'mesh-gradient': 'mesh-gradient 20s ease infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'fill-water': 'fill-water 0.6s spring-out',
        'confetti': 'confetti 0.8s ease-out forwards',
        'slide-up': 'slide-up 0.3s ease-out',
        'slide-down': 'slide-down 0.3s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'scale-in': 'scale-in 0.2s ease-out',
      },
      keyframes: {
        'mesh-gradient': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'fill-water': {
          '0%': { clipPath: 'inset(100% 0 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        'confetti': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-200px) scale(0)', opacity: '0' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'spring-out': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'spring-in': 'cubic-bezier(0.68, -0.55, 0.27, 1.55)',
      },
      minHeight: {
        'touch': '56px',
      },
      minWidth: {
        'touch': '56px',
      },
      zIndex: {
        'dropdown': '100',
        'modal': '200',
        'toast': '300',
        'tooltip': '400',
      },
    },
  },
  plugins: [],
};

export default config;