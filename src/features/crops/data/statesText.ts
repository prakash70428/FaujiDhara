import type { Localized } from '@/core/i18n';

import type { IndianState } from '../domain/types';

/**
 * State/UT text in every app language. Kept apart from states.ts (crop lists) so
 * translators never touch crop data. Hinglish `name` and `about` come from states.ts;
 * this file adds Hindi names and English + Hindi taglines.
 * `npm run validate:crops` fails if a state is missing here.
 */
export const STATE_TEXT: Record<string, { nameHi: string; aboutEn: string; aboutHi: string }> = {
  'andhra-pradesh': {
    nameHi: 'आंध्र प्रदेश',
    aboutEn:
      'The country\'s "chilli bowl" (Guntur) and a big producer of mango, banana and papaya.',
    aboutHi: 'देश का "चिली बाउल" (गुंटूर) और आम-केला-पपीता का बड़ा उत्पादक।',
  },
  'arunachal-pradesh': {
    nameHi: 'अरुणाचल प्रदेश',
    aboutEn: 'Home of orchids, Ziro kiwi and Tawang apples — organic hill farming.',
    aboutHi: 'ऑर्किड का घर, ज़ीरो की कीवी और तवांग के सेब — पहाड़ी जैविक खेती।',
  },
  assam: {
    nameHi: 'असम',
    aboutEn: 'Fertile Brahmaputra valley — tea, Assam lemon, bhut jolokia and banana.',
    aboutHi: 'ब्रह्मपुत्र की उपजाऊ घाटी — चाय, असम नींबू, भूत जोलोकिया और केला।',
  },
  bihar: {
    nameHi: 'बिहार',
    aboutEn: 'Shahi litchi (Muzaffarpur), makhana and a big vegetable producer.',
    aboutHi: 'शाही लीची (मुज़फ़्फ़रपुर), मखाना और सब्ज़ियों का बड़ा उत्पादक।',
  },
  chhattisgarh: {
    nameHi: 'छत्तीसगढ़',
    aboutEn: '"Rice bowl of India" — Bastar tamarind, Surguja litchi and forest produce.',
    aboutHi: '"धान का कटोरा" — बस्तर की इमली, सरगुजा की लीची और वन उपज।',
  },
  goa: {
    nameHi: 'गोवा',
    aboutEn: 'Cashew, coconut and Mankurad mango — coastal laterite-soil orchards.',
    aboutHi: 'काजू, नारियल और मनकुराद आम — तटीय लाल मिट्टी की बागवानी।',
  },
  gujarat: {
    nameHi: 'गुजरात',
    aboutEn: 'Cumin-fennel (Unjha), Kesar mango, Kutch dates — the seed-spice hub.',
    aboutHi: 'जीरा-सौंफ़ (ऊंझा), केसर आम, कच्छ का खजूर — बीज मसालों का गढ़।',
  },
  haryana: {
    nameHi: 'हरियाणा',
    aboutEn: 'A big vegetable market near Delhi, with kinnow and guava orchards.',
    aboutHi: 'दिल्ली के पास सब्ज़ियों का बड़ा बाज़ार, किन्नू और अमरूद की बागवानी।',
  },
  'himachal-pradesh': {
    nameHi: 'हिमाचल प्रदेश',
    aboutEn: 'The apple state — off-season vegetables, hing and black cumin.',
    aboutHi: 'सेब का प्रदेश — बेमौसमी सब्ज़ियाँ, हींग और काला जीरा की खेती।',
  },
  jharkhand: {
    nameHi: 'झारखंड',
    aboutEn: 'Red plateau soil — vegetables, forest produce and palash-lac farming.',
    aboutHi: 'पठार की लाल मिट्टी — सब्ज़ियाँ, वन उपज और पलाश-लाख की खेती।',
  },
  karnataka: {
    nameHi: 'कर्नाटक',
    aboutEn: 'Coorg spices, Bengaluru flowers and vegetables, and Byadgi chilli.',
    aboutHi: 'कूर्ग के मसाले, बेंगलुरु के फूल-सब्ज़ी और ब्याडगी मिर्च।',
  },
  kerala: {
    nameHi: 'केरल',
    aboutEn: 'The spice garden — black pepper, cardamom, coconut and multi-storey farming.',
    aboutHi: 'मसालों का बाग़ — काली मिर्च, इलायची, नारियल और बहुमंज़िला खेती।',
  },
  'madhya-pradesh': {
    nameHi: 'मध्य प्रदेश',
    aboutEn: 'Top garlic and coriander centre, Burhanpur banana and orange.',
    aboutHi: 'लहसुन-धनिया का सबसे बड़ा केंद्र, बुरहानपुर का केला और संतरा।',
  },
  maharashtra: {
    nameHi: 'महाराष्ट्र',
    aboutEn: 'Nashik grapes and onion, Alphonso mango, Nagpur orange and Sangli turmeric.',
    aboutHi: 'नासिक के अंगूर-प्याज़, अल्फ़ांसो आम, नागपुर संतरा और सांगली की हल्दी।',
  },
  manipur: {
    nameHi: 'मणिपुर',
    aboutEn: 'The Loktak valley — yongchak, black rice and passion fruit.',
    aboutHi: 'लोकटक की घाटी — योंगचक, काला चावल और पैशन फ्रूट।',
  },
  meghalaya: {
    nameHi: 'मेघालय',
    aboutEn: 'Lakadong turmeric, Khasi orange and potato — the hill state of clouds.',
    aboutHi: 'लकाडोंग हल्दी, खासी संतरा और आलू — बादलों का पहाड़ी प्रदेश।',
  },
  mizoram: {
    nameHi: 'मिज़ोरम',
    aboutEn: 'The anthurium capital, Champhai grapes and ginger.',
    aboutHi: 'एंथूरियम की राजधानी, चम्फाई के अंगूर और अदरक।',
  },
  nagaland: {
    nameHi: 'नागालैंड',
    aboutEn: 'Naga chilli (GI), bamboo and the tradition of jhum farming.',
    aboutHi: 'नागा मिर्च (GI), बाँस और झूम खेती की परंपरा।',
  },
  odisha: {
    nameHi: 'ओडिशा',
    aboutEn: 'Kandhamal turmeric (GI), cashew and coastal coconut — a rice and vegetable state.',
    aboutHi: 'कंधमाल हल्दी (GI), काजू और तटीय नारियल — धान और सब्ज़ी का प्रदेश।',
  },
  punjab: {
    nameHi: 'पंजाब',
    aboutEn: "India's granary — kinnow, seed potato and winter vegetables.",
    aboutHi: 'देश का अन्न भंडार — किन्नू, आलू-बीज और सर्दी की सब्ज़ियाँ।',
  },
  rajasthan: {
    nameHi: 'राजस्थान',
    aboutEn: 'Largest seed-spice state — cumin, coriander, fenugreek, fennel; ker-sangri.',
    aboutHi: 'बीज मसालों का सबसे बड़ा प्रदेश — जीरा, धनिया, मेथी, सौंफ़; केर-सांगरी।',
  },
  sikkim: {
    nameHi: 'सिक्किम',
    aboutEn: "India's first 100% organic state — large cardamom, orchids and Sikkim orange.",
    aboutHi: 'देश का पहला 100% जैविक राज्य — बड़ी इलायची, ऑर्किड और सिक्किम संतरा।',
  },
  'tamil-nadu': {
    nameHi: 'तमिलनाडु',
    aboutEn: 'Madurai jasmine, Erode turmeric, Nilgiri vegetables and Theni grapes.',
    aboutHi: 'मदुरै मल्ली, इरोड हल्दी, नीलगिरि की सब्ज़ियाँ और थेनी के अंगूर।',
  },
  telangana: {
    nameHi: 'तेलंगाना',
    aboutEn: 'Nizamabad turmeric, Khammam chilli and vegetable markets near Hyderabad.',
    aboutHi: 'निज़ामाबाद की हल्दी, खम्मम की मिर्च और हैदराबाद के पास सब्ज़ी-बाज़ार।',
  },
  tripura: {
    nameHi: 'त्रिपुरा',
    aboutEn: '"Queen" pineapple (state fruit), jackfruit and rubber-based orchards.',
    aboutHi: '"क्वीन" अनानास (राज्य फल), कटहल और रबर के साथ बागवानी।',
  },
  'uttar-pradesh': {
    nameHi: 'उत्तर प्रदेश',
    aboutEn: 'Largest vegetable and potato producer; Dasheri mango, Allahabadi guava, mint.',
    aboutHi: 'देश का सबसे बड़ा सब्ज़ी-आलू उत्पादक; दशहरी आम, इलाहाबादी अमरूद, पुदीना।',
  },
  uttarakhand: {
    nameHi: 'उत्तराखंड',
    aboutEn: 'Buransh, Malta orange, Dehradun litchi and organic hill spices.',
    aboutHi: 'बुरांश, माल्टा, देहरादून की लीची और पहाड़ी जैविक मसाले।',
  },
  'west-bengal': {
    nameHi: 'पश्चिम बंगाल',
    aboutEn: 'Himsagar mango, Darjeeling orange and tea, and three vegetable crops a year.',
    aboutHi: 'हिमसागर आम, दार्जिलिंग का संतरा-चाय और सब्ज़ियों की तीन फ़सलें।',
  },
  'andaman-nicobar': {
    nameHi: 'अंडमान और निकोबार',
    aboutEn: 'Multi-storey spice farming with coconut and areca; warm, humid climate.',
    aboutHi: 'नारियल-सुपारी के साथ मसालों की बहुमंज़िला खेती; नम और गर्म जलवायु।',
  },
  chandigarh: {
    nameHi: 'चंडीगढ़',
    aboutEn:
      "Urban farming — kitchen gardens, rooftops and nurseries. Zakir Hussain Rose Garden is among Asia's largest.",
    aboutHi: 'शहरी खेती — किचन गार्डन, छत और नर्सरी। ज़ाकिर हुसैन रोज़ गार्डन एशिया के सबसे बड़े गुलाब बागों में।',
  },
  'dnh-dd': {
    nameHi: 'दादरा-नगर हवेली और दमन-दीव',
    aboutEn: 'Coastal and forest area — mango, sapota, coconut and monsoon vegetables.',
    aboutHi: 'तटीय और जंगल वाला इलाका — आम, चीकू, नारियल और बरसाती सब्ज़ियाँ।',
  },
  delhi: {
    nameHi: 'दिल्ली',
    aboutEn: 'Vegetables on the Yamuna floodplain; elsewhere rooftop and kitchen-garden farming.',
    aboutHi: 'यमुना खादर में सब्ज़ियाँ; बाकी छत और किचन गार्डन की शहरी खेती।',
  },
  'jammu-kashmir': {
    nameHi: 'जम्मू और कश्मीर',
    aboutEn: 'Saffron (Pampore), apple, walnut, cherry and Bhaderwah lavender.',
    aboutHi: 'केसर (पंपोर), सेब, अखरोट, चेरी और भद्रवाह का लैवेंडर।',
  },
  ladakh: {
    nameHi: 'लद्दाख',
    aboutEn: 'Cold desert — apricot (chuli), Leh berry and greenhouse vegetables.',
    aboutHi: 'ठंडा रेगिस्तान — चूली (खुबानी), लेह बेरी और ग्रीनहाउस सब्ज़ियाँ।',
  },
  lakshadweep: {
    nameHi: 'लक्षद्वीप',
    aboutEn: 'Coral islands — coconut is the main crop, vegetables in home gardens.',
    aboutHi: 'मूंगे के द्वीप — नारियल मुख्य फ़सल, घर के बग़ीचों में सब्ज़ियाँ।',
  },
  puducherry: {
    nameHi: 'पुदुचेरी',
    aboutEn:
      'Four parts (Puducherry, Karaikal, Mahe, Yanam) — a mix of Tamil, Kerala and Andhra farming.',
    aboutHi: 'चार हिस्से (पुदुचेरी, कराईकल, माहे, यनम) — तमिल-केरल-आंध्र तीनों की खेती का मेल।',
  },
};

export const REGION_TEXT: Record<IndianState['region'], Localized> = {
  North: { en: 'North', hi: 'उत्तर', hinglish: 'North' },
  South: { en: 'South', hi: 'दक्षिण', hinglish: 'South' },
  East: { en: 'East', hi: 'पूर्व', hinglish: 'East' },
  West: { en: 'West', hi: 'पश्चिम', hinglish: 'West' },
  Central: { en: 'Central', hi: 'मध्य', hinglish: 'Central' },
  'North-East': { en: 'North-East', hi: 'पूर्वोत्तर', hinglish: 'North-East' },
  Islands: { en: 'Islands', hi: 'द्वीप', hinglish: 'Islands' },
};

/** All display text for one state, in every language. */
export function stateText(state: IndianState): {
  name: Localized;
  region: Localized;
  about: Localized;
} {
  const t = STATE_TEXT[state.id];
  return {
    name: { en: state.name, hi: t?.nameHi ?? state.name, hinglish: state.name },
    region: REGION_TEXT[state.region],
    about: {
      en: t?.aboutEn ?? state.about,
      hi: t?.aboutHi ?? state.about,
      hinglish: state.about,
    },
  };
}

const allLangs = (v: Localized) => [v.en, v.hi, v.hinglish];

/**
 * Search matches every language at once, so "Punjab", "पंजाब", "South" and "दक्षिण"
 * all work whatever language the app is in. Also matches the Hinglish short name
 * (e.g. "Dilli", "Asom").
 */
export function matchesState(state: IndianState, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const text = stateText(state);
  return [...allLangs(text.name), ...allLangs(text.region), state.nameHi].some((s) =>
    s.toLowerCase().includes(q),
  );
}
