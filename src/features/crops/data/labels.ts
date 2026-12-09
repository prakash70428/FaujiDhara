import type { Lang, Localized } from '@/core/i18n';

import type { Level, Lifecycle, Month, Plant, PlantCategory, Season } from '../domain/types';

import { PLANT_NAME_HI } from './plantNamesHi';

/** Labels for crop data values, in every app language. */

export const CATEGORY_TEXT: Record<PlantCategory, Localized> = {
  vegetable: { hinglish: 'Sabziyan', en: 'Vegetables', hi: 'सब्ज़ियाँ' },
  fruit: { hinglish: 'Phal', en: 'Fruits', hi: 'फल' },
  flower: { hinglish: 'Phool', en: 'Flowers', hi: 'फूल' },
  spice: { hinglish: 'Masale', en: 'Spices', hi: 'मसाले' },
};

export const SEASON_TEXT: Record<Season, Localized> = {
  rabi: { hinglish: 'Rabi', en: 'Rabi (winter)', hi: 'रबी' },
  kharif: { hinglish: 'Kharif', en: 'Kharif (monsoon)', hi: 'खरीफ़' },
  zaid: { hinglish: 'Zaid', en: 'Zaid (summer)', hi: 'ज़ायद' },
  perennial: { hinglish: 'Bahu-varshiya', en: 'Perennial', hi: 'बहुवर्षीय' },
};

export const LEVEL_TEXT: Record<Level, Localized> = {
  low: { hinglish: 'Kam', en: 'Low', hi: 'कम' },
  medium: { hinglish: 'Madhyam', en: 'Medium', hi: 'मध्यम' },
  high: { hinglish: 'Zyada', en: 'High', hi: 'ज़्यादा' },
};

export const SUN_TEXT: Record<Plant['sun'], Localized> = {
  full: { hinglish: 'Poori dhoop', en: 'Full sun', hi: 'पूरी धूप' },
  partial: { hinglish: 'Aadhi dhoop', en: 'Partial sun', hi: 'आंशिक धूप' },
  shade: { hinglish: 'Chhaya', en: 'Shade', hi: 'छाया' },
};

export const LIFECYCLE_TEXT: Record<Lifecycle, Localized> = {
  annual: { hinglish: 'Ek-varshiya', en: 'Annual', hi: 'एकवर्षीय' },
  biennial: { hinglish: 'Do-varshiya', en: 'Biennial', hi: 'द्विवर्षीय' },
  perennial: { hinglish: 'Bahu-varshiya', en: 'Perennial', hi: 'बहुवर्षीय' },
};

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

/** Short month names. Hinglish speakers use the English short forms. */
export const MONTHS: Record<Lang, readonly string[]> = {
  en: MONTHS_EN,
  hinglish: MONTHS_EN,
  // Full names in Hindi: short forms like "दिस" are not commonly understood.
  hi: [
    'जनवरी',
    'फ़रवरी',
    'मार्च',
    'अप्रैल',
    'मई',
    'जून',
    'जुलाई',
    'अगस्त',
    'सितंबर',
    'अक्टूबर',
    'नवंबर',
    'दिसंबर',
  ],
};

export function monthLabel(m: Month, lang: Lang): string {
  return MONTHS[lang][m - 1] ?? '';
}

/** A plant's name in every language. Hindi falls back to the Hinglish name if missing. */
export function plantName(plant: Plant): Localized {
  return { en: plant.name, hinglish: plant.nameHi, hi: PLANT_NAME_HI[plant.id] ?? plant.nameHi };
}

/**
 * The big name and the small second name on cards and the plant page.
 * Each language leads with its own name and shows one familiar alternative.
 */
export function plantNames(plant: Plant, lang: Lang): { primary: string; secondary: string } {
  const n = plantName(plant);
  if (lang === 'en') return { primary: n.en, secondary: n.hinglish };
  if (lang === 'hi') return { primary: n.hi, secondary: n.en };
  return { primary: n.hinglish, secondary: n.en };
}
