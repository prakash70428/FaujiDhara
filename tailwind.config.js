const { cssVars, palettes, tailwindColors } = require('./src/shared/theme/palette');

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind only generates classes it finds in these files.
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // 'class' = we decide dark mode ourselves. The default 'media' crashes NativeWind on web
  // when the page toggles a color-scheme class. Theme colors come from CSS variables
  // instead (see src/shared/theme/ThemeProvider.tsx), so dark: variants are not needed.
  darkMode: 'class',
  theme: {
    extend: {
      // bg-surface → rgb(var(--c-surface) / <alpha>), etc. The provider swaps the variables.
      colors: tailwindColors(),
    },
  },
  plugins: [
    // Light values as the default, so the first frame is never uncolored.
    ({ addBase }) => addBase({ ':root': cssVars(palettes.light) }),
  ],
};
