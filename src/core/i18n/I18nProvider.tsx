import { createContext, use, useCallback, useMemo, useState, type PropsWithChildren } from 'react';

import { kv } from '../storage';

import type { MessageKey } from './messages/hinglish';
import { pickLocalized, translate, type TranslateVars } from './translate';
import { DEFAULT_LANG, isLang, type Lang, type Localized } from './types';

const STORAGE_KEY = 'faujidhara.lang';

/**
 * The saved language, read straight from storage. For code that may run outside the
 * provider, such as the crash screen or plain functions like getUserMessage().
 */
export function savedLang(): Lang {
  const saved = kv.get(STORAGE_KEY);
  return isLang(saved) ? saved : DEFAULT_LANG;
}

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** UI text: t('fasal.seasonsTitle'), t('fasal.sectionStates', { count: 28 }). */
  t: (key: MessageKey, vars?: TranslateVars) => string;
  /** Data text: pick(state.name) for a { en, hi, hinglish } object. */
  pick: (value: Localized) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

/**
 * Holds the app language. The saved choice is read synchronously on start, so the
 * first frame is already in the right language. Changing it re-renders every screen.
 */
export function I18nProvider({ children }: PropsWithChildren) {
  const [lang, setLangState] = useState<Lang>(savedLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    kv.set(STORAGE_KEY, next);
  }, []);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang,
      t: (key, vars) => translate(lang, key, vars),
      pick: (v) => pickLocalized(v, lang),
    }),
    [lang, setLang],
  );

  return <I18nContext value={value}>{children}</I18nContext>;
}

export function useI18n(): I18nValue {
  const value = use(I18nContext);
  if (!value) throw new Error('useI18n must be used inside <I18nProvider>');
  return value;
}
