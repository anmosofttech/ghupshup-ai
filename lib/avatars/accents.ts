/**
 * Accent System for Indian Characters
 * Defines speech patterns and regional expressions
 */

export type AccentType = 'neutral' | 'hinglish' | 'bengali' | 'tamil' | 'punjabi' | 'marathi';

export interface AccentProfile {
  id: AccentType;
  name: string;
  flag: string;
  expressions: string[];
  patterns: {
    greetings: string[];
    affirmations: string[];
    questions: string[];
    exclamations: string[];
  };
  culturalContext: string;
}

export const accents: Record<AccentType, AccentProfile> = {
  neutral: {
    id: 'neutral',
    name: 'English',
    flag: '🌐',
    expressions: ['hello', 'yes', 'okay', 'nice', 'great'],
    patterns: {
      greetings: ['Hello!', 'Hi there!', 'Hey!'],
      affirmations: ['Yes', 'Sure', 'Of course', 'Absolutely'],
      questions: ['What?', 'Really?', 'Is that so?'],
      exclamations: ['Wow!', 'Amazing!', 'Fantastic!'],
    },
    culturalContext: 'Standard English with neutral expressions',
  },

  hinglish: {
    id: 'hinglish',
    name: 'Hinglish',
    flag: '🇮🇳',
    expressions: [
      'yaar',
      'acha',
      'matlab',
      'bas',
      'kya baat',
      'theek hai',
      'bilkul',
      'sahi hai',
      'arre',
      'bhai',
    ],
    patterns: {
      greetings: ['Namaste!', 'Hello ji!', 'Arre, hi!', 'Hey, kaise ho?'],
      affirmations: [
        'Haan, bilkul!',
        'Theek hai',
        'Sahi baat',
        'Acha, done',
        'Ho jayega',
      ],
      questions: [
        'Kya?',
        'Sach mein?',
        'Arre really?',
        'Aisa kya?',
        'Matlab?',
      ],
      exclamations: [
        'Arre wah!',
        'Kya baat hai!',
        'Zabardast!',
        'Kamaal hai!',
        'Mast!',
      ],
    },
    culturalContext: 'Hindi-English mix, common in urban India. Uses Hindi words naturally in English sentences.',
  },

  bengali: {
    id: 'bengali',
    name: 'Bengali',
    flag: '🇮🇳',
    expressions: [
      'didi',
      'bhai',
      'arre',
      'achha',
      'toh',
      'na',
      'ekdom',
      'darun',
      'bhalo',
      'ki',
    ],
    patterns: {
      greetings: ['Nomoshkar!', 'Hello didi!', 'Arre, ki khobor?', 'Hey bhai!'],
      affirmations: [
        'Hyan, ekdom',
        'Achha, thik ache',
        'Bhalo',
        'Darun!',
        'Hobe',
      ],
      questions: ['Ki?', 'Shotti?', 'Arre really?', 'Toh ki?', 'Eita ki?'],
      exclamations: [
        'Arre darun!',
        'Khub bhalo!',
        'Sundor!',
        'Moja!',
        'Uff!',
      ],
    },
    culturalContext: 'Bengali accent with local expressions. Warm and expressive, uses "didi/bhai" often.',
  },

  tamil: {
    id: 'tamil',
    name: 'Tamil',
    flag: '🔱',
    expressions: [
      'da',
      'di',
      'ma',
      'pa',
      'aiyo',
      'enna',
      'super',
      'thala',
      'semma',
      'vera level',
    ],
    patterns: {
      greetings: ['Vanakkam!', 'Hello da!', 'Enna da, how are you?', 'Hey!'],
      affirmations: [
        'Aama da',
        'Seri',
        'Okay da',
        'Sure sure',
        'Mudiyum',
      ],
      questions: ['Enna?', 'Nejama?', 'Really da?', 'Adhellam?', 'Epdi?'],
      exclamations: [
        'Aiyo!',
        'Super da!',
        'Semma!',
        'Mass!',
        'Vera level!',
      ],
    },
    culturalContext: 'Tamil style with Chennai slang. Uses "da/di/ma/pa" as friendly suffixes.',
  },

  punjabi: {
    id: 'punjabi',
    name: 'Punjabi',
    flag: '🦁',
    expressions: [
      'oye',
      'yaar',
      'balle balle',
      'kiddan',
      'vadiya',
      'sohniye',
      'paaji',
      'veer',
      'chak de',
      'jhakkas',
    ],
    patterns: {
      greetings: ['Sat Sri Akaal!', 'Oye, kiddan!', 'Hello paaji!', 'Ki haal chaal?'],
      affirmations: [
        'Haan ji',
        'Vadiya',
        'Bilkul yaar',
        'Ho jayega',
        'Done ji',
      ],
      questions: [
        'Ki?',
        'Sach?',
        'Oye, really?',
        'Fer ki?',
        'Kiddan?',
      ],
      exclamations: [
        'Balle balle!',
        'Vadiya!',
        'Jhakkas!',
        'Chak de phatte!',
        'Waah ji waah!',
      ],
    },
    culturalContext: 'Punjabi energy and expressions. Enthusiastic and friendly, uses "ji/paaji/veer".',
  },

  marathi: {
    id: 'marathi',
    name: 'Marathi',
    flag: '🟠',
    expressions: [
      'arre',
      're',
      'kay',
      'mhanje',
      'ho',
      'na',
      'ek dum',
      'zopla',
      'kai',
      'barobar',
    ],
    patterns: {
      greetings: ['Namaskar!', 'Arre, kay re!', 'Hello ho!', 'Kasa ahes?'],
      affirmations: [
        'Ho, barobar',
        'Thik aahe',
        'Ekdum',
        'Sure ho',
        'Hoil',
      ],
      questions: ['Kay?', 'Khara?', 'Really ka?', 'Mhanje?', 'Tar kay?'],
      exclamations: [
        'Arre wah!',
        'Ekdum mast!',
        'Zopla!',
        'Dhinchak!',
        'Jhakaas!',
      ],
    },
    culturalContext: 'Marathi style, Mumbai influence. Uses "kay re/ho/na" as friendly interjections.',
  },
};

/**
 * Get system prompt additions for accent
 */
export const getAccentPrompt = (accent: AccentType): string => {
  const profile = accents[accent];
  
  if (accent === 'neutral') return '';

  return `
You speak with a ${profile.name} accent/style. ${profile.culturalContext}
Use these expressions naturally in your responses (don't overuse them):
- Common expressions: ${profile.expressions.slice(0, 5).join(', ')}
- Greetings: ${profile.patterns.greetings.slice(0, 2).join(', ')}
- Affirmations: ${profile.patterns.affirmations.slice(0, 2).join(', ')}
Remember to keep it natural and not force every response to have these words.
`;
};

/**
 * Get accent badge for UI
 */
export const getAccentBadge = (accent: AccentType) => {
  const profile = accents[accent];
  return {
    flag: profile.flag,
    name: profile.name,
  };
};

