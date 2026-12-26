export type InstrumentPreset = 'piano' | 'guitar' | 'pad' | 'drums';

export interface VerifiedSchoolInfo {
  name: string;
  shortMark: string;
  tagline: string;
  addressLine1: string;
  addressLine2: string;
  cityState: string;
  hoursLabel: string;
  hoursDetail: string;
  websiteUrl: string;
  websiteDisplay: string;
  instagramUrl: string;
  instagramHandle: string;
  youtubeUrl: string;
  youtubeHandle: string;
  mapsUrl: string;
  heroImage: string;
  disclosureNote: string;
}

export interface ProgramItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  description: string;
  image?: string;
  imageAlt: string;
  plateCaption: string;
  preset: InstrumentPreset;
  presetLabel: string;
  suggestedChordLabel: string;
  suggestedChordNotes: string[];
  audiences: string;
  focusAreas: {
    heading: string;
    detail: string;
  }[];
  progression: {
    stage: string;
    summary: string;
  }[];
}

export interface WorkshopRecord {
  id: string;
  index: string;
  title: string;
  leadArtist: string;
  channelLabel: string;
  summary: string;
  details: string;
  destinationUrl: string;
  destinationLabel: string;
}

export const VERIFIED_SCHOOL: VerifiedSchoolInfo = {
  name: 'Arunachal School of Music',
  shortMark: 'ASM',
  tagline: 'Learn, Play, Inspire!',
  addressLine1: 'Sector C, Kime Paka Colony',
  addressLine2: 'Near Bank Tinali',
  cityState: 'Itanagar, Arunachal Pradesh, India',
  hoursLabel: 'Open Daily',
  hoursDetail: 'Listed hours: Monday to Sunday, approx. 11:00 AM – 8:00 PM (confirm exact batch times directly via Instagram DM or studio visit).',
  websiteUrl: 'https://arunachalschoolofmusic.in/',
  websiteDisplay: 'arunachalschoolofmusic.in',
  instagramUrl: 'https://www.instagram.com/arunachal_schoolofmusic/',
  instagramHandle: '@arunachal_schoolofmusic',
  youtubeUrl: 'https://www.youtube.com/@ArunachalSchoolofMusic',
  youtubeHandle: '@ArunachalSchoolofMusic',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Arunachal+School+of+Music+Kime+Paka+Colony+Sector+C+Bank+Tinali+Itanagar+Arunachal+Pradesh',
  heroImage: '/src/assets/images/hero_conservatory_stage_1798324494036.jpg',
  disclosureNote:
    'Only publicly verified institutional details are published here. Authorised studio photography, faculty rosters, fee structures, and direct phone or email contacts are shared upon direct enquiry.',
};

export const PROGRAMS: ProgramItem[] = [
  {
    slug: 'piano-keyboard',
    index: '01',
    title: 'Piano & Keyboard',
    shortTitle: 'Piano',
    subtitle: 'Western & contemporary keys',
    summary:
      'Foundational keyboard technique, chord voicings, melodic phrasing, and harmonic literacy for beginners through advancing players.',
    description:
      'Structured individual and guided study covering hand independence, expressive touch, contemporary accompaniment, and reading music with confidence—tailored to hobbyists, younger learners, and committed instrumentalists.',
    image: '/src/assets/images/program_piano_studio_1798324493229.jpg',
    imageAlt: 'Close-up studio image of hands positioned on dark ebony and warm ivory grand piano keys',
    plateCaption: 'Studio Study I · Piano & Keyboard',
    preset: 'piano',
    presetLabel: 'Warm Conservatory Piano',
    suggestedChordLabel: 'C Maj7',
    suggestedChordNotes: ['C4', 'E4', 'G4', 'B4'],
    audiences: 'Children · Hobbyists · Serious Learners',
    focusAreas: [
      {
        heading: 'Technique & Posture',
        detail: 'Relaxed wrist alignment, balanced finger articulation, dynamic touch, and scale fluidity across registers.',
      },
      {
        heading: 'Harmony & Accompaniment',
        detail: 'Triads, extended chord voicings, voice leading, and left-hand accompaniment patterns for contemporary songs.',
      },
      {
        heading: 'Reading & Musicianship',
        detail: 'Note recognition, rhythm notation, melodic phrasing, and practical ear-to-keyboard connection.',
      },
      {
        heading: 'Performance Preparation',
        detail: 'Consistent tempo control, stage composure, and repertoire building suited to each learner’s pace.',
      },
    ],
    progression: [
      {
        stage: 'Foundation',
        summary: 'Keyboard geography, steady pulse, five-finger independence, simple melodies, and primary chords.',
      },
      {
        stage: 'Intermediate',
        summary: 'Full-scale coordination, inversions, contemporary rhythm grooves, sight-reading, and song arrangement.',
      },
      {
        stage: 'Advancing',
        summary: 'Extended jazz and contemporary harmony, dynamic interpretation, improvisation, and recital readiness.',
      },
    ],
  },
  {
    slug: 'guitar',
    index: '02',
    title: 'Guitar',
    shortTitle: 'Guitar',
    subtitle: 'Acoustic & contemporary string craft',
    summary:
      'Fretboard fluency, rhythmic strumming, fingerstyle articulation, and contemporary improvisation grounded in clean tone.',
    description:
      'Hands-on guitar study guiding students from first open chords and steady picking mechanics toward expressive lead phrasing, chord-melody awareness, and confident ensemble playing.',
    image: '/src/assets/images/program_guitar_studio_1798324493761.jpg',
    imageAlt: 'Dark walnut acoustic guitar resting on a studio stand against charcoal timber paneling',
    plateCaption: 'Studio Study II · Acoustic & Electric Guitar',
    preset: 'guitar',
    presetLabel: 'Acoustic Pluck',
    suggestedChordLabel: 'A min9',
    suggestedChordNotes: ['A3', 'E4', 'G4', 'B4', 'C5'],
    audiences: 'Beginners · Songwriters · Ensemble Players',
    focusAreas: [
      {
        heading: 'Fretting & Tone Production',
        detail: 'Clean string contact, efficient left-hand economy, alternating picking, and controlled dynamic nuance.',
      },
      {
        heading: 'Rhythm & Groove Vocabulary',
        detail: 'Open and barre chord families, syncopated strumming patterns, acoustic fingerpicking, and pocket awareness.',
      },
      {
        heading: 'Fretboard Mapping',
        detail: 'Pentatonic, major, and minor positions connected logically to chord shapes and harmonic centers.',
      },
      {
        heading: 'Improvisation & Repertoire',
        detail: 'Phrasing melodic solos, locking into backing grooves, and preparing full contemporary pieces.',
      },
    ],
    progression: [
      {
        stage: 'Foundation',
        summary: 'Tuning, holding posture, clean open chords, basic rhythmic strumming, and melodic single-note riffs.',
      },
      {
        stage: 'Intermediate',
        summary: 'Movable barre forms, CAGED visualization, fingerstyle patterns, and minor/major scale phrasing.',
      },
      {
        stage: 'Advancing',
        summary: 'Modal improvisation, rich chord extensions, tone shaping, and collaborative band interplay.',
      },
    ],
  },
  {
    slug: 'drums-percussion',
    index: '03',
    title: 'Drums & Percussion',
    shortTitle: 'Drums',
    subtitle: 'Time, groove & dynamic control',
    summary:
      'Disciplined pulse training, limb coordination, stick control, and expressive groove vocabulary for modern performance.',
    description:
      'Built around reliable internal time and musical listening, drum instruction covers rudimental foundations, groove construction across Western and contemporary styles, and balanced kit dynamics.',
    image: '/src/assets/images/program_drums_studio_1798324494178.jpg',
    imageAlt: 'Hand-hammered brushed brass cymbals and matte black snare drum in a dark acoustic room',
    plateCaption: 'Studio Study III · Drums & Percussion',
    preset: 'drums',
    presetLabel: 'Studio Percussion Kit',
    suggestedChordLabel: 'Backbeat Pulse',
    suggestedChordNotes: [],
    audiences: 'Youth Learners · Rhythm Players · Band Musicians',
    focusAreas: [
      {
        heading: 'Stick Control & Rudiments',
        detail: 'Balanced grip, rebound awareness, single and double strokes, paradiddles, and relaxed speed building.',
      },
      {
        heading: 'Internal Time & Feel',
        detail: 'Subdivision discipline, metronome integration, pocket consistency, and natural tempo transitions.',
      },
      {
        heading: 'Coordination & Independence',
        detail: 'Balanced four-limb voicing across snare, bass drum, hi-hat, toms, and cymbals.',
      },
      {
        heading: 'Ensemble Listening',
        detail: 'Shaping fills musically, supporting vocalists and soloists, and controlling room volume.',
      },
    ],
    progression: [
      {
        stage: 'Foundation',
        summary: 'Natural grip, steady quarter/eighth-note subdivisions, core rock and pop grooves, and simple fills.',
      },
      {
        stage: 'Intermediate',
        summary: 'Syncopated kick patterns, hi-hat phrasing, dynamic ghost notes, and rhythmic chart reading.',
      },
      {
        stage: 'Advancing',
        summary: 'Linear coordination, stylistic versatility including jazz and contemporary grooves, and live stage balance.',
      },
    ],
  },
  {
    slug: 'vocals-musicianship',
    index: '04',
    title: 'Vocals & Musicianship',
    shortTitle: 'Vocals',
    subtitle: 'Voice training, ear & music theory',
    summary:
      'Healthy vocal control, pitch accuracy, expressive phrasing, and foundational music theory that strengthens every performer.',
    description:
      'Designed as both a standalone vocal path and a core musicianship companion, this program develops breath support, ear training, harmonic understanding, and confident melodic delivery across contemporary genres.',
    imageAlt: 'Typographic acoustic plate for Vocals and Musicianship',
    plateCaption: 'Studio Study IV · Voice & Theory',
    preset: 'pad',
    presetLabel: 'Warm Vocal Pad',
    suggestedChordLabel: 'F Maj7',
    suggestedChordNotes: ['F3', 'A3', 'C4', 'E4'],
    audiences: 'Singers · Songwriters · All Instrumentalists',
    focusAreas: [
      {
        heading: 'Breath & Pitch Control',
        detail: 'Efficient diaphragmatic support, warm resonance, stable intonation, and gentle register transitions.',
      },
      {
        heading: 'Ear Training & Sight-Singing',
        detail: 'Recognizing intervals, chord qualities, and rhythmic motifs directly by ear.',
      },
      {
        heading: 'Music Theory Foundations',
        detail: 'Intervals, key signatures, scale construction, chord spelling, and practical harmonic analysis.',
      },
      {
        heading: 'Interpretive Delivery',
        detail: 'Diction, dynamic contour, microphone awareness, and authentic song storytelling.',
      },
    ],
    progression: [
      {
        stage: 'Foundation',
        summary: 'Posture, breath management, pitch matching, major scales, and basic rhythmic literacy.',
      },
      {
        stage: 'Intermediate',
        summary: 'Range expansion, phrase shaping, harmony singing basics, and diatonic chord theory.',
      },
      {
        stage: 'Advancing',
        summary: 'Stylistic nuance, ear-led improvisation, stage expression, and confident live delivery.',
      },
    ],
  },
];

export const WORKSHOPS: WorkshopRecord[] = [
  {
    id: 'jazz-workshop-takar-nabam',
    index: 'Archive 01',
    title: 'Jazz Workshop — Conducted by Takar Nabam',
    leadArtist: 'Takar Nabam',
    channelLabel: 'Official YouTube Channel',
    summary:
      'Publicly archived workshop session hosted by Arunachal School of Music featuring acclaimed singer-songwriter and guitarist Takar Nabam.',
    details:
      'Documented on the school’s official YouTube channel (@ArunachalSchoolofMusic), the Jazz Workshop series highlights hands-on musical dialogue, harmonic exploration, and live mentorship for local learners in Itanagar.',
    destinationUrl: 'https://www.youtube.com/@ArunachalSchoolofMusic',
    destinationLabel: 'Watch on YouTube',
  },
];

export const CHORD_PRESETS: {
  id: string;
  label: string;
  formula: string;
  notes: string[];
  description: string;
}[] = [
  {
    id: 'cmaj7',
    label: 'C Maj7',
    formula: '1 · 3 · 5 · 7',
    notes: ['C4', 'E4', 'G4', 'B4'],
    description: 'Open, reflective major seventh harmony.',
  },
  {
    id: 'amin9',
    label: 'A min9',
    formula: '1 · ♭3 · 5 · ♭7 · 9',
    notes: ['A3', 'E4', 'G4', 'B4', 'C5'],
    description: 'Warm minor color common in jazz & soul.',
  },
  {
    id: 'fmaj7',
    label: 'F Maj7',
    formula: '1 · 3 · 5 · 7',
    notes: ['F3', 'A3', 'C4', 'E4'],
    description: 'Broad, resonant conservatory voicing.',
  },
  {
    id: 'gsus4',
    label: 'G sus4',
    formula: '1 · 4 · 5',
    notes: ['G3', 'C4', 'D4', 'G4'],
    description: 'Suspended tension awaiting resolution.',
  },
  {
    id: 'dm7',
    label: 'D min7',
    formula: '1 · ♭3 · 5 · ♭7',
    notes: ['D4', 'F4', 'A4', 'C5'],
    description: 'Balanced contemporary ii-chord foundation.',
  },
  {
    id: 'fifth',
    label: 'C Fifth',
    formula: '1 · 5 · 8',
    notes: ['C3', 'G3', 'C4'],
    description: 'Pure open interval for ear calibration.',
  },
];
