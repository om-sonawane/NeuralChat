/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* elevated surface color */
        input: "var(--color-input)", /* elevated surface color */
        ring: "var(--color-ring)", /* vibrant cyan-green */
        background: "var(--color-background)", /* near-black with purple undertones */
        foreground: "var(--color-foreground)", /* crisp white with cool undertones */
        primary: {
          DEFAULT: "var(--color-primary)", /* deep cosmic purple */
          foreground: "var(--color-primary-foreground)", /* crisp white with cool undertones */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* rich space blue */
          foreground: "var(--color-secondary-foreground)", /* crisp white with cool undertones */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* clear red */
          foreground: "var(--color-destructive-foreground)", /* crisp white with cool undertones */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* elevated surface color */
          foreground: "var(--color-muted-foreground)", /* muted blue-gray */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* vibrant cyan-green */
          foreground: "var(--color-accent-foreground)", /* near-black with purple undertones */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* elevated surface color */
          foreground: "var(--color-popover-foreground)", /* crisp white with cool undertones */
        },
        card: {
          DEFAULT: "var(--color-card)", /* elevated surface color */
          foreground: "var(--color-card-foreground)", /* crisp white with cool undertones */
        },
        success: {
          DEFAULT: "var(--color-success)", /* organic green */
          foreground: "var(--color-success-foreground)", /* crisp white with cool undertones */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* warm amber */
          foreground: "var(--color-warning-foreground)", /* near-black with purple undertones */
        },
        error: {
          DEFAULT: "var(--color-error)", /* clear red */
          foreground: "var(--color-error-foreground)", /* crisp white with cool undertones */
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'fluid-xs': 'clamp(0.75rem, 0.5vw + 0.5rem, 0.875rem)',
        'fluid-sm': 'clamp(0.875rem, 0.5vw + 0.625rem, 1rem)',
        'fluid-base': 'clamp(1rem, 0.5vw + 0.75rem, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 1vw + 0.75rem, 1.25rem)',
        'fluid-xl': 'clamp(1.25rem, 1vw + 0.875rem, 1.5rem)',
        'fluid-2xl': 'clamp(1.5rem, 2vw + 1rem, 2rem)',
        'fluid-3xl': 'clamp(1.875rem, 2vw + 1.25rem, 2.5rem)',
      },
      boxShadow: {
        'cosmic': '0 0 20px rgba(45, 27, 105, 0.3)',
        'cosmic-lg': '0 0 40px rgba(45, 27, 105, 0.4)',
        'cosmic-xl': '0 0 60px rgba(45, 27, 105, 0.5)',
        'glow-accent': '0 0 20px rgba(6, 255, 165, 0.3)',
        'glow-primary': '0 0 20px rgba(45, 27, 105, 0.4)',
      },
      animation: {
        'spring-bounce': 'springBounce 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'slide-left': 'slideLeft 0.3s ease-out',
        'slide-right': 'slideRight 0.3s ease-out',
      },
      keyframes: {
        springBounce: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      backdropBlur: {
        'cosmic': '12px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}