export type SongNoteStep = {
  noteId: string;
  durationMs: number;
};

export type SongLine = {
  label: string;
  lyricHint: string;
  steps: SongNoteStep[];
};

export type HarmoniumSong = {
  slug: string;
  title: string;
  artist: string;
  category: 'Bollywood' | 'Bhajan & Aarti' | 'Patriotic' | 'Classical';
  difficulty: 'Beginner' | 'Easy' | 'Intermediate';
  scale: string;
  ragaOrThaat: string;
  tempoBpm: number;
  transpose: number;
  summary: string;
  description: string;
  keywords: string;
  tips: string[];
  lines: SongLine[];
  faqs: Array<{ question: string; answer: string }>;
};

export const HARMONIUM_SONGS: HarmoniumSong[] = [
  {
    slug: 'tum-hi-ho',
    title: 'Tum Hi Ho',
    artist: 'Aashiqui 2 (Arijit Singh)',
    category: 'Bollywood',
    difficulty: 'Easy',
    scale: 'C-based practice excerpt (mixed Ga and komal Ga)',
    ragaOrThaat: 'Simplified practice arrangement',
    tempoBpm: 94,
    transpose: 0,
    summary:
      'Play the signature Tum Hi Ho chorus on web harmonium with interactive Sargam notes, laptop keycaps, and slow demo playback.',
    description:
      'Learn Tum Hi Ho harmonium notes in Sargam (Sa Re Ga Ma) and western notation. Play along directly on our free web harmonium keyboard with highlighted keys and tempo control.',
    keywords:
      'tum hi ho harmonium notes, tum hi ho sargam notes, tum hi ho web harmonium, aashiqui 2 harmonium notes',
    tips: [
      'This excerpt mixes Ga and komal Ga, and uses komal Dha in the chorus. Follow each printed pitch rather than assuming a fixed minor scale.',
      'Start at 0.6x or 0.8x speed and hold the final note of each phrase smoothly before moving on.',
      'Use a quiet Sa-Pa drone to keep the reference tonic steady.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Hum tere bin ab reh nahi sakte',
        steps: [
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'g4', durationMs: 520 },
          { noteId: 'g4', durationMs: 360 },
          { noteId: 'f4', durationMs: 380 },
          { noteId: 'dsharp4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 650 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Tere bina kya wajood mera',
        steps: [
          { noteId: 'c4', durationMs: 380 },
          { noteId: 'd4', durationMs: 380 },
          { noteId: 'dsharp4', durationMs: 460 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'dsharp4', durationMs: 380 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
      {
        label: 'Chorus',
        lyricHint: 'Kyunki tum hi ho, ab tum hi ho',
        steps: [
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'gsharp4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'dsharp4', durationMs: 560 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'dsharp4', durationMs: 420 },
          { noteId: 'd4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which scale is easiest for playing Tum Hi Ho on harmonium?',
        answer:
          'This practice excerpt uses C as Sa, with mixed Ga and komal Ga. Transpose shifts every sounding note by a semitone per step; choose a comfortable key rather than assuming it matches a particular recording.',
      },
      {
        question: 'Can I play Tum Hi Ho on a laptop keyboard?',
        answer:
          'Yes. Press Play Demo above to watch the highlighted keys, then follow the QWERTY keycaps shown under each Sargam note.',
      },
    ],
  },
  {
    slug: 'kal-ho-naa-ho',
    title: 'Kal Ho Naa Ho',
    artist: 'Sonu Nigam (Shankar–Ehsaan–Loy)',
    category: 'Bollywood',
    difficulty: 'Beginner',
    scale: 'C Major (All Shuddha Swaras)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 88,
    transpose: 0,
    summary:
      'One of the easiest Bollywood melodies for harmonium beginners, using clean Shuddha (white-key) Sargam notes.',
    description:
      'Play Kal Ho Naa Ho harmonium notes online with Sa Re Ga Ma Sargam labels, western notes, and interactive keyboard playback.',
    keywords:
      'kal ho naa ho harmonium notes, kal ho naa ho sargam notes, easy bollywood harmonium notes',
    tips: [
      'Every note in this beginner arrangement sits on white keys (Bilawal Thaat), making it ideal for your first song.',
      'Focus on smooth transitions between Ga, Ma, and Pa without lifting your fingers abruptly.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Har ghadi badal rahi hai roop zindagi',
        steps: [
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 520 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'e4', durationMs: 650 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Chhaaon hai kabhi, kabhi hai dhoop zindagi',
        steps: [
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 520 },
          { noteId: 'b4', durationMs: 420 },
          { noteId: 'a4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 650 },
        ],
      },
      {
        label: 'Chorus',
        lyricHint: 'Jo hai samaa, kal ho naa ho',
        steps: [
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'c5', durationMs: 560 },
          { noteId: 'b4', durationMs: 420 },
          { noteId: 'a4', durationMs: 420 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 700 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Kal Ho Naa Ho good for harmonium beginners?',
        answer:
          'Yes. Its slow tempo and Bilawal Thaat (all natural notes) make it one of the best starter melodies for learning Sargam flow.',
      },
    ],
  },
  {
    slug: 'jana-gana-mana',
    title: 'Jana Gana Mana',
    artist: 'Indian National Anthem (Rabindranath Tagore)',
    category: 'Patriotic',
    difficulty: 'Beginner',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Raag Alhaiya Bilawal',
    tempoBpm: 100,
    transpose: 0,
    summary:
      'Practice Jana Gana Mana harmonium notes with clear Sa Re Ga Ma notation and authentic Alhaiya Bilawal phrasing.',
    description:
      'Learn Jana Gana Mana on web harmonium with complete Sargam notes (Sa Re Ga Ma Pa Dha Ni), laptop keyboard keys, and interactive audio playback.',
    keywords:
      'jana gana mana harmonium notes, national anthem harmonium notes, jana gana mana sargam notes',
    tips: [
      'Keep a steady march-like tempo so every syllable lands evenly on the beat.',
      'Practice Line 1 and Line 2 slowly until the leap from Ga to Pa feels natural.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Jana gana mana adhinayaka jaya he',
        steps: [
          { noteId: 'c4', durationMs: 380 },
          { noteId: 'd4', durationMs: 380 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'd4', durationMs: 380 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'f4', durationMs: 620 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Bharata bhagya vidhata',
        steps: [
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'd4', durationMs: 380 },
          { noteId: 'd4', durationMs: 380 },
          { noteId: 'b3', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 700 },
        ],
      },
      {
        label: 'Line 3',
        lyricHint: 'Punjaba Sindhu Gujarata Maratha',
        steps: [
          { noteId: 'c4', durationMs: 420 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'fsharp4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 420 },
          { noteId: 'g4', durationMs: 640 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which raga is Jana Gana Mana based on?',
        answer:
          'Jana Gana Mana is set in Raag Alhaiya Bilawal, which primarily uses Shuddha Swaras with an occasional touch of Tivra Ma or Komal Ni.',
      },
    ],
  },
  {
    slug: 'arz-kiya-hai',
    title: 'Arz Kiya Hai',
    artist: 'Popular Harmonium Practice Melody',
    category: 'Bollywood',
    difficulty: 'Easy',
    scale: 'C Major / Natural Scale',
    ragaOrThaat: 'Bilawal / Khamaj Feel',
    tempoBpm: 92,
    transpose: 0,
    summary:
      'Practice the viral Arz Kiya Hai web harmonium notes with interactive Sargam keys and laptop keyboard shortcuts.',
    description:
      'Play Arz Kiya Hai web harmonium notes online. Follow highlighted Sa Re Ga Ma keys, western notes, and QWERTY shortcuts in your browser.',
    keywords:
      'arz kiya hai web harmonium notes, arz kiya hai harmonium notes, arz kiya hai sargam notes',
    tips: [
      'Keep your right hand relaxed across middle-octave Sa, Re, Ga, Ma, and Pa.',
      'Use double-reed mode for a richer acoustic harmonium tone.',
    ],
    lines: [
      {
        label: 'Opening Phrase',
        lyricHint: 'Arz kiya hai...',
        steps: [
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'a4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 620 },
        ],
      },
      {
        label: 'Response Phrase',
        lyricHint: 'Main theme resolution',
        steps: [
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I play Arz Kiya Hai on mobile?',
        answer:
          'Yes. Tap Play Demo to hear the melody and watch the highlighted keys, then play directly on the touch harmonium surface.',
      },
    ],
  },
  {
    slug: 'om-jai-jagdish-hare',
    title: 'Om Jai Jagdish Hare',
    artist: 'Traditional Hindu Aarti',
    category: 'Bhajan & Aarti',
    difficulty: 'Beginner',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 96,
    transpose: 0,
    summary:
      'Play the classic Om Jai Jagdish Hare Aarti on web harmonium with easy beginner Sargam notes and live demo playback.',
    description:
      'Learn Om Jai Jagdish Hare harmonium notes in Sa Re Ga Ma Sargam notation. Practice devotional Aarti melodies free in your browser.',
    keywords:
      'om jai jagdish hare harmonium notes, aarti harmonium notes, bhajan harmonium sargam',
    tips: [
      'Aarti melodies rely on clear, steady phrasing—avoid rushing the sustained Pa and Sa notes.',
      'Enable Room Reverb and Double Reed for a warm temple-style harmonium sound.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Om jai Jagdish hare',
        steps: [
          { noteId: 'c4', durationMs: 520 },
          { noteId: 'c4', durationMs: 360 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 620 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Swami jai Jagdish hare',
        steps: [
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'g4', durationMs: 480 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 620 },
        ],
      },
      {
        label: 'Line 3',
        lyricHint: 'Bhakt jano ke sankat, kshan mein door kare',
        steps: [
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 700 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Om Jai Jagdish Hare easy to play on harmonium?',
        answer:
          'Yes. It stays within a compact 6-note range (Sa to Dha) on all white keys, making it perfect for beginners and devotional singing.',
      },
    ],
  },
  {
    slug: 'achyutam-keshavam',
    title: 'Achyutam Keshavam',
    artist: 'Traditional Krishna Bhajan',
    category: 'Bhajan & Aarti',
    difficulty: 'Beginner',
    scale: 'C Major (Bilawal / Bhupali feel)',
    ragaOrThaat: 'Bhupali / Bilawal',
    tempoBpm: 92,
    transpose: 0,
    summary:
      'A peaceful Krishna bhajan with repetitive, meditative Sargam phrases that are easy to memorize on web harmonium.',
    description:
      'Practice Achyutam Keshavam harmonium notes with Sa Re Ga Ma Sargam labels, audio playback, and Tanpura drone support.',
    keywords:
      'achyutam keshavam harmonium notes, krishna bhajan harmonium notes, easy bhajan sargam',
    tips: [
      'Repeat each line twice while singing along to build ear-to-finger coordination.',
      'Use Transpose to shift Sa to your comfortable vocal scale before rehearsing.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Achyutam Keshavam Krishna Damodaram',
        steps: [
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'g4', durationMs: 400 },
          { noteId: 'g4', durationMs: 400 },
          { noteId: 'a4', durationMs: 440 },
          { noteId: 'g4', durationMs: 400 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'c4', durationMs: 640 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Rama Narayanam Janaki Vallabham',
        steps: [
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'g4', durationMs: 440 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'c4', durationMs: 400 },
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which Tanpura drone works best with Achyutam Keshavam?',
        answer:
          'Use the Sa–Pa drone mode so the fifth (Pa / G) supports the bright pentatonic melody.',
      },
    ],
  },
  {
    slug: 'raghupati-raghav-raja-ram',
    title: 'Raghupati Raghav Raja Ram',
    artist: 'Traditional Ram Dhun',
    category: 'Bhajan & Aarti',
    difficulty: 'Beginner',
    scale: 'C Major (Khamaj / Bilawal)',
    ragaOrThaat: 'Raag Mishra Pilu / Bilawal',
    tempoBpm: 96,
    transpose: 0,
    summary:
      'Learn the timeless Ram Dhun bhajan on online harmonium with step-by-step Sargam notes and kirtan-ready drone.',
    description:
      'Play Raghupati Raghav Raja Ram harmonium notes in your browser with interactive Sargam keyboard highlighting and slow practice mode.',
    keywords:
      'raghupati raghav raja ram harmonium notes, ram dhun harmonium notes, kirtan harmonium notes',
    tips: [
      'Great for group kirtan call-and-response: play Line 1, pause, and repeat.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Raghupati Raghav Raja Ram',
        steps: [
          { noteId: 'c4', durationMs: 400 },
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'f4', durationMs: 400 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'd4', durationMs: 620 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Patita Pavan Sita Ram',
        steps: [
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can beginners play Raghupati Raghav Raja Ram in 5 minutes?',
        answer:
          'Yes. It uses only five adjacent white keys (Sa, Re, Ga, Ma, Pa), making it one of the fastest bhajans to learn.',
      },
    ],
  },
  {
    slug: 'lag-ja-gale',
    title: 'Lag Ja Gale',
    artist: 'Lata Mangeshkar (Madan Mohan)',
    category: 'Bollywood',
    difficulty: 'Intermediate',
    scale: 'C / Raag Pahadi Feel',
    ragaOrThaat: 'Raag Pahadi',
    tempoBpm: 76,
    transpose: 0,
    summary:
      'Practice the expressive opening of Lag Ja Gale on web harmonium with slow, legato Sargam phrasing.',
    description:
      'Learn Lag Ja Gale harmonium notes online with Sa Re Ga Ma Sargam labels, western notes, and interactive demo playback.',
    keywords:
      'lag ja gale harmonium notes, lag ja gale sargam notes, lata mangeshkar harmonium notes',
    tips: [
      'Play at 0.6x or 0.8x speed first to master the smooth glide across Pa, Dha, and upper Sa.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Lag ja gale ke phir ye haseen raat ho na ho',
        steps: [
          { noteId: 'e4', durationMs: 460 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'a4', durationMs: 520 },
          { noteId: 'g4', durationMs: 440 },
          { noteId: 'e4', durationMs: 440 },
          { noteId: 'd4', durationMs: 440 },
          { noteId: 'c4', durationMs: 460 },
          { noteId: 'd4', durationMs: 460 },
          { noteId: 'e4', durationMs: 700 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Shayad phir is janam mein mulaqaat ho na ho',
        steps: [
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'c5', durationMs: 540 },
          { noteId: 'a4', durationMs: 440 },
          { noteId: 'g4', durationMs: 440 },
          { noteId: 'e4', durationMs: 440 },
          { noteId: 'd4', durationMs: 440 },
          { noteId: 'c4', durationMs: 720 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which raga inspires Lag Ja Gale?',
        answer:
          'Lag Ja Gale draws strongly from Raag Pahadi, known for its gentle pentatonic movement and lyrical phrasing.',
      },
    ],
  },
  {
    slug: 'tujhe-dekha-to',
    title: 'Tujhe Dekha To',
    artist: 'DDLJ (Kumar Sanu & Lata Mangeshkar)',
    category: 'Bollywood',
    difficulty: 'Easy',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 94,
    transpose: 0,
    summary:
      'Play the iconic DDLJ melody Tujhe Dekha To on web harmonium with clean Sargam keys and laptop shortcuts.',
    description:
      'Interactive Tujhe Dekha To harmonium notes in Sa Re Ga Ma Sargam and western notation. Play directly in your browser.',
    keywords:
      'tujhe dekha to harmonium notes, ddlj harmonium notes, tujhe dekha to sargam notes',
    tips: [
      'Notice how the opening leaps cleanly from middle Sa up to Pa and Dha—keep your wrist steady.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Tujhe dekha to ye jaana sanam',
        steps: [
          { noteId: 'c4', durationMs: 380 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'f4', durationMs: 380 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'c4', durationMs: 650 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Pyaar hota hai deewana sanam',
        steps: [
          { noteId: 'c4', durationMs: 380 },
          { noteId: 'a4', durationMs: 480 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 650 },
        ],
      },
    ],
    faqs: [
      {
        question:
          'Can I switch between Sargam and Western notes for Tujhe Dekha To?',
        answer:
          'Yes. Toggle the Labels control on the harmonium keyboard at any time to view C D E F G or Sa Re Ga Ma Pa.',
      },
    ],
  },
  {
    slug: 'channa-mereya',
    title: 'Channa Mereya',
    artist: 'Ae Dil Hai Mushkil (Arijit Singh)',
    category: 'Bollywood',
    difficulty: 'Easy',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 92,
    transpose: 0,
    summary:
      'Learn the heartfelt Channa Mereya chorus on web harmonium with step-by-step Sargam highlights.',
    description:
      'Play Channa Mereya harmonium notes online with interactive Sa Re Ga Ma keyboard playback, western notes, and practice tips.',
    keywords:
      'channa mereya harmonium notes, channa mereya sargam notes, arijit singh harmonium notes',
    tips: [
      'Hold the repeated Ga and Pa notes smoothly so the chorus feels lyrical rather than choppy.',
    ],
    lines: [
      {
        label: 'Chorus 1',
        lyricHint: 'Accha chalta hoon, duaon mein yaad rakhna',
        steps: [
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'f4', durationMs: 400 },
          { noteId: 'g4', durationMs: 480 },
          { noteId: 'g4', durationMs: 400 },
          { noteId: 'a4', durationMs: 420 },
          { noteId: 'g4', durationMs: 400 },
          { noteId: 'f4', durationMs: 400 },
          { noteId: 'e4', durationMs: 620 },
        ],
      },
      {
        label: 'Chorus 2',
        lyricHint: 'Channa mereya mereya',
        steps: [
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Channa Mereya need black keys on harmonium?',
        answer:
          'In this C-scale beginner arrangement, all chorus notes are white keys so you can learn the melody quickly before transposing.',
      },
    ],
  },
  {
    slug: 'kesariya',
    title: 'Kesariya',
    artist: 'Brahmastra (Arijit Singh)',
    category: 'Bollywood',
    difficulty: 'Easy',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 94,
    transpose: 0,
    summary:
      'Play the catchy Kesariya tera ishq hai piya hook on web harmonium with instant Sargam highlighting.',
    description:
      'Practice Kesariya harmonium notes online using our free web harmonium with Sa Re Ga Ma labels, western notation, and audio demo.',
    keywords:
      'kesariya harmonium notes, kesariya sargam notes, brahmastra harmonium notes',
    tips: [
      'Practice the rising Ga-Pa-Dha movement slowly before joining the two example phrases.',
    ],
    lines: [
      {
        label: 'Hook 1',
        lyricHint: 'Kesariya tera ishq hai piya',
        steps: [
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'g4', durationMs: 380 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'c4', durationMs: 640 },
        ],
      },
      {
        label: 'Hook 2',
        lyricHint: 'Rang jaaun jo main haath lagaaun',
        steps: [
          { noteId: 'd4', durationMs: 380 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'f4', durationMs: 400 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'd4', durationMs: 640 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I connect a MIDI keyboard to practice Kesariya?',
        answer:
          'Yes. Use the homepage or Practice Workbench MIDI panel on Chrome or Edge to play Kesariya with an external MIDI controller.',
      },
    ],
  },
  {
    slug: 'raag-yaman-alankar',
    title: 'Raag Yaman Aroha, Avaroha & Alankar',
    artist: 'Hindustani Classical Practice',
    category: 'Classical',
    difficulty: 'Beginner',
    scale: 'Kalyan Thaat (Tivra Ma / F#)',
    ragaOrThaat: 'Raag Yaman (Kalyan Thaat)',
    tempoBpm: 84,
    transpose: 0,
    summary:
      'Essential evening raga practice: Raag Yaman Aroha, Avaroha, Pakad, and daily Alankar drill with Tivra Ma.',
    description:
      'Practice Raag Yaman harmonium notes online. Master Aroha, Avaroha, and Pakad with Tivra Ma (F#), Tanpura drone, and interactive playback.',
    keywords:
      'raag yaman harmonium notes, yaman alankar sargam, kalyan thaat harmonium, indian classical harmonium practice',
    tips: [
      'Raag Yaman uses Tivra Ma (Ma♯ / F# / key 7) instead of Shuddha Ma.',
      'Turn on the Sa–Pa Tanpura drone and sing each swara clearly before pressing the next key.',
    ],
    lines: [
      {
        label: 'Aroha (Ascending)',
        lyricHint: 'Ni Re Ga Ma♯ Dha Ni Sa′',
        steps: [
          { noteId: 'b3', durationMs: 480 },
          { noteId: 'd4', durationMs: 480 },
          { noteId: 'e4', durationMs: 480 },
          { noteId: 'fsharp4', durationMs: 480 },
          { noteId: 'a4', durationMs: 480 },
          { noteId: 'b4', durationMs: 480 },
          { noteId: 'c5', durationMs: 700 },
        ],
      },
      {
        label: 'Avaroha (Descending)',
        lyricHint: 'Sa′ Ni Dha Pa Ma♯ Ga Re Sa',
        steps: [
          { noteId: 'c5', durationMs: 480 },
          { noteId: 'b4', durationMs: 480 },
          { noteId: 'a4', durationMs: 480 },
          { noteId: 'g4', durationMs: 480 },
          { noteId: 'fsharp4', durationMs: 480 },
          { noteId: 'e4', durationMs: 480 },
          { noteId: 'd4', durationMs: 480 },
          { noteId: 'c4', durationMs: 720 },
        ],
      },
      {
        label: 'Pakad (Signature Phrase)',
        lyricHint: 'Ni Re Ga Re Sa, Pa Ma♯ Ga Re Sa',
        steps: [
          { noteId: 'b3', durationMs: 440 },
          { noteId: 'd4', durationMs: 440 },
          { noteId: 'e4', durationMs: 480 },
          { noteId: 'd4', durationMs: 440 },
          { noteId: 'c4', durationMs: 560 },
          { noteId: 'g4', durationMs: 440 },
          { noteId: 'fsharp4', durationMs: 440 },
          { noteId: 'e4', durationMs: 440 },
          { noteId: 'd4', durationMs: 440 },
          { noteId: 'c4', durationMs: 720 },
        ],
      },
    ],
    faqs: [
      {
        question: 'What makes Raag Yaman different from Bilawal Thaat?',
        answer:
          'Raag Yaman belongs to Kalyan Thaat and replaces Shuddha Ma (F) with Tivra Ma (F# / Ma♯), giving it a bright, serene evening mood.',
      },
    ],
  },
  {
    slug: 'vande-mataram',
    title: 'Vande Mataram',
    artist: 'National Song of India (Bankim Chandra Chatterjee)',
    category: 'Patriotic',
    difficulty: 'Beginner',
    scale: 'C Major (Raag Desh / Bilawal)',
    ragaOrThaat: 'Raag Desh',
    tempoBpm: 92,
    transpose: 0,
    summary:
      'Learn Vande Mataram harmonium notes in Sa Re Ga Ma Sargam with smooth Raag Desh phrasing and interactive playback.',
    description:
      'Play Vande Mataram harmonium notes online with Sa Re Ga Ma Sargam labels, western notes, laptop QWERTY keys, and slow demo playback.',
    keywords:
      'vande mataram harmonium notes, vande mataram sargam notes, patriotic song harmonium notes',
    tips: [
      'Hold the opening Re–Ma–Pa phrase cleanly to capture the stately Raag Desh lift.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Vande Mataram, Vande Mataram',
        steps: [
          { noteId: 'c4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'f4', durationMs: 460 },
          { noteId: 'g4', durationMs: 560 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'g4', durationMs: 680 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Sujalam suphalam malayaja shitalam',
        steps: [
          { noteId: 'f4', durationMs: 400 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'b4', durationMs: 460 },
          { noteId: 'c5', durationMs: 520 },
          { noteId: 'b4', durationMs: 400 },
          { noteId: 'a4', durationMs: 420 },
          { noteId: 'g4', durationMs: 640 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which raga is Vande Mataram traditionally sung in?',
        answer:
          'Vande Mataram is classically associated with Raag Desh, using Shuddha Ni in ascent and Komal Ni in descent.',
      },
    ],
  },
  {
    slug: 'hanuman-chalisa',
    title: 'Hanuman Chalisa',
    artist: 'Traditional Devotional Chant (Tulsidas)',
    category: 'Bhajan & Aarti',
    difficulty: 'Beginner',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Bilawal / Bhupali Feel',
    tempoBpm: 96,
    transpose: 0,
    summary:
      'Play the beloved Hanuman Chalisa tune on web harmonium with easy beginner Sargam notes and steady devotional rhythm.',
    description:
      'Practice Hanuman Chalisa harmonium notes online with Sa Re Ga Ma Sargam labels, western notation, and built-in Tanpura drone.',
    keywords:
      'hanuman chalisa harmonium notes, hanuman chalisa sargam notes, devotional harmonium notes',
    tips: [
      'Learn the two example phrases separately. This excerpt does not include all verses, and devotional tunes vary between recordings.',
    ],
    lines: [
      {
        label: 'Doha',
        lyricHint: 'Shri Guru charan saroj raj',
        steps: [
          { noteId: 'c4', durationMs: 380 },
          { noteId: 'd4', durationMs: 380 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'd4', durationMs: 380 },
          { noteId: 'c4', durationMs: 620 },
        ],
      },
      {
        label: 'Chaupai',
        lyricHint: 'Jai Hanuman gyan gun sagar',
        steps: [
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 440 },
          { noteId: 'g4', durationMs: 380 },
          { noteId: 'f4', durationMs: 380 },
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'd4', durationMs: 380 },
          { noteId: 'c4', durationMs: 640 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Hanuman Chalisa easy to learn on online harmonium?',
        answer:
          'Yes. Its repeating Chaupai melody stays on natural white keys from Sa to Dha, making it ideal for daily devotional practice.',
      },
    ],
  },
  {
    slug: 'gayatri-mantra',
    title: 'Gayatri Mantra',
    artist: 'Vedic Chant (Om Bhur Bhuva Svah)',
    category: 'Bhajan & Aarti',
    difficulty: 'Beginner',
    scale: 'C Major (Bhupali / Bilawal)',
    ragaOrThaat: 'Raag Bhupali',
    tempoBpm: 80,
    transpose: 0,
    summary:
      'Play the serene Gayatri Mantra melody on web harmonium with calm pentatonic Sargam notes and Tanpura drone.',
    description:
      'Learn Gayatri Mantra harmonium notes (Om Bhur Bhuva Svah) with interactive Sa Re Ga Ma keyboard playback and Tanpura accompaniment.',
    keywords:
      'gayatri mantra harmonium notes, om bhur bhuva svah harmonium notes, mantra sargam notes',
    tips: [
      'Enable the Sa–Pa Tanpura drone and hold each phrase gently at 0.8x speed for a meditative sound.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Om bhur bhuvah svah, tat savitur varenyam',
        steps: [
          { noteId: 'c4', durationMs: 560 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'e4', durationMs: 460 },
          { noteId: 'g4', durationMs: 520 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Bhargo devasya dhimahi, dhiyo yo nah prachodayat',
        steps: [
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'a4', durationMs: 500 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 700 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which scale works best for singing Gayatri Mantra?',
        answer:
          'Start on C (Safed 1) or G (Safed 5) and adjust Transpose until your voice feels calm and relaxed.',
      },
    ],
  },
  {
    slug: 'shiv-tandav-stotram',
    title: 'Shiv Tandav Stotram',
    artist: 'Traditional Shiva Stotram',
    category: 'Bhajan & Aarti',
    difficulty: 'Intermediate',
    scale: 'C Minor / Bhairav Feel',
    ragaOrThaat: 'Bhairav / Asavari Feel',
    tempoBpm: 108,
    transpose: 0,
    summary:
      'Practice the energetic opening chant of Shiv Tandav Stotram on web harmonium with crisp rhythmic Sargam notes.',
    description:
      'Play Shiv Tandav Stotram harmonium notes online with Sa Re Ga Ma Sargam labels, western keys, and adjustable practice speed.',
    keywords:
      'shiv tandav stotram harmonium notes, shiv tandav sargam notes, shiva bhajan harmonium',
    tips: [
      'Start at 0.6x speed to lock in the crisp repeated syllables before increasing to 1x.',
    ],
    lines: [
      {
        label: 'Opening Stanza',
        lyricHint: 'Jatatavigalajjala pravahapavitasthale',
        steps: [
          { noteId: 'c4', durationMs: 320 },
          { noteId: 'dsharp4', durationMs: 320 },
          { noteId: 'f4', durationMs: 320 },
          { noteId: 'g4', durationMs: 380 },
          { noteId: 'g4', durationMs: 320 },
          { noteId: 'f4', durationMs: 320 },
          { noteId: 'dsharp4', durationMs: 320 },
          { noteId: 'd4', durationMs: 480 },
        ],
      },
      {
        label: 'Refrain',
        lyricHint: 'Damaddamaddamaddama ninadavadamarvayam',
        steps: [
          { noteId: 'g4', durationMs: 320 },
          { noteId: 'gsharp4', durationMs: 320 },
          { noteId: 'g4', durationMs: 320 },
          { noteId: 'f4', durationMs: 320 },
          { noteId: 'dsharp4', durationMs: 320 },
          { noteId: 'd4', durationMs: 320 },
          { noteId: 'c4', durationMs: 560 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I slow down Shiv Tandav Stotram to learn the notes?',
        answer:
          'Yes. Switch the demo player to 0.6x speed and practice one line at a time using Play Line.',
      },
    ],
  },
  {
    slug: 'hey-ram-hey-ram',
    title: 'Hey Ram Hey Ram',
    artist: 'Jagjit Singh (Devotional Bhajan)',
    category: 'Bhajan & Aarti',
    difficulty: 'Beginner',
    scale: 'C Major (Bilawal / Yaman Feel)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 82,
    transpose: 0,
    summary:
      'Play the peaceful Jagjit Singh bhajan Hey Ram Hey Ram on web harmonium with soothing beginner Sargam notes.',
    description:
      'Learn Hey Ram Hey Ram harmonium notes in Sa Re Ga Ma Sargam and western notation with free online harmonium playback.',
    keywords:
      'hey ram hey ram harmonium notes, jagjit singh bhajan harmonium notes, easy ram bhajan sargam',
    tips: [
      'Hold the sustained Ga and Pa notes smoothly with Room Reverb enabled.',
    ],
    lines: [
      {
        label: 'Chorus',
        lyricHint: 'Hey Ram, Hey Ram',
        steps: [
          { noteId: 'e4', durationMs: 520 },
          { noteId: 'g4', durationMs: 620 },
          { noteId: 'f4', durationMs: 440 },
          { noteId: 'e4', durationMs: 440 },
          { noteId: 'd4', durationMs: 620 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Tu hi mata tu hi pita hai',
        steps: [
          { noteId: 'c4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'e4', durationMs: 460 },
          { noteId: 'f4', durationMs: 440 },
          { noteId: 'e4', durationMs: 440 },
          { noteId: 'd4', durationMs: 440 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question:
          'Is Hey Ram Hey Ram suitable for complete harmonium beginners?',
        answer:
          'Yes. Its slow tempo and five-note range make it one of the easiest devotional songs to play and sing together.',
      },
    ],
  },
  {
    slug: 'pehla-nasha',
    title: 'Pehla Nasha',
    artist: 'Udit Narayan & Sadhana Sargam (Jo Jeeta Wohi Sikandar)',
    category: 'Bollywood',
    difficulty: 'Easy',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 86,
    transpose: 0,
    summary:
      'Play the evergreen 90s Bollywood classic Pehla Nasha on web harmonium with clean white-key Sargam notation.',
    description:
      'Practice Pehla Nasha harmonium notes online with interactive Sa Re Ga Ma highlighting, western notes, and slow demo playback.',
    keywords:
      'pehla nasha harmonium notes, pehla nasha sargam notes, 90s bollywood harmonium notes',
    tips: [
      'Keep the opening phrase light and legato—avoid slamming the keys on the rising Ga–Pa jump.',
    ],
    lines: [
      {
        label: 'Chorus 1',
        lyricHint: 'Pehla nasha, pehla khumaar',
        steps: [
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'a4', durationMs: 520 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 640 },
        ],
      },
      {
        label: 'Chorus 2',
        lyricHint: 'Naya pyaar hai, naya intezaar',
        steps: [
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I play Pehla Nasha with laptop keyboard shortcuts?',
        answer:
          'Yes. Follow the QWERTY letters printed under each Sargam note chip and play right on your laptop keyboard.',
      },
    ],
  },
  {
    slug: 'tera-ban-jaunga',
    title: 'Tera Ban Jaunga',
    artist: 'Akhil Sachdeva & Tulsi Kumar (Kabir Singh)',
    category: 'Bollywood',
    difficulty: 'Easy',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 92,
    transpose: 0,
    summary:
      'Learn the romantic Tera Ban Jaunga chorus on web harmonium with step-by-step Sargam highlights.',
    description:
      'Play Tera Ban Jaunga harmonium notes online in Sargam (Sa Re Ga Ma) and western notation with free browser harmonium playback.',
    keywords:
      'tera ban jaunga harmonium notes, kabir singh harmonium notes, tera ban jaunga sargam notes',
    tips: [
      'Use double-reed mode for a fuller romantic ballad accompaniment sound.',
    ],
    lines: [
      {
        label: 'Chorus 1',
        lyricHint: 'Main tera ban jaunga',
        steps: [
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'g4', durationMs: 440 },
          { noteId: 'a4', durationMs: 480 },
          { noteId: 'g4', durationMs: 400 },
          { noteId: 'f4', durationMs: 400 },
          { noteId: 'e4', durationMs: 620 },
        ],
      },
      {
        label: 'Chorus 2',
        lyricHint: 'Sonh teri main kasam yehi khaunga',
        steps: [
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'f4', durationMs: 440 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question:
          'Does Tera Ban Jaunga use all white keys in this arrangement?',
        answer:
          'Yes. This C-scale arrangement stays on natural white keys so beginners can focus on smooth melody flow.',
      },
    ],
  },
  {
    slug: 'kabira',
    title: 'Kabira',
    artist: 'Rekha Bhardwaj & Tochi Raina (YJHD)',
    category: 'Bollywood',
    difficulty: 'Easy',
    scale: 'C Major (Bilawal / Pahadi Feel)',
    ragaOrThaat: 'Raag Pahadi / Bilawal',
    tempoBpm: 88,
    transpose: 0,
    summary:
      'Play the soulful Kabira chorus on web harmonium with lyrical folk-classical Sargam phrasing.',
    description:
      'Learn Kabira harmonium notes online with Sa Re Ga Ma Sargam labels, western notes, and interactive demo playback.',
    keywords:
      'kabira harmonium notes, kabira sargam notes, yjhd harmonium notes',
    tips: [
      'Pair Kabira with a soft Sa–Pa Tanpura drone to bring out its Sufi-folk warmth.',
    ],
    lines: [
      {
        label: 'Chorus 1',
        lyricHint: 'Re Kabira maan jaa, re Fakeera yun na jaa',
        steps: [
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 440 },
          { noteId: 'c5', durationMs: 520 },
          { noteId: 'a4', durationMs: 420 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'e4', durationMs: 440 },
          { noteId: 'd4', durationMs: 620 },
        ],
      },
      {
        label: 'Chorus 2',
        lyricHint: 'Aaja tujhko pukaare teri parchhaiyan',
        steps: [
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which scale should I use for Kabira on harmonium?',
        answer:
          'This practice excerpt uses C as Sa. Transpose +2 shifts the playback to D; match by ear if you want to follow a particular recording.',
      },
    ],
  },
  {
    slug: 'ae-mere-watan-ke-logo',
    title: 'Ae Mere Watan Ke Logo',
    artist: 'Lata Mangeshkar (C. Ramchandra)',
    category: 'Patriotic',
    difficulty: 'Easy',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 80,
    transpose: 0,
    summary:
      'Practice the iconic patriotic tribute Ae Mere Watan Ke Logo on web harmonium with expressive Sargam notes.',
    description:
      'Play Ae Mere Watan Ke Logo harmonium notes online with Sa Re Ga Ma Sargam labels, western notes, and slow demo playback.',
    keywords:
      'ae mere watan ke logo harmonium notes, patriotic harmonium sargam notes, lata mangeshkar harmonium',
    tips: [
      'Give extra breathing space at the end of each line so the emotional melody resonates.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Ae mere watan ke logo, zara aankh mein bhar lo paani',
        steps: [
          { noteId: 'c4', durationMs: 440 },
          { noteId: 'e4', durationMs: 440 },
          { noteId: 'g4', durationMs: 480 },
          { noteId: 'a4', durationMs: 520 },
          { noteId: 'g4', durationMs: 440 },
          { noteId: 'f4', durationMs: 440 },
          { noteId: 'e4', durationMs: 440 },
          { noteId: 'd4', durationMs: 660 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Jo shaheed hue hain unki, zara yaad karo qurbaani',
        steps: [
          { noteId: 'd4', durationMs: 440 },
          { noteId: 'e4', durationMs: 440 },
          { noteId: 'f4', durationMs: 460 },
          { noteId: 'g4', durationMs: 480 },
          { noteId: 'f4', durationMs: 440 },
          { noteId: 'e4', durationMs: 440 },
          { noteId: 'd4', durationMs: 440 },
          { noteId: 'c4', durationMs: 700 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Ae Mere Watan Ke Logo beginner-friendly on harmonium?',
        answer:
          'Yes. Its slow, clear phrasing on natural white keys makes it great for school and Independence Day performances.',
      },
    ],
  },
  {
    slug: 'raabta',
    title: 'Raabta',
    artist: 'Arijit Singh (Pritam)',
    category: 'Bollywood',
    difficulty: 'Easy',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 90,
    transpose: 0,
    summary:
      'Learn the melodic Raabta chorus on web harmonium with clean Sargam notes and live demo highlighting.',
    description:
      'Practice Raabta harmonium notes online with Sa Re Ga Ma Sargam labels, western notation, and laptop keyboard shortcuts.',
    keywords:
      'raabta harmonium notes, raabta sargam notes, arijit singh harmonium notes',
    tips: [
      'Focus on smooth finger crossover between middle Ga, Ma, Pa, and Dha.',
    ],
    lines: [
      {
        label: 'Chorus 1',
        lyricHint: 'Kehte hain khuda ne is jahan mein sabhi ke liye',
        steps: [
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'f4', durationMs: 400 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'g4', durationMs: 400 },
          { noteId: 'f4', durationMs: 400 },
          { noteId: 'e4', durationMs: 620 },
        ],
      },
      {
        label: 'Chorus 2',
        lyricHint: 'Kuch to hai tujhse raabta',
        steps: [
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I play Raabta on mobile touch screen?',
        answer:
          'Yes. Swipe the embedded harmonium keyboard to center on middle Sa–Dha and tap along with the highlighted note chips.',
      },
    ],
  },
  {
    slug: 'pal-pal-dil-ke-paas',
    title: 'Pal Pal Dil Ke Paas',
    artist: 'Kishore Kumar (Kalyanji–Anandji)',
    category: 'Bollywood',
    difficulty: 'Beginner',
    scale: 'C Major (Bilawal Thaat)',
    ragaOrThaat: 'Bilawal Thaat',
    tempoBpm: 94,
    transpose: 0,
    summary:
      'Play the beloved Kishore Kumar classic Pal Pal Dil Ke Paas on web harmonium with easy beginner Sargam notes.',
    description:
      'Learn Pal Pal Dil Ke Paas harmonium notes online with Sa Re Ga Ma Sargam labels, western keys, and interactive audio demo.',
    keywords:
      'pal pal dil ke paas harmonium notes, kishore kumar harmonium notes, old bollywood harmonium notes',
    tips: [
      'A joyful, rhythmic old Bollywood classic—keep your tempo bouncy and even.',
    ],
    lines: [
      {
        label: 'Line 1',
        lyricHint: 'Pal pal dil ke paas, tum rehti ho',
        steps: [
          { noteId: 'e4', durationMs: 380 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'a4', durationMs: 440 },
          { noteId: 'g4', durationMs: 380 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'c4', durationMs: 640 },
        ],
      },
      {
        label: 'Line 2',
        lyricHint: 'Jeevan meethi pyaas, yeh kehti ho',
        steps: [
          { noteId: 'd4', durationMs: 380 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'f4', durationMs: 420 },
          { noteId: 'e4', durationMs: 400 },
          { noteId: 'd4', durationMs: 400 },
          { noteId: 'c4', durationMs: 680 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Pal Pal Dil Ke Paas a good first retro Bollywood song?',
        answer:
          'Yes. Its catchy, compact white-key melody is one of the easiest Kishore Kumar songs for harmonium beginners.',
      },
    ],
  },
  {
    slug: 'raag-bhupali',
    title: 'Raag Bhupali Aroha, Avaroha & Pakad',
    artist: 'Hindustani Classical Practice (Kalyan Thaat)',
    category: 'Classical',
    difficulty: 'Beginner',
    scale: 'Pentatonic (Sa Re Ga Pa Dha)',
    ragaOrThaat: 'Raag Bhupali (Kalyan Thaat)',
    tempoBpm: 84,
    transpose: 0,
    summary:
      'Master Raag Bhupali on web harmonium—a pure 5-note pentatonic raga omitting Ma and Ni, ideal for beginners.',
    description:
      'Practice Raag Bhupali harmonium notes (Aroha, Avaroha, Pakad) online with Sa Re Ga Pa Dha Sargam highlights and Tanpura drone.',
    keywords:
      'raag bhupali harmonium notes, bhupali aroha avaroha sargam, pentatonic raga harmonium',
    tips: [
      'Raag Bhupali completely omits Ma and Ni—focus on clean, resonant jumps between Ga, Pa, and Dha.',
    ],
    lines: [
      {
        label: 'Aroha (Ascending)',
        lyricHint: 'Sa Re Ga Pa Dha Sa′',
        steps: [
          { noteId: 'c4', durationMs: 480 },
          { noteId: 'd4', durationMs: 480 },
          { noteId: 'e4', durationMs: 480 },
          { noteId: 'g4', durationMs: 480 },
          { noteId: 'a4', durationMs: 480 },
          { noteId: 'c5', durationMs: 700 },
        ],
      },
      {
        label: 'Avaroha (Descending)',
        lyricHint: 'Sa′ Dha Pa Ga Re Sa',
        steps: [
          { noteId: 'c5', durationMs: 480 },
          { noteId: 'a4', durationMs: 480 },
          { noteId: 'g4', durationMs: 480 },
          { noteId: 'e4', durationMs: 480 },
          { noteId: 'd4', durationMs: 480 },
          { noteId: 'c4', durationMs: 720 },
        ],
      },
      {
        label: 'Pakad',
        lyricHint: 'Ga Re Sa Dha. Sa Re Ga, Pa Ga Dha Pa Ga Re Sa',
        steps: [
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 460 },
          { noteId: 'a3', durationMs: 420 },
          { noteId: 'c4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'e4', durationMs: 560 },
          { noteId: 'g4', durationMs: 420 },
          { noteId: 'e4', durationMs: 420 },
          { noteId: 'd4', durationMs: 420 },
          { noteId: 'c4', durationMs: 700 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Why is Raag Bhupali recommended for harmonium beginners?',
        answer:
          'Because it uses only five Shuddha white keys (Sa, Re, Ga, Pa, Dha), making pitch accuracy and improvisation much easier to learn.',
      },
    ],
  },
  {
    slug: 'raag-bhairav',
    title: 'Raag Bhairav Morning Raga Practice',
    artist: 'Hindustani Classical Practice (Bhairav Thaat)',
    category: 'Classical',
    difficulty: 'Intermediate',
    scale: 'Komal Re (C#) & Komal Dha (G#)',
    ragaOrThaat: 'Raag Bhairav',
    tempoBpm: 78,
    transpose: 0,
    summary:
      'Practice the majestic dawn raga Raag Bhairav on web harmonium using Komal Re and Komal Dha with Tanpura drone.',
    description:
      'Learn Raag Bhairav harmonium notes (Aroha, Avaroha, Pakad) online with Komal Re and Komal Dha highlights and Tanpura drone.',
    keywords:
      'raag bhairav harmonium notes, bhairav thaat sargam, morning raga harmonium practice',
    tips: [
      'Give gentle emphasis to Komal Re (C# / key 4) and Komal Dha (G# / key 8) for the devotional dawn mood.',
    ],
    lines: [
      {
        label: 'Aroha (Ascending)',
        lyricHint: 'Sa Re♭ Ga Ma Pa Dha♭ Ni Sa′',
        steps: [
          { noteId: 'c4', durationMs: 500 },
          { noteId: 'csharp4', durationMs: 500 },
          { noteId: 'e4', durationMs: 500 },
          { noteId: 'f4', durationMs: 500 },
          { noteId: 'g4', durationMs: 500 },
          { noteId: 'gsharp4', durationMs: 500 },
          { noteId: 'b4', durationMs: 500 },
          { noteId: 'c5', durationMs: 720 },
        ],
      },
      {
        label: 'Avaroha (Descending)',
        lyricHint: 'Sa′ Ni Dha♭ Pa Ma Ga Re♭ Sa',
        steps: [
          { noteId: 'c5', durationMs: 500 },
          { noteId: 'b4', durationMs: 500 },
          { noteId: 'gsharp4', durationMs: 500 },
          { noteId: 'g4', durationMs: 500 },
          { noteId: 'f4', durationMs: 500 },
          { noteId: 'e4', durationMs: 500 },
          { noteId: 'csharp4', durationMs: 500 },
          { noteId: 'c4', durationMs: 720 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which keys are flat (Komal) in Raag Bhairav?',
        answer:
          'Raag Bhairav uses Komal Re (C#) and Komal Dha (G#), while Ga, Ma, Pa, and Ni remain Shuddha (natural).',
      },
    ],
  },
  {
    slug: 'raag-desh',
    title: 'Raag Desh Monsoon Raga Practice',
    artist: 'Hindustani Classical Practice (Khamaj Thaat)',
    category: 'Classical',
    difficulty: 'Intermediate',
    scale: 'Shuddha Ni in Ascent, Komal Ni in Descent',
    ragaOrThaat: 'Raag Desh (Khamaj Thaat)',
    tempoBpm: 86,
    transpose: 0,
    summary:
      'Explore the joyful monsoon raga Raag Desh on web harmonium with authentic Khamaj Thaat Aroha and Avaroha.',
    description:
      'Practice Raag Desh harmonium notes online with Sa Re Ma Pa Ni Aroha, Komal Ni Avaroha, and Tanpura drone support.',
    keywords:
      'raag desh harmonium notes, raag desh sargam, khamaj thaat harmonium practice',
    tips: [
      'Notice the signature contrast: Shuddha Ni (B) going up, and Komal Ni (A# / key 9) coming down.',
    ],
    lines: [
      {
        label: 'Aroha (Ascending)',
        lyricHint: 'Sa Re Ma Pa Ni Sa′',
        steps: [
          { noteId: 'c4', durationMs: 460 },
          { noteId: 'd4', durationMs: 460 },
          { noteId: 'f4', durationMs: 460 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'b4', durationMs: 460 },
          { noteId: 'c5', durationMs: 700 },
        ],
      },
      {
        label: 'Avaroha (Descending)',
        lyricHint: 'Sa′ Ni♭ Dha Pa Ma Ga Re Sa',
        steps: [
          { noteId: 'c5', durationMs: 460 },
          { noteId: 'asharp4', durationMs: 460 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'f4', durationMs: 460 },
          { noteId: 'e4', durationMs: 460 },
          { noteId: 'd4', durationMs: 460 },
          { noteId: 'c4', durationMs: 700 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which famous songs use Raag Desh?',
        answer:
          'Vande Mataram and several classic monsoon and patriotic compositions draw directly from Raag Desh.',
      },
    ],
  },
  {
    slug: 'raag-kafi',
    title: 'Raag Kafi Aroha, Avaroha & Alankar',
    artist: 'Hindustani Classical Practice (Kafi Thaat)',
    category: 'Classical',
    difficulty: 'Easy',
    scale: 'Komal Ga (D#) & Komal Ni (A#)',
    ragaOrThaat: 'Raag Kafi (Kafi Thaat)',
    tempoBpm: 88,
    transpose: 0,
    summary:
      'Practice the expressive folk-classical Raag Kafi on web harmonium with Komal Ga and Komal Ni Sargam highlights.',
    description:
      'Learn Raag Kafi harmonium notes (Aroha, Avaroha, Pakad) online with Komal Ga and Komal Ni notation and Tanpura drone.',
    keywords:
      'raag kafi harmonium notes, kafi thaat sargam, harmonium raga practice',
    tips: [
      'Raag Kafi uses Komal Ga (D# / key 5) and Komal Ni (A# / key 9)—great preparation for thumri and bhajans.',
    ],
    lines: [
      {
        label: 'Aroha (Ascending)',
        lyricHint: 'Sa Re Ga♭ Ma Pa Dha Ni♭ Sa′',
        steps: [
          { noteId: 'c4', durationMs: 460 },
          { noteId: 'd4', durationMs: 460 },
          { noteId: 'dsharp4', durationMs: 460 },
          { noteId: 'f4', durationMs: 460 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'asharp4', durationMs: 460 },
          { noteId: 'c5', durationMs: 700 },
        ],
      },
      {
        label: 'Avaroha (Descending)',
        lyricHint: 'Sa′ Ni♭ Dha Pa Ma Ga♭ Re Sa',
        steps: [
          { noteId: 'c5', durationMs: 460 },
          { noteId: 'asharp4', durationMs: 460 },
          { noteId: 'a4', durationMs: 460 },
          { noteId: 'g4', durationMs: 460 },
          { noteId: 'f4', durationMs: 460 },
          { noteId: 'dsharp4', durationMs: 460 },
          { noteId: 'd4', durationMs: 460 },
          { noteId: 'c4', durationMs: 700 },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which Western scale matches Raag Kafi?',
        answer:
          'Raag Kafi corresponds closely to the Western Dorian mode (natural notes with flat 3rd and flat 7th).',
      },
    ],
  },
];

export function getHarmoniumSongBySlug(slug: string) {
  return HARMONIUM_SONGS.find((song) => song.slug === slug) ?? null;
}
