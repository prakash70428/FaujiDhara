import { useMemo } from 'react';

import { useI18n } from '@/core/i18n';

import { cropRepository } from '../data/cropRepository';
import { matchesState, stateText } from '../data/statesText';
import type { IndianState } from '../domain/types';

export type StateSection = { title: string; data: IndianState[] };

/** Sections for the Fasal tab: states and UTs, sorted A→Z in the current language. */
export function useStateDirectory(query: string): StateSection[] {
  const { t, pick, lang } = useI18n();

  return useMemo(() => {
    const { states, uts } = cropRepository.listStates();
    const byLocalName = (a: IndianState, b: IndianState) =>
      pick(stateText(a).name).localeCompare(pick(stateText(b).name), lang === 'hi' ? 'hi' : 'en');
    const prepare = (list: IndianState[]) =>
      list.filter((s) => matchesState(s, query)).sort(byLocalName);

    return [
      { title: t('fasal.sectionStates', { count: states.length }), data: prepare(states) },
      { title: t('fasal.sectionUts', { count: uts.length }), data: prepare(uts) },
    ].filter((section) => section.data.length > 0);
  }, [query, t, pick, lang]);
}
