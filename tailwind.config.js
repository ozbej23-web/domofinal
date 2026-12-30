/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/index.template.html', './scripts/content.mjs', './assets/js/main.js'],
  theme: {
    extend: {
      colors: {
        slate: { DEFAULT: '#2A2D31', deep: '#212427', soft: '#3A3E43' },
        warm: '#F6F3EE',
        stone: { DEFAULT: '#DAD5CC', light: '#EAE6DF' },
        // Osnovni baker/skrilasto modra za okras; "dark" odtenki za besedilo in gumbe (WCAG AA)
        copper: { DEFAULT: '#B5734A', dark: '#935632', deeper: '#7C4728', light: '#DDA985' },
        oak: { DEFAULT: '#A07E5A', dark: '#755838' },
        steel: { DEFAULT: '#5F7383', dark: '#495B69' },
        muted: '#54585E',
      },
      fontFamily: {
        heading: ['"Barlow Semi Condensed"', '"Arial Narrow"', 'Arial', 'sans-serif'],
        sans: ['"Source Sans 3"', 'system-ui', 'Arial', 'sans-serif'],
      },
      borderRadius: { card: '12px' },
      boxShadow: { soft: '0 1px 2px rgba(42,45,49,.05), 0 10px 28px -12px rgba(42,45,49,.2)', lift: '0 2px 4px rgba(42,45,49,.06), 0 20px 40px -16px rgba(42,45,49,.32)' },
    },
  },
};
