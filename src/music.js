// The music. Outside the gallery hall (home, Endless, painting, the gallery's lists) the calm tracks play in a shuffle
// (CALM, Jared's call 2026-12-12: the epic songs are for walking the hall only). In the hall a song plays on repeat:
// every player owns The Ancient Legend from the start; the rest are bought once with paint drops in the shop and can be
// set for the hall itself or for any of its exhibit rooms (Settings › Songs). A room with no song plays the hall's.
//
// Songs are from OpenGameArt (CC0) and Kevin MacLeod (CC BY 4.0, credited in Settings and the README).
// `preview` is a 15-second clip and `at` is its start in the full song, in seconds.
const M = 'assets/music/';
const song = (id, name, by, lic, at, price) => ({ id, name, by, lic, at, price, file: M + id + '.mp3', preview: M + 'preview/' + id + '.mp3' });
const macLeod = (id, name, at) => song(id, name, 'Kevin MacLeod', 'CC BY 4.0', at, 100);
export const DEFAULT_SONG = 'legend';
export const SONGS = [
  song('legend', 'The Ancient Legend', 'vitalezzz', 'CC0', 18, 0),
  song('ending', 'Ending Scene', 'nene', 'CC0', 37, 100),
  song('sunrise', 'New Sunrise', 'nene', 'CC0', 74, 100),
  song('fly', 'Determined to Fly', 'OwlishMedia', 'CC0', 28, 100),
  macLeod('armies', 'Five Armies', 129.5),
  macLeod('inspired', 'Inspired', 220),
  song('eclipse', 'Eclipse Legion', 'vitalezzz', 'CC0', 16, 100),
  song('memories', 'Chasing Memories', 'vitalezzz', 'CC0', 92, 100),
  song('path', "Adventurer's Path", 'vitalezzz', 'CC0', 100, 100),
  song('grass', 'Fantasy Grasslands', 'Doge', 'CC0', 29, 100),
  macLeod('ishikari', 'Ishikari Lore', 117),
  macLeod('senbazuru', 'Senbazuru', 41),
  macLeod('ripples', 'Ripples', 138),
  macLeod('suonatore', 'Suonatore di Liuto', 55.5),
  macLeod('gilt', 'Court of the Queen', 119.5),
  macLeod('atelier', 'Gaslamp Funworks', 79.5),
  macLeod('pond', 'Gymnopedie No. 1', 141),
  macLeod('tide', 'Achaidh Cheide', 102),
  macLeod('fox', 'Enchanted Valley', 70),
  macLeod('lotus', 'Mystery Bazaar', 112),
  macLeod('orbit', 'Frozen Star', 55.5),
  macLeod('frost', 'Frost Waltz', 90.5),
  macLeod('story', 'Fairytale Waltz', 66.5),
  macLeod('desert', 'Return of the Mummy', 137),
];
export const songOf = id => SONGS.find(s => s.id === id) || null;

// Exhibit recommendations only affect the order in Decorate. Any song can be used in any room or hall.
const EXHIBIT_SONGS = new Map(Object.entries({
  first: ['legend', 'pond'],
  ukiyoe: ['ishikari', 'senbazuru', 'ripples'],
  masters: ['gilt', 'suonatore'],
  impress: ['pond', 'frost'],
  posters: ['atelier', 'frost'],
  vangogh: ['pond', 'memories'],
  klimt: ['frost', 'story'],
  storybook: ['fox', 'story'],
  space: ['orbit', 'fly'],
  ink: ['suonatore', 'pond'],
  nature: ['pond', 'fox'],
  oldmasters: ['gilt', 'suonatore'],
  modern: ['atelier', 'pond'],
  abstract: ['orbit', 'inspired'],
  silver: ['atelier', 'story'],
  egypt: ['lotus', 'desert'],
  renaissance: ['suonatore', 'gilt'],
  dinos: ['armies', 'eclipse'],
  pirates: ['tide', 'path'],
  animals: ['fox', 'grass'],
  fairytales: ['story', 'fox', 'legend'],
  winter: ['frost', 'orbit'],
}));
export const songsFor = exhibitId => EXHIBIT_SONGS.get(exhibitId) || [];

// The calm background tracks, shuffled everywhere outside the hall (CC0, OpenGameArt).
export const CALM = [
  { file: M + 'catmint.mp3', name: 'Catmint', by: 'Kistol' },
  { file: M + 'forget.mp3', name: 'Forget-me-not', by: 'Kistol' },
  { file: M + 'sleepy.mp3', name: 'Sleepy Clouds', by: 'Fupi' },
  { file: M + 'first-snow.mp3', name: 'First Snow', by: 'Holizna' },
  { file: M + 'snow-drift.mp3', name: 'Snow Drift', by: 'Holizna' },
];
