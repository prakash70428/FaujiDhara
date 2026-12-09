/**
 * UI text, Hinglish. This file is the source of truth for the list of keys:
 * en.ts and hi.ts must define every key here, or TypeScript fails the build.
 *
 * Style: natural, everyday Hinglish. Prefer words people actually say
 * ("State search karein") over formal transliterations ("Rajya dhoondhein").
 * `{name}` placeholders are filled by t('key', { name: value }).
 */
export const hinglish = {
  // Tabs
  'tab.feed': 'Feed',
  'tab.khet': 'Khet',
  'tab.fasal': 'Fasal',
  'tab.profile': 'Profile',
  'title.fasal': 'Fasal Calendar',

  // Fasal Calendar
  'fasal.seasonsTitle': 'Fasal ke 3 mausam',
  'fasal.sowing': 'Boai',
  'fasal.harvest': 'Katai',
  'fasal.examples': 'Jaise: {list}',
  'fasal.searchPlaceholder': 'State ya region search karein (jaise: Punjab, South)',
  'fasal.searchLabel': 'State search karein',
  'fasal.sectionStates': 'Rajya ({count})',
  'fasal.sectionUts': 'Kendra Shasit Pradesh ({count})',
  'fasal.emptyTitle': 'Koi state nahi mila',
  'fasal.emptyMessage': 'Doosra naam try karein.',

  // Coming soon
  'soon.badge': 'Jald aa raha hai',
  'soon.toFasal': 'Tab tak Fasal Calendar dekhein',
  'feed.soonTitle': 'Fauji–Kisan Community',
  'feed.soonMessage':
    'Faujiyon aur kisanon ki apni jagah: anubhav share karein, sawaal poochein, ek-doosre se seekhein.',
  'feed.soon1': 'Kheti ke anubhav aur tips, photo ke saath',
  'feed.soon2': 'Sawaal poochein, apne area ke log jawab dein',
  'feed.soon3': 'Apne state aur zile ke posts pehle',
  'feed.soon4': 'Verified Fauji profiles',
  'khet.soonTitle': 'Khet Listings',
  'khet.soonMessage': 'Zameen dene wale aur kheti karne wale seedhe milenge, bina dalaal ke.',
  'khet.soon1': 'Zameen theke, batai ya partnership par dein ya lein',
  'khet.soon2': 'Area, mitti, paani ka source aur photos ke saath listing',
  'khet.soon3': 'State aur zile se filter',
  'khet.soon4': 'Owner se seedha contact',

  // Profile (guest) + settings
  'profile.guestName': 'Mehmaan',
  'profile.guestHint': 'Bina login ke poora Fasal Calendar aur 3D naap use kar sakte hain.',
  'profile.loginSoonTitle': 'Login jald aa raha hai',
  'profile.loginSoonMessage': 'Agle update mein mobile number aur OTP se login hoga. Uske saath:',
  'profile.loginSoon1': 'Fauji ya Kisan ki pehchaan wali profile',
  'profile.loginSoon2': 'Community mein post aur sawaal',
  'profile.loginSoon3': 'Khet listings dena aur dekhna',
  'profile.loginSoon4': 'Verified Fauji badge',
  'profile.about': 'App ke baare mein',
  'profile.privacy': 'Privacy Policy',
  'profile.contact': 'Contact: {email}',
  'profile.version': 'Version {version}',
  'lang.title': 'Bhasha / Language',
  'lang.subtitle': 'App ka text kis bhasha mein dikhe?',
  'lang.switchLabel': 'Bhasha badlein',

  // State page
  'state.kindState': 'Rajya',
  'state.kindUt': 'Kendra Shasit Pradesh',
  'state.sowNowFilter': 'Sirf {month} mein boyi jaane wali',
  'state.emptyTitle': '{month} mein inme se kuch nahi boya jaata',
  'state.emptyMessage': 'Filter hata kar poori list dekhein.',
  'plantCard.sowNow': 'Abhi boyein',
  'plantCard.root': '{value} jad',

  // Plant page
  'plant.companions': 'Saathi paudhe (saath lagayein)',
  'plant.avoid': 'Inse door rakhein',
  'facts.sowing': 'Boai / ropai',
  'facts.harvest': 'Fasal / katai',
  'facts.season': 'Mausam',
  'facts.water': 'Paani',
  'facts.sun': 'Dhoop',
  'facts.lifecycle': 'Jeevan chakra',
  'facts.soil': 'Mitti',
  'months.allYear': 'Saal bhar',
  'tip.title': 'Khet ki salah',
  'tip.disclaimer':
    'Naap aur mahine aam haalaat ke anumaan hain — kism, mitti aur mausam ke hisab se badal sakte hain. Apne nazdeeki Krishi Vigyan Kendra (KVK) se zaroor milayein.',

  // 3D card
  'd3.hint': 'Ek ungli se ghumayein • do ungli se zoom • naap feet (ft) mein',
  'd3.xray': 'Mitti X-Ray',
  'd3.dims': 'Naap',
  'd3.human': 'Insaan (5.5 ft)',
  'd3.stageTitle': 'Badhvar ki avastha',
  'd3.zoomIn': 'Zoom in',
  'd3.zoomOut': 'Zoom out',
  'd3.reset': 'View reset karein',
  'd3.fallback': 'Is phone par 3D nahi chal paaya. Neeche diye gaye naap poori jaankari dete hain.',
  'stage.seedling': 'Paudh',
  'stage.vegetative': 'Badhvar',
  'stage.flowering': 'Phool',
  'stage.harvest': 'Fasal taiyar',
  'stage.years': '{n} saal',
  'stage.mature': 'Poora ({n}+ saal)',
  'dims.above': 'Zameen ke upar',
  'dims.below': 'Zameen ke neeche',
  'dims.height': 'Oonchai',
  'dims.spread': 'Failaav (chaudai)',
  'dims.rootDepth': 'Jad ki gehrai',
  'dims.rootSpread': 'Jad ka failaav',

  // About
  'about.title': 'App ke baare mein',
  'about.tagline':
    'Faujiyon aur Kisanon ke liye kheti ki jaankari: har rajya ki fasal, mausam ke hisaab se buaai, aur paudhon ka asli naap 3D mein.',
  'about.offline': 'Poora app bina internet ke chalta hai.',
  'about.noData': 'Ye version aapki koi bhi personal jaankari nahi leta, na kisi ko bhejta hai.',
  'about.advice':
    'Fasal aur naap ki jaankari aam margdarshan hai. Apne ilaake ke krishi vibhag (KVK) se bhi salah lein.',
  'about.source': 'Source code',

  // Errors and fallback screens
  'error.title': 'Kuch gadbad ho gayi',
  'error.retry': 'Dobara try karein',
  'error.NETWORK': 'Internet connection check karein aur dobara try karein.',
  'error.UNAUTHORIZED': 'Kripya dobara login karein.',
  'error.FORBIDDEN': 'Aapko ye karne ki permission nahi hai.',
  'error.NOT_FOUND': 'Ye cheez nahi mili.',
  'error.VALIDATION': 'Di gayi jaankari check karein.',
  'error.RATE_LIMITED': 'Bahut baar try ho gaya. Ek minute baad dobara try karein.',
  'error.CONFIG': 'App ka setup adhoora hai. Developer se sampark karein.',
  'error.UNKNOWN': 'Kuch gadbad ho gayi. Thodi der baad try karein.',
  'notFound.header': 'Nahi mila',
  'notFound.title': 'Ye page nahi mila',
  'notFound.home': 'Home pe jaayein',

  // Theme
  'theme.title': 'Theme',
  'theme.subtitle': 'App ka rang: din mein light, raat mein dark aankhon ko aaraam deta hai.',
  'theme.system': 'Phone jaisa (System)',
  'theme.light': 'Light',
  'theme.dark': 'Dark',
  'theme.toLight': 'Light theme lagayein',
  'theme.toDark': 'Dark theme lagayein',
} as const;

export type MessageKey = keyof typeof hinglish;
export type Messages = Record<MessageKey, string>;
