// The game's songs. Every player owns The Ancient Legend from the start and it plays everywhere; the rest are bought once
// with paint drops in the shop and can then be set to play in the main area or in any exhibit (the Music screen, from
// Settings). A place with no song of its own plays the main area's. sound.js plays the place's song on repeat.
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
  song('catmint', 'Catmint', 'Kistol', 'CC0', 52.5, 100),
  song('forget', 'Forget-me-not', 'Kistol', 'CC0', 88, 100),
  song('sleepy', 'Sleepy Clouds', 'Fupi', 'CC0', 47, 100),
  song('first-snow', 'First Snow', 'Holizna', 'CC0', 115, 100),
  song('snow-drift', 'Snow Drift', 'Holizna', 'CC0', 112.5, 100),
];
export const songOf = id => SONGS.find(s => s.id === id) || null;
