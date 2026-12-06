import { en } from './messages/en';
import { hi } from './messages/hi';
import { hinglish, type MessageKey, type Messages } from './messages/hinglish';
import type { Lang, Localized } from './types';

const MESSAGES: Record<Lang, Messages> = { hinglish, en, hi };

export type TranslateVars = Record<string, string | number>;

/** Pure lookup + `{name}` replacement. No React, so it is easy to unit test. */
export function translate(lang: Lang, key: MessageKey, vars?: TranslateVars): string {
  const text = MESSAGES[lang][key] ?? hinglish[key];
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

/** Picks the right language from a data object like { en, hi, hinglish }. */
export function pickLocalized(value: Localized, lang: Lang): string {
  return value[lang] || value.hinglish;
}
