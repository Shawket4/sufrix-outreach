/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:       '#0A2540',
        'navy-deep':'#061a30',
        'navy-soft':'#1a3b60',
        cream:      '#FAF7F2',
        'cream-warm':'#F1EBE0',
        terracotta: '#C25B3F',
        'terra-pale':'#E9C6B9',
        ink:        '#0A2540',
        muted:      '#5A6068',
        'muted-soft':'#8A8F98',
        rule:       '#E0D8C8',
        'rule-strong':'#C8BCA4',
        // Status colors
        'st-new':       '#8A8F98',
        'st-contacted': '#D4A24B',
        'st-demo':      '#3B82F6',
        'st-customer':  '#2E8B57',
        'st-lost':      '#B14848',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['Cairo', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
