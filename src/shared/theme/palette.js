// Single source of truth for app colors, in a light and a dark version.
// Plain JS (CommonJS) so tailwind.config.js can require it; TS code imports it via ./colors.ts.
//
// primary = fauji olive green, earth = khet ki mitti, wheat = pakki fasal ka sunehra rang.
//
// How theming works: every token below becomes a CSS variable (--c-primary-600 etc.).
// Tailwind classes like `bg-surface` read the variable, so switching the theme only swaps
// the variable values (see ThemeProvider). Components never write their own dark: styles.
//
// Both palettes must have exactly the same keys.

const light = {
  primary: {
    50: '#F4F6EC', // tinted backgrounds (chips, pressed rows)
    100: '#E4E9CF',
    200: '#C9D4A0',
    500: '#6B7A2E',
    600: '#556B2F', // brand fill: header, primary buttons, active tab (white text on it)
    700: '#45561F', // accent text on page backgrounds
    900: '#2A3412',
  },
  earth: {
    100: '#F1E6DA',
    500: '#8B5E3C',
    700: '#5E3E26',
  },
  wheat: {
    100: '#FBF1D6',
    400: '#E0B94A',
    600: '#B8902A',
  },
  background: '#FAF7F0',
  surface: '#FFFFFF',
  border: '#E5E0D5',
  ink: {
    DEFAULT: '#1F2418',
    muted: '#6B6F63',
  },
  danger: '#B3261E',
  success: '#2E7D32',
  /** Behind the 3D plant. */
  sky: '#EEF3E6',
};

// Dark: deep olive-black surfaces (not pure black, easier on the eyes outdoors at night),
// and the accent scale flipped so "text-primary-700" stays readable on dark pages.
const dark = {
  primary: {
    50: '#222B19',
    100: '#2C3820',
    200: '#40512A',
    500: '#8FA552',
    600: '#617D33',
    700: '#B8CC84',
    900: '#E3ECC9',
  },
  earth: {
    100: '#2E251C',
    500: '#B38A64',
    700: '#E2C3A0',
  },
  wheat: {
    100: '#332B17',
    400: '#8E7430',
    600: '#E0BD62',
  },
  background: '#121510',
  surface: '#1B1F17',
  border: '#2F3529',
  ink: {
    DEFAULT: '#ECEFE6',
    muted: '#A4AB99',
  },
  danger: '#E5534B',
  success: '#5DBB63',
  sky: '#1C2418',
};

/** Walks the palette: [['primary-50', '#F4F6EC'], ..., ['ink', '#1F2418'], ['ink-muted', ...]]. */
function flatten(obj, prefix = '') {
  return Object.entries(obj).flatMap(([key, value]) => {
    const name = key === 'DEFAULT' ? prefix : prefix ? `${prefix}-${key}` : key;
    return typeof value === 'string' ? [[name, value]] : flatten(value, name);
  });
}

/** '#556B2F' → '85 107 47' (the format Tailwind needs for opacity like bg-surface/90). */
function channels(hex) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

/** { '--c-primary-600': '85 107 47', ... } for one palette. */
function cssVars(palette) {
  return Object.fromEntries(flatten(palette).map(([name, hex]) => [`--c-${name}`, channels(hex)]));
}

/** Tailwind color config with the same shape as the palette, every value a CSS variable. */
function tailwindColors(obj = light, prefix = '') {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => {
      const name = key === 'DEFAULT' ? prefix : prefix ? `${prefix}-${key}` : key;
      return [
        key,
        typeof value === 'string'
          ? `rgb(var(--c-${name}) / <alpha-value>)`
          : tailwindColors(value, name),
      ];
    }),
  );
}

module.exports = { palettes: { light, dark }, cssVars, tailwindColors, palette: light };
