/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screensize: {
        designWidth: 1920,
        designHeight: 1080,
      },
      colors: {
        'ellipse-1': '#86A5DF',
        'ellipse-2': '#90E0EF',
        'ellipse-3': '#00B4D8',
        'ellipse-4': '#0077B6',
        'ellipse-5': '#CAF0F8',
        'primary-text': '#15313D',
        'option-border': '#96E5FF',
        'option-border-50': '#96E5FF80',
        'faint-border': '#96E5FF0D',
        'cloud-overlay': '#ECFAFF66',
        'rectangle-1-bg': '#F4FDFF',
        'background-sheet': '#FFFFFF',
      },
      fontFamily: {
        'serif-display': ['DM Serif Display', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'caveat': ['Caveat Brush', 'cursive'],
        'manrope': ['Manrope', 'sans-serif'],
      },
      fontSize: {
        'title': ['90px', { lineHeight: '24px', letterSpacing: '-4px' }],
        'option': ['22px', { lineHeight: '24px', letterSpacing: '-0.31px' }],
        'decorative': ['32.73px', { lineHeight: '19.64px', letterSpacing: '-0.82px' }],
      },
      fontWeight: {
        'semi-bold': 600,
      },
      blur: {
        'global': '200px',
        'ellipse': '440px',
        'main-content': '13.94609260559082px',
      },
      borderRadius: {
        'main-content': '50px',
        'rectangle-1': '42px',
        'small': '10px',
      },
      borderWidth: {
        'thin': '0.72px',
      },
      boxShadow: {
        'main-content': '0px 43.63px 69.16px 0px rgba(0,0,0,0.63)',
      },
      backgroundImage: {
        'gradient-aurora': 'linear-gradient(107.96deg, #BECFEE 0%, #71C6E2 50%, #D9F4FA 75%, #BECFEE 100%)',
        'gradient-title': 'linear-gradient(90deg, #15313D 0%, #3CABDA 100%)',
        'main-content-bg': 'linear-gradient(112.86deg, rgba(255,255,255,0.4) -6.68%, rgba(255,255,255,0.12) 45.63%, rgba(255,255,255,0.4) 103.45%)',
        'question-bg': 'linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)',
        'option-default': 'linear-gradient(89.72deg, rgba(198,233,247,0.1) 0.09%, rgba(229,248,255,0.1) 99.91%)',
        'option-hover': 'linear-gradient(89.72deg, rgba(198,233,247,0.6) 0.09%, rgba(229,248,255,0.6) 99.91%)',
        'option-selected': 'linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)',
        'pagination-bg': 'linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)',
      },
    },
  },
  plugins: [],
}
