/** App languages. Hinglish = Hindi words in Roman script, the default. */
export const LANGS = ['hinglish', 'en', 'hi'] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'hinglish';

/** A piece of text in every language, for data (state names, season cards). */
export type Localized = Record<Lang, string>;

/** How each language names itself (always shown in its own script). */
export const LANG_LABEL: Record<Lang, { short: string; long: string }> = {
  en: { short: 'EN', long: 'English' },
  hi: { short: 'हिं', long: 'हिंदी' },
  hinglish: { short: 'Hing', long: 'Hinglish' },
};

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}
