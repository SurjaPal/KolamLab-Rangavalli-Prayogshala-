/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,html}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        playfair: ['Playfair Display', 'serif'],
      },
      colors: {
        // Project-specific palette (kolam theme)
        background: '#FFF9F2',
        foreground: '#1F2937',
        border: '#E6E0D6',
        card: '#FFFFFF',
        input: '#F5F5F4',
        ring: '#D6D3D1',
        // Kolam brand colors
        'kolam-gold': '#D4AF37',
        'kolam-maroon': '#7B1E1E',
        'kolam-ivory': '#F6F0E1',
      },
    },
  },
  plugins: [],
};
