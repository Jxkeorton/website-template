import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red:        '#C0201A',
          'red-dark': '#961918',
          'red-tint': '#F2E8E8',
          black:      '#111111',
          charcoal:   '#1C1C1C',
          'mid-grey': '#3D3D3D',
          grey:       '#9A9A9A',
          'off-white':'#F5F4F2',
          border:     '#E4E3E0',
        },
        wa: '#009900',

      },
      fontFamily: {
        sans:    ['var(--font-barlow)', 'Arial', 'sans-serif'],
        display: ['var(--font-bebas)', 'Arial Black', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
