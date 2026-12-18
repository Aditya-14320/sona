/**
 * ============================================================================
 *  ALL PERSONAL CONTENT LIVES IN THIS SINGLE FILE!
 *  Update names, dates, photos, videos, messages, and your love letter here.
 * ============================================================================
 */

export interface TimelineItem {
  id: string;
  chapter: string;
  date: string;
  location: string;
  title: string;
  description: string;
  photo?: string;
  photoAlt?: string;
}

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date: string;
  location?: string;
  /** Tilt angle in degrees for the Polaroid scatter effect */
  tilt: number;
  /** CSS object-position value (e.g. "center top") */
  position?: string;
}

export interface VideoItem {
  id: string;
  src: string;
  title: string;
  date: string;
  caption: string;
  /** Optional custom poster image inside /public/media/photos/ */
  thumbnail?: string;
}

export interface ReasonItem {
  id: number;
  hint: string;
  message: string;
  tag: string;
}

export interface SpecialMemoryItem {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  icon: 'sparkle' | 'heart' | 'camera' | 'calendar';
}

export const SITE_CONFIG = {
  /** Her name (displayed prominently across the site) */
  herName: 'Sona',
  /** Your name or nickname */
  yourName: 'Aditya (Bhondu)',
  /** Client-side password lock (SHA-256 hash of lowercase password, currently "bhondu") */
  security: {
    enabled: true,
    passwordHash: '8c2938e77c88b7a1b2d4402b88f3056877947037cfe0674613a448bbe26d87fb',
  },
  /** Relationship start date for the live ticking counter (ISO format) */
  relationshipStartDate: '2026-10-03T18:00:00',
  /** Label shown above the live counter */
  counterLabel: 'Every second with you since our first meet',
  /** Display date note */
  counterDateNote: '3 October 2026 — the day it all began ❤️',
  /** Welcome screen copy */
  welcomeEyebrow: 'A private film & love letter',
  welcomeSubtitle:
    'Out of every moment in this big, noisy world, meeting you became my favorite quiet miracle.',
  welcomeButton: 'Open Your Surprise ❤️',

  /** Background music configuration */
  music: {
    /** Drop your own MP3 at public/media/music/our-song.mp3 to replace the built-in romantic melody */
    src: '/media/music/our-song.mp3',
    title: 'Our Quiet Melody',
    artist: 'Made for Sona',
  },

  /** Personal Love Letter content */
  letter: {
    envelopeLabel: 'For Sona',
    envelopeSublabel: 'Tap the wax seal to open',
    date: 'December 2026',
    salutation: 'My dearest Sona,',
    paragraphs: [
      'I wanted to make something that could hold onto the way I feel about you — something quiet and permanent you can come back to whenever you miss me, or whenever you forget how deeply you are loved.',
      'Somehow, you turned ordinary days into memories I catch myself smiling about hours later. Whether we are making silly faces with ridiculous filters or sitting close together under the night sky, every version of us is my favorite.',
      'Thank you for your warmth, your laugh, your little glances, and the effortless comfort of simply being yourself around me. You make the world feel softer and brighter just by being in it.',
      'I do not know every chapter waiting ahead of us, but I know with my whole heart that I want to write every single one of them right beside you.',
    ],
    closing: 'Always & completely yours,',
    signature: 'Aditya (Bhondu)',
  },

  /** Final Surprise message (exact requested line) */
  finalSurprise: {
    eyebrow: 'Forever Starts Right Here',
    message:
      'No matter how many memories we create, I will always want more with you. I Love You ❤️',
    subtext: 'Every laugh, every late-night talk, every future chapter — always you, Sona.',
    buttonLabel: 'Burst My Heart For You ❤️',
  },
};

/**
 * 2. OUR LOVE STORY — Timeline Chapters
 * Replace these placeholder dates, locations, and stories with your real moments!
 */
export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'how-we-met',
    chapter: 'Chapter I',
    date: '3 Oct',
    location: 'Our first meet',
    title: 'How We Met',
    description:
      'The moment our paths crossed and I had no idea my whole world was about to shift. What started as a simple hello quietly turned into the conversation I never wanted to end.',
    photo: '/media/photos/sona-portrait.jpg',
    photoAlt: 'Portrait of Sona',
  },
  {
    id: 'first-kiss',
    chapter: 'Chapter II',
    date: '23 Nov',
    location: 'A moment frozen in time',
    title: 'First Kiss',
    description:
      'The quiet second the whole world faded out and it was just the two of us. Warm sunlight, racing hearts, and a memory I will keep forever.',
    photo: '/media/photos/first-kiss.jpg',
    photoAlt: 'Sona and me smiling close together outdoors on 23 Nov',
  },
  {
    id: 'special-moments',
    chapter: 'Chapter III',
    date: 'Every Day Since',
    location: 'Laughs & the nights',
    title: 'Special Moments',
    description:
      'Every silly moment with you becomes a beautiful memory. Your smile, your laughter, and those little moments together are my favourite part of life. ❤️',
    photo: '/media/photos/silly-smiles.jpg',
    photoAlt: 'Us being silly with a funny filter',
  },
  {
    id: 'unforgettable-memories',
    chapter: 'Chapter IV',
    date: 'Right Now & Always',
    location: 'Everywhere with you',
    title: 'Unforgettable Memories',
    description:
      'Every photo we snap, every video we replay, and every quiet second in between. This story is still only getting started, and you are my favorite part of every single page.',
  },
];

/**
 * 3. OUR PHOTO GALLERY — Polaroid Cards
 * To add more photos:
 *   1. Drop your JPG/PNG into public/media/photos/
 *   2. Add a new object below pointing to '/media/photos/your-file.jpg'
 */
export const PHOTO_ITEMS: PhotoItem[] = [
  {
    id: 'photo-0',
    src: '/media/photos/first-kiss.jpg',
    alt: 'Sona and me outdoors on our first kiss day, 23 Nov',
    caption: 'First kiss — my favorite memory',
    date: '23 Nov',
    location: 'Add place here',
    tilt: -2.0,
    position: 'center 25%',
  },
  {
    id: 'photo-1',
    src: '/media/photos/sona-and-me.jpg',
    alt: 'Sona and me under the evening lights',
    caption: 'My favorite place is right next to you',
    date: 'Late Evening Memory',
    location: 'Add place here',
    tilt: 1.8,
    position: 'center 22%',
  },
  {
    id: 'photo-2',
    src: '/media/photos/silly-smiles.jpg',
    alt: 'Sona and me laughing with a goofy filter',
    caption: 'Proof that we have zero chill together 😂',
    date: 'Silly Filter Night',
    location: 'Add place here',
    tilt: -1.6,
    position: 'center 30%',
  },
  {
    id: 'photo-3',
    src: '/media/photos/sona-portrait.jpg',
    alt: 'Sona smiling warmly',
    caption: 'The smile that started everything',
    date: '3 Oct • First Meet',
    location: 'Add place here',
    tilt: 2.1,
    position: 'center 20%',
  },
];

/**
 * 4. OUR VIDEOS — Personal Video Gallery
 * Your 3 uploaded MP4 videos are already connected below!
 * Edit the titles, dates, and captions anytime.
 */
export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: 'video-1',
    src: '/media/videos/memory-1.mp4',
    title: 'Us Being Us',
    date: 'Video 01',
    caption: 'A little moment together that always makes me smile.',
  },
  {
    id: 'video-2',
    src: '/media/videos/memory-2.mp4',
    title: 'A Sweet Second',
    date: 'Video 02 • December 2026',
    caption: 'Short, real, and one of my favourite clips of you.',
  },
  {
    id: 'video-3',
    src: '/media/videos/memory-3.mp4',
    title: 'Our Evening Together',
    date: 'Video 03 • December 2026',
    caption: 'Every second with you is a memory I want to keep forever.',
  },
];

/**
 * 5. REASONS WHY I LOVE YOU — Interactive Reveal Cards
 */
export const LOVE_REASONS: ReasonItem[] = [
  {
    id: 1,
    tag: 'Reason 01',
    hint: 'Tap to reveal',
    message: 'Your smile instantly softens even the hardest day I have ever had.',
  },
  {
    id: 2,
    tag: 'Reason 02',
    hint: 'Tap to reveal',
    message: 'You are wonderfully goofy with me — never afraid to laugh till our cheeks hurt.',
  },
  {
    id: 3,
    tag: 'Reason 03',
    hint: 'Tap to reveal',
    message: 'The peace I feel when we are close together is something I never knew existed.',
  },
  {
    id: 4,
    tag: 'Reason 04',
    hint: 'Tap to reveal',
    message: 'You remember the tiny details and somehow always make me feel truly seen.',
  },
  {
    id: 5,
    tag: 'Reason 05',
    hint: 'Tap to reveal',
    message: 'Your kindness shines quietly in the way you care about the people around you.',
  },
  {
    id: 6,
    tag: 'Reason 06',
    hint: 'Tap to reveal',
    message: 'Even doing absolutely nothing turns into a favorite memory when it is with you.',
  },
  {
    id: 7,
    tag: 'Reason 07',
    hint: 'Tap to reveal',
    message: 'You inspire me to love more gently, dream a little bigger, and stay present.',
  },
  {
    id: 8,
    tag: 'Reason 08',
    hint: 'Tap to reveal',
    message: 'Because in every room, every crowd, and every lifetime — I would still choose you.',
  },
];

/**
 * 7. SPECIAL MEMORIES — Important Dates & Milestones
 */
export const SPECIAL_MEMORIES: SpecialMemoryItem[] = [
  {
    id: 'mem-1',
    date: '23 Nov',
    title: 'Our First Kiss',
    subtitle: 'Unforgettable Day',
    description: 'The moment the whole world went quiet and everything clicked into place.',
    image: '/media/photos/first-kiss.jpg',
    icon: 'heart',
  },
  {
    id: 'mem-2',
    date: 'Add Date Here',
    title: 'Under the Evening Sky',
    subtitle: 'Favorite Snapshot',
    description: 'Standing close, tired smiles, warm lights — one of the truest snapshots of us.',
    image: '/media/photos/sona-and-me.jpg',
    icon: 'camera',
  },
  {
    id: 'mem-3',
    date: 'Add Date Here',
    title: 'Our Unstoppable Laughs',
    subtitle: 'Core Memory',
    description: 'Silly filters, endless giggles, and proof that home can be a person.',
    image: '/media/photos/silly-smiles.jpg',
    icon: 'heart',
  },
  {
    id: 'mem-4',
    date: 'Coming Soon',
    title: 'Every Future Milestone',
    subtitle: 'To Be Written',
    description: 'Anniversaries, trips, late-night drives, and a thousand more reasons to celebrate us.',
    icon: 'calendar',
  },
];
