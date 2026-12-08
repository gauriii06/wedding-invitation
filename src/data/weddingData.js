/**
 * CENTRAL CONFIGURATION
 * ---------------------------------------------------------------
 * Everything a guest sees (names, dates, venues, music, copy) lives here.
 * Every value marked PLACEHOLDER must be replaced before sharing.
 *
 * Dates: use ISO-8601 WITH a UTC offset so countdowns are correct for every
 * guest regardless of their device time zone. India Standard Time = +05:30.
 *   e.g. "2027-01-01T18:00:00+05:30"
 *
 * The dates below are PLACEHOLDERS only, so the countdown has something to
 * count towards during development. They are not real event dates.
 */

export const couples = [
  { id: 'couple-1', bride: 'Meera', groom: 'Aarav' }, // PLACEHOLDER
  { id: 'couple-2', bride: 'Ananya', groom: 'Rohan' }, // PLACEHOLDER
];

export const families = {
  // PLACEHOLDER family names used on the closing screen
  hosts: 'The Families of Meera, Aarav, Ananya & Rohan',
};

/** Audio source paths. Drop real files into /public/audio with these names. */
export const audioTracks = {
  // Subtle ambient track played on the event-selection screen.
  // If this file is missing the home screen is simply silent.
  home: '/audio/home.mp3',
  engagement: '/audio/engagement.mp3',
  sangeet: '/audio/sangeet.mp3',
  wedding: '/audio/wedding.mp3',
};

export const music = {
  masterVolume: 0.7, // 0..1
  crossfadeMs: 1400,
};

const PLACEHOLDER_ADDRESS = 'Jaipur, Rajasthan';

export const events = [
  {
    id: 'engagement',
    title: 'Engagement',
    subtitle: 'A Ring Ceremony',
    tagline: 'Two promises. One beautiful beginning.',
    cardTagline: 'Rings, roses and a promise',
    startISO: '2027-01-01T17:00:00+05:30', // PLACEHOLDER
    endISO: '2027-01-01T21:00:00+05:30', // PLACEHOLDER
    timeLabel: '5:00 PM onwards', // PLACEHOLDER
    dateLabel: null, // optional override; auto-formatted from startISO when null
    venueName: 'Jai Mahal Palace',
    address: 'Jaipur, Rajasthan',
    description: 'Join us as we celebrate the engagement of our two couples.',
    dressCode: null,
    muhurat: null,
  },
  {
    id: 'sangeet',
    title: 'Sangeet',
    subtitle: 'The Grand Musical Night',
    tagline: 'Lights. Music. Garba. Tonight, we dance.',
    cardTagline: 'Lights, music and a night to dance',
    startISO: '2027-01-02T19:00:00+05:30', // PLACEHOLDER
    endISO: '2027-01-02T23:59:00+05:30', // PLACEHOLDER
    timeLabel: '7:00 PM onwards', // PLACEHOLDER
    dateLabel: null,
    venueName: 'Sangeet Venue',
    address: 'Jaipur, Rajasthan',
    description: 'An evening of music, dance and celebration for our two couples.',
    dressCode: null,
    muhurat: null,
  },
  {
    id: 'wedding',
    title: 'Wedding',
    tagline: 'With the blessings of our elders, two families become one.',
    cardTagline: 'Vows beneath palace arches',
    startISO: '2027-01-03T10:00:00+05:30', // PLACEHOLDER
    endISO: '2027-01-03T15:00:00+05:30', // PLACEHOLDER
    timeLabel: '10:00 AM onwards', // PLACEHOLDER
    dateLabel: null,
    venueName: 'Wedding Venue',
    address: 'Jaipur, Rajasthan',
    description: 'The wedding ceremonies of our two couples.',
    dressCode: null,
    muhurat: 'null', // set to null to hide
  },
];

export const eventById = Object.fromEntries(events.map((e) => [e.id, e]));

export const closing = {
  thanks: 'Thank you for being part of our celebrations',
  message:
    'Your presence and blessings will make our celebrations complete. We look forward to welcoming you with all our love.', // PLACEHOLDER copy
  signoff: 'With love and gratitude',
};

/** Which track belongs to which screen. Screen ids: 'home' or an event id. */
export const screenMusic = {
  home: 'home',
  engagement: 'engagement',
  sangeet: 'sangeet',
  wedding: 'wedding',
};

export const EVENT_IDS = events.map((e) => e.id);

export function coupleNames(c) {
  return `${c.bride} & ${c.groom}`;
}

export function isPlaceholderAddress(address) {
  return !address || address.includes('PLACEHOLDER');
}
