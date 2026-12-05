import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        circus: {
          bg: '#111111',
          surface: '#111111',
          surfaceSoft: '#414141',
          border: '#898989',
          text: '#ffffff',
          muted: '#898989',
          red: '#A80011',
          redDeep: '#741C23',
          cream: '#ffffff',
          white: '#ffffff',
        },
      },
      boxShadow: {
        'circus-glow': '0 0 0 1px rgba(168,0,17,0.4), 0 10px 35px rgba(0,0,0,0.45)',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'circus-radial':
          'radial-gradient(1200px 500px at 15% -20%, rgba(168,0,17,0.28), transparent 60%), radial-gradient(1000px 500px at 90% -10%, rgba(116,28,35,0.22), transparent 55%)',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 0 1px rgba(168,0,17,0.28), 0 8px 24px rgba(0,0,0,0.45)' },
          '50%': { boxShadow: '0 0 0 1px rgba(255,255,255,0.45), 0 14px 36px rgba(0,0,0,0.55)' },
        },
        riseFade: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        glowPulse: 'glowPulse 2.8s ease-in-out infinite',
        riseFade: 'riseFade 360ms ease-out both',
      },
    },
  },
}
