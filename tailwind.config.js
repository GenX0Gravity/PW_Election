/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: { 50:'#fff8f0', 100:'#ffe9cc', 200:'#ffd499', 300:'#ffbf66', 400:'#ffaa33', 500:'#FF9933', 600:'#e68a2e', 700:'#cc7a29', 800:'#99591f', 900:'#663c14' },
        indiaGreen: { 50:'#f0fdf2', 100:'#dcfce7', 200:'#bbf7d0', 300:'#86efac', 400:'#4ade80', 500:'#138808', 600:'#117a07', 700:'#0f6c06', 800:'#0a4d04', 900:'#063302' },
        navy: { 400:'#3333cc', 500:'#000080', 600:'#00006d', 700:'#000059', 800:'#000046', 900:'#000033' },
        dark: { 50:'#f8faff', 100:'#eef2ff', 800:'#0f1629', 900:'#0a0e1a', 950:'#060810' },
        ashoka: '#000080',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'float': 'floatAnim 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(24px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        slideInRight: { '0%': { transform: 'translateX(20px)', opacity: '0' }, '100%': { transform: 'translateX(0)', opacity: '1' } },
        scaleIn: { '0%': { transform: 'scale(0.9)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        floatAnim: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-12px)' } },
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 20px rgba(255,153,51,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(255,153,51,0.7), 0 0 80px rgba(255,153,51,0.3)' },
        },
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(ellipse at top, #1e2d5a 0%, #0a0e1a 70%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,153,51,0.1) 0%, rgba(19,136,8,0.05) 100%)',
        'tricolor': 'linear-gradient(to right, #FF9933 33.3%, #FFFFFF 33.3% 66.6%, #138808 66.6%)',
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(255,153,51,0.3)',
        'glow-md': '0 0 30px rgba(255,153,51,0.4)',
        'glow-lg': '0 0 60px rgba(255,153,51,0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.4), 0 1px 4px rgba(0,0,0,0.3)',
        'card-hover': '0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(255,153,51,0.15)',
      },
    },
  },
  plugins: [],
}
