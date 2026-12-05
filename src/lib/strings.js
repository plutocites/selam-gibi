// All user-facing text lives here so adding Amharic / Afaan Oromo / Tigrinya / Somali
// later means adding one more object, not editing every component.

export const strings = {
  en: {
    appName: 'ሰላም ጊቢ',
    navHome: 'Home',
    navResources: 'Resources',
    jumpLabel: 'Jump to a landmark',
    jumpPlaceholder: 'Choose a place',
    jumpButton: 'Go',
    pinsHeading: 'Reports near you',
    pinsEmpty: 'No reports yet. Tap the map to add one.',
    demoBadge: 'Demo data',
    formTitle: 'Report this spot',
    formDescription: 'What did you see?',
    formType: 'Type',
    formPost: 'Post',
    formCancel: 'Cancel',
    locateTitle: 'Go to my location',
    resetDemo: 'Reset demo data',
    'type.no_streetlight': 'No streetlight',
    'type.open_trench': 'Open trench / roadwork',
    'type.flooding': 'Flooding (Kiremt rain)',
    'type.isolated': 'Isolated stretch',
    'type.active_spot': 'Active late-night spot',
    resourcesTitle: 'Safety resources',
    emergencyHeading: 'Emergency numbers',
    police: 'Police',
    ambulance: 'Ambulance',
    fire: 'Fire',
    genderbasedviolence: 'Gender-based violence',
    womanslegalaid: "Women's legal aid",
    tipsHeading: 'Walking safely at night',
    tips: [
      'Stay on busy, lit main roads even if the shortcut is shorter.',
      'Share your trip with someone you trust before you start.',
      'Be extra careful near open trenches and after heavy Kiremt rain.',
      'Head toward an open shop, pharmacy or cafe if you feel followed.',
    ],
  },
}

let currentLang = 'en'
export const setLang = (lang) => { if (strings[lang]) currentLang = lang }
export const t = (key) => strings[currentLang][key] ?? strings.en[key] ?? key
