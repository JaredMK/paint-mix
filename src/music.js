// The music. Outside the gallery hall (home, Endless, painting, the gallery's lists) the calm tracks play in a shuffle
// (CALM, Jared's call 2026-12-12: the epic songs are for walking the hall only). In the hall a song plays on repeat:
// every player owns The Ancient Legend from the start; the rest are bought once with paint drops in the shop and can be
// set for the hall itself or for any of its exhibit rooms (Settings › Songs). A room with no song plays the hall's.
//
// Every song is CC0 (public domain) from OpenGameArt.org except Kevin MacLeod's two, which are CC BY 4.0 and must keep
// their credit (Settings and the README name them): "Kevin MacLeod (incompetech.com), licensed under CC BY 4.0".
// `preview` is a 15-second clip of each song's fullest stretch (never its opening), cut by loudness when the songs were
// added; `at` is where in the song it starts, in seconds.
const M = 'assets/music/';
const song = (id, name, by, lic, at, price) => ({ id, name, by, lic, at, price, file: M + id + '.mp3', preview: M + 'preview/' + id + '.mp3' });
export const DEFAULT_SONG = 'legend';
export const SONGS = [
  song('legend', 'The Ancient Legend', 'vitalezzz', 'CC0', 18, 0),
  song('ending', 'Ending Scene', 'nene', 'CC0', 37, 100),
  song('sunrise', 'New Sunrise', 'nene', 'CC0', 74, 100),
  song('fly', 'Determined to Fly', 'OwlishMedia', 'CC0', 28, 100),
  song('armies', 'Five Armies', 'Kevin MacLeod', 'CC BY 4.0', 129.5, 100),
  song('inspired', 'Inspired', 'Kevin MacLeod', 'CC BY 4.0', 220, 100),
  song('eclipse', 'Eclipse Legion', 'vitalezzz', 'CC0', 16, 100),
  song('memories', 'Chasing Memories', 'vitalezzz', 'CC0', 92, 100),
  song('path', "Adventurer's Path", 'vitalezzz', 'CC0', 100, 100),
  song('grass', 'Fantasy Grasslands', 'Doge', 'CC0', 29, 100),
];
export const songOf = id => SONGS.find(s => s.id === id) || null;

// The calm background tracks, shuffled everywhere outside the hall (CC0, OpenGameArt).
export const CALM = [
  { file: M + 'catmint.mp3', name: 'Catmint', by: 'Kistol' },
  { file: M + 'forget.mp3', name: 'Forget-me-not', by: 'Kistol' },
  { file: M + 'sleepy.mp3', name: 'Sleepy Clouds', by: 'Fupi' },
  { file: M + 'first-snow.mp3', name: 'First Snow', by: 'Holizna' },
  { file: M + 'snow-drift.mp3', name: 'Snow Drift', by: 'Holizna' },
];
