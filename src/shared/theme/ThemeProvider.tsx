import { vars } from 'nativewind';
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';
import { Platform, useColorScheme, View } from 'react-native';

import { kv } from '@/core/storage';

import { cssVars, palettes } from './palette';

export type ThemeMode = 'system' | 'light' | 'dark';
export type Scheme = 'light' | 'dark';
export type Palette = typeof palettes.light;

const STORAGE_KEY = 'faujidhara.theme';
const MODES: readonly ThemeMode[] = ['system', 'light', 'dark'];
const isMode = (v: unknown): v is ThemeMode => MODES.includes(v as ThemeMode);

// Built once: switching theme just picks the other object.
const NATIVE_VARS = { light: vars(cssVars(palettes.light)), dark: vars(cssVars(palettes.dark)) };

type ThemeValue = {
  /** What the user chose. */
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  /** What is shown now ('system' resolved through the phone setting). */
  scheme: Scheme;
  /** Raw hex colors for the current scheme: icons, tab bar, 3D scene. */
  colors: Palette;
};

const ThemeContext = createContext<ThemeValue | null>(null);

/**
 * Light / dark theme for the whole app.
 *
 * Colors are CSS variables (see palette.js). On Android/iOS this provider sets them on a
 * root View with NativeWind's vars(); on web it sets them on <html>, because vars()
 * on web is not documented. Every `bg-surface`, `text-ink`... then follows the theme.
 * Raw colors for props that take a value (icons, navigation) come from useThemeColors().
 */
export function ThemeProvider({ children }: PropsWithChildren) {
  const system = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>(() => {
    const saved = kv.get(STORAGE_KEY);
    return isMode(saved) ? saved : 'system';
  });

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    kv.set(STORAGE_KEY, next);
  }, []);

  const scheme: Scheme = mode === 'system' ? (system === 'dark' ? 'dark' : 'light') : mode;

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const root = document.documentElement;
    for (const [name, value] of Object.entries(cssVars(palettes[scheme]))) {
      root.style.setProperty(name, value);
    }
    root.style.colorScheme = scheme; // native scrollbars and form controls
  }, [scheme]);

  const value = useMemo<ThemeValue>(
    () => ({ mode, setMode, scheme, colors: palettes[scheme] }),
    [mode, setMode, scheme],
  );

  return (
    <ThemeContext value={value}>
      <ThemeScope style={{ flex: 1 }}>{children}</ThemeScope>
    </ThemeContext>
  );
}

/**
 * Applies the theme variables to its subtree. Needed again inside a <Modal>, which
 * renders in its own native window and may not inherit variables from the app root.
 */
export function ThemeScope({ children, style }: PropsWithChildren<{ style?: { flex?: number } }>) {
  const theme = use(ThemeContext);
  const scheme = theme?.scheme ?? 'light';
  if (Platform.OS === 'web') return <View style={style}>{children}</View>;
  return <View style={[style, NATIVE_VARS[scheme]]}>{children}</View>;
}

export function useTheme(): ThemeValue {
  const value = use(ThemeContext);
  if (!value) throw new Error('useTheme must be used inside <ThemeProvider>');
  return value;
}

/**
 * Raw colors for the current theme, for props that need a value instead of a class.
 * Outside the provider (e.g. the crash screen that replaces a broken layout) it returns
 * the light palette instead of throwing.
 */
export function useThemeColors(): Palette {
  return use(ThemeContext)?.colors ?? palettes.light;
}
