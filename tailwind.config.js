/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#05060A',
        surface: '#0B0D14',
        panel: '#10131C',
        border: 'rgba(255,255,255,0.08)',
        muted: '#8B92A8',
        ink: '#F5F6FA',
        accent: {
          blue: '#4F7CFF',
          purple: '#A855F7',
          pink: '#EC4899',
          cyan: '#22D3EE',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #4F7CFF 0%, #A855F7 55%, #EC4899 100%)',
        'grad-radial-glow': 'radial-gradient(circle at 50% 0%, rgba(79,124,255,0.15), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(79,124,255,0.25)',
        'glow-purple': '0 0 40px rgba(168,85,247,0.25)',
        card: '0 8px 40px rgba(0,0,0,0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 0.5 },
          '50%': { opacity: 1 },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        marquee: 'marquee 22s linear infinite',
        blink: 'blink 1s step-start infinite',
      },
    },
  },
  plugins: [],
}
