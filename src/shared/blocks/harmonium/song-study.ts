import { NOTE_KEYS } from './constants';

export const SONG_STUDIES: Record<
  string,
  { focus: string; related: string[] }
> = {
  kesariya: {
    focus:
      'Practice the first phrase separately, listening to the rise from Ga to Pa to Dha. Release each repeated key before the next note, then join the two short phrases at 0.6x speed.',
    related: ['channa-mereya', 'kabira', 'tum-hi-ho'],
  },
  'channa-mereya': {
    focus:
      'Start with Chorus 2 and follow its descent back to Sa. Then practice Chorus 1, paying attention to the repeated Pa. Keep the two phrases separate until each ending feels steady.',
    related: ['kesariya', 'kabira', 'tum-hi-ho'],
  },
  kabira: {
    focus:
      'In Chorus 1, listen for the jump from Dha to upper Sa and the return to Dha. Practice that movement on its own before joining the rest of the phrase. Chorus 2 returns to middle Sa.',
    related: ['kesariya', 'channa-mereya', 'tum-hi-ho'],
  },
  'tum-hi-ho': {
    focus:
      'The stored practice phrases use both Ga and komal Ga, with komal Dha in the chorus. Read each printed note rather than treating this excerpt as a strict minor-scale exercise. Practice Line 2 before joining the longer chorus.',
    related: ['channa-mereya', 'kesariya', 'kabira'],
  },
  'hanuman-chalisa': {
    focus:
      'Learn the Doha and Chaupai phrases separately. Both excerpts return to Sa; keep those endings steady. Chant melodies vary, so use these two phrases as a practice example rather than a complete setting of all verses.',
    related: ['gayatri-mantra', 'om-jai-jagdish-hare', 'raag-yaman-alankar'],
  },
};

const SWARAS = [
  'Sa',
  'komal Re',
  'Re',
  'komal Ga',
  'Ga',
  'Ma',
  'tivra Ma',
  'Pa',
  'komal Dha',
  'Dha',
  'komal Ni',
  'Ni',
];

// Fixed reference: middle Sa = C4, with transpose set to zero.
export function getStudyNote(noteId: string) {
  const note = NOTE_KEYS.find((item) => item.id === noteId);
  if (!note) throw new Error(`Unknown study note: ${noteId}`);
  const octave = Math.floor(note.midi / 12) - 1;
  const swara = SWARAS[note.midi % 12];
  return {
    sargam:
      octave < 4 ? `lower ${swara}` : octave > 4 ? `upper ${swara}` : swara,
    western: `${note.western}${octave}`,
    keycap: note.keycap,
  };
}
