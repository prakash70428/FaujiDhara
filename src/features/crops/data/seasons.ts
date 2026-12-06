import type { Localized } from '@/core/i18n';

import type { Season } from '../domain/types';

/** The three Indian cropping seasons, shown at the top of the Fasal tab. */
export const SEASON_GUIDE: readonly {
  key: Exclude<Season, 'perennial'>;
  title: Localized;
  sowing: Localized;
  harvest: Localized;
  weather: Localized;
  examples: Localized;
  color: string;
}[] = [
  {
    key: 'kharif',
    title: { hinglish: 'Kharif (Barsaat)', en: 'Kharif (Monsoon)', hi: 'खरीफ़ (बरसात)' },
    sowing: { hinglish: 'Jun–Jul', en: 'Jun–Jul', hi: 'जून–जुलाई' },
    harvest: { hinglish: 'Sep–Oct', en: 'Sep–Oct', hi: 'सितंबर–अक्टूबर' },
    weather: {
      hinglish: 'Garmi + zyada paani',
      en: 'Warm weather + heavy rain',
      hi: 'गर्मी + ज़्यादा पानी',
    },
    examples: {
      hinglish: 'Dhaan, makka, kapaas, soyabean, bhindi',
      en: 'Paddy, maize, cotton, soybean, okra',
      hi: 'धान, मक्का, कपास, सोयाबीन, भिंडी',
    },
    color: '#2E7D32',
  },
  {
    key: 'rabi',
    title: { hinglish: 'Rabi (Sardi)', en: 'Rabi (Winter)', hi: 'रबी (सर्दी)' },
    sowing: { hinglish: 'Oct–Dec', en: 'Oct–Dec', hi: 'अक्टूबर–दिसंबर' },
    harvest: { hinglish: 'Mar–May', en: 'Mar–May', hi: 'मार्च–मई' },
    weather: {
      hinglish: 'Badhne mein thand, pakne mein garmi',
      en: 'Cool while growing, warm while ripening',
      hi: 'बढ़ने में ठंड, पकने में गर्मी',
    },
    examples: {
      hinglish: 'Gehun, chana, sarson, matar, aloo',
      en: 'Wheat, gram, mustard, peas, potato',
      hi: 'गेहूँ, चना, सरसों, मटर, आलू',
    },
    color: '#1565C0',
  },
  {
    key: 'zaid',
    title: { hinglish: 'Zaid (Garmi)', en: 'Zaid (Summer)', hi: 'ज़ायद (गर्मी)' },
    sowing: { hinglish: 'Feb–Apr', en: 'Feb–Apr', hi: 'फ़रवरी–अप्रैल' },
    harvest: { hinglish: 'May–Jun', en: 'May–Jun', hi: 'मई–जून' },
    weather: {
      hinglish: 'Garm aur sookha, kam din ki fasal',
      en: 'Hot and dry, short-duration crops',
      hi: 'गर्म और सूखा, कम दिन की फ़सल',
    },
    examples: {
      hinglish: 'Tarbooz, kharbooja, kheera, karela, moong',
      en: 'Watermelon, muskmelon, cucumber, bitter gourd, moong',
      hi: 'तरबूज़, ख़रबूज़ा, खीरा, करेला, मूँग',
    },
    color: '#EF6C00',
  },
];
