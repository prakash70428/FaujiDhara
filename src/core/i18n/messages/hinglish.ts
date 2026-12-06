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
} as const;

export type MessageKey = keyof typeof hinglish;
export type Messages = Record<MessageKey, string>;
