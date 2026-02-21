module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gatered: '#F23005',
        gatereddark: '#8C0303',
        sun: '#F2DE79',
        lightbay: '#048ABF',
        darkbay: '#0367A6',
        grass: '#6FA66D',
        pavement: '#273D40',
        sky: '#80ADBF',
        nightsky: '#083A59',
        fog: '#AAB7BF',
        mission: '#F6994B',
        rampgreen: '#21bf73',
        polygonpurple: '#7B3FE4',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio'),
  ],
}
