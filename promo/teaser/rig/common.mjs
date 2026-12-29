// What the filming sessions share: the staged save, the date, layout sizes.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { REPO } from './rig.mjs';
globalThis.self ??= globalThis; globalThis.localStorage ??= { getItem: () => null, setItem() {} };
export const { EXHIBITS } = await import(pathToFileURL(path.join(REPO, 'src/exhibits.js')).href);
export const DAY = '2027-01-14';                       // the Daily of this date is the periwinkle (red 1, blue 4, white 2)
export const at = hm => new Date(`${DAY}T${hm}:00-05:00`).getTime();
export const PREFS = { sfx: true, music: false, vib: false, notif: false };
export const Q = 0.3405;                               // a quarter note of the music (176 bpm), in seconds
// layouts: reels = a 9:16 page (475x845), store = an iPhone page (390x845, 9:19.5)
export const LAYOUT = { reels: { w: 475, h: 845, out: [1080, 1920] }, store: { w: 390, h: 845, out: [886, 1920] } };
export const dprOf = (name, k = 1) => LAYOUT[name].out[0] / LAYOUT[name].w * k;
export const painting = id => EXHIBITS.flatMap(x => x.paintings).find(p => p.id === id);
// the save every session starts from: a level-14 player with a furnished museum; the Great Wave not painted yet
export function baseSave(now) {
  const s = JSON.parse(fs.readFileSync(new URL('./saves/furnished.json', import.meta.url), 'utf8'));
  Object.assign(s, { xp: 324, rounds: 412, screen: 'home', best: 14, streak: 3, round: null, daily: null, dailyLog: {} });
  Object.assign(s.econ, { coins: 1250, graceUntil: null, graceSeen: null, b: 7, at: now });
  delete s.pt.done['uk-wave']; delete s.hall.hung['uk-wave']; delete s.pt.cur['uk-wave'];
  s.hall.at = now - 40 * 60e3;                        // the visitors' jar: a little in it, not thousands
  return s;
}
// the game's sound in the key of the music: its harp and piano notes moved from C to F sharp
export const patchSound = { 'src/sound.js': t => { const a = 'const st = n => 2 ** (n / 12);'; if (!t.includes(a)) throw new Error('sound patch'); return t.replace(a, 'const st = n => 2 ** ((n + 6) / 12);'); } };
export const patchHall = cap => ({ 'src/hall3d.js': t => { const n = t.split(',2)*this.quality.ratio').length - 1; if (n !== 2) throw new Error('hall3d patch: ' + n); return t.replaceAll(',2)*this.quality.ratio', `,${cap})*this.quality.ratio`); } });
// where a layout's sessions hand the played save on (the Wave painted): beside their output folders
export const afterWave = out => path.join(path.dirname(path.resolve(out)), 'after-wave.json');
export const tmp = name => path.join(process.env.TMPDIR || '/tmp', 'teaser', name);
export const quietLog = l => !/MODULE_TYPELESS|Reparsing|To eliminate|trace-warnings/.test(l);
