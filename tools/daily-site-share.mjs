// node tools/daily-site-share.mjs — writes the pages a shared score links to: daily/s/1.html … 30.html and more.html.
// Each is the daily's own page (daily/index.html) with the score as its title for a link preview, so a texted score is
// a link that shows "… in 12 tries. Can you do better?" over today's color and opens the game when tapped; nothing is
// redirected (Jared, 2027-01-01: "make this a URL preview instead of a picture so they can click on it").
// Run after any change to daily/index.html; the "Daily link picture" workflow runs it every night with the picture.
import fs from 'node:fs';
export const MOST = 30, NAMES = [...Array.from({ length: MOST }, (_, i) => String(i + 1)), 'more'];
export const titleOf = k => (k === 'more' ? `It took me over ${MOST} tries to match today’s color. Can you do better?` : k === '1' ? 'I matched today’s color on my first try. Can you?' : `I matched today’s color in ${k} tries. Can you do better?`);
export function page(html, k) {
  const swap = (re, to) => { if (!re.test(html)) throw new Error(`daily/index.html has no ${re}`); html = html.replace(re, to); };
  swap(/<meta charset="utf-8">\n/, '<meta charset="utf-8">\n<base href="../">\n<meta name="robots" content="noindex">\n');
  swap(/<link rel="canonical"[^>]*>\n/, '');
  swap(/(<meta property="og:title" content=")[^"]*(">)/, `$1${titleOf(k)}$2`);
  swap(/(<meta property="og:url" content="[^"]*\/daily\/)(">)/, `$1s/${k}$2`);
  return html;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const D = new URL('../daily/', import.meta.url), html = fs.readFileSync(new URL('index.html', D), 'utf8'); let n = 0;
  fs.mkdirSync(new URL('s/', D), { recursive: true });
  for (const k of NAMES) { const f = new URL(`s/${k}.html`, D), t = page(html, k); if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== t) { fs.writeFileSync(f, t); n++; } }
  console.log(`daily share pages: ${n} of ${NAMES.length} written`);
}
