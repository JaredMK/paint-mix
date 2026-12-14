// Draws every piece of the catalogue (src/decor.js) with the hall's own models and materials and writes their pictures
// to assets/decor.webp: one sheet, COLS across, in the list's order (the Decorate sheet shows them: src/curate.js).
// Run again whenever a piece is added or its model changes:   node tools/thumbs.mjs [--shot file.png]
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { build } from 'esbuild';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs')); }

const here = new URL('.', import.meta.url).pathname, out = new URL('../../assets/decor.webp', import.meta.url).pathname;
const entry = `
import * as THREE from 'three';
import { Zone } from '${here}../src/kit.js';
import { makeMats, BUCKETS } from '${here}../src/mats.js';
import { addPiece, addRug } from '${here}../src/decor3d.js';
import { DECOR } from '${here}../../src/decor.js';
window.draw = (CELL, COLS) => {
  const S = CELL * 2, gl = document.createElement('canvas'); gl.width = gl.height = S;
  const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setClearColor(0x000000, 0);
  const { M } = makeMats(renderer, null);
  const sheet = document.createElement('canvas'); sheet.width = CELL * COLS; sheet.height = CELL * Math.ceil(DECOR.length / COLS);
  const cx = sheet.getContext('2d'); cx.imageSmoothingQuality = 'high';
  const tris = {};
  DECOR.forEach((p, i) => {
    const zone = new Zone('t'), scene = new THREE.Scene(), box = new THREE.Box3();
    const rug = p.kind === 'rug';
    if (rug) addRug(zone, null, p, 0, 0, p.m === 'runner' ? 0.5 : 0.8, p.m === 'runner' ? 1.15 : 1.1); else addPiece(zone, new THREE.Matrix4(), p, 7 + i, false);
    let n = 0;
    for (const b of Object.keys(zone.g)) {
      const g = zone.g[b]; if (g.empty || b === 'shade' || b === 'light') continue;
      const geom = g.build(), mesh = new THREE.Mesh(geom, M[b]); mesh.renderOrder = BUCKETS[b].order || 0; scene.add(mesh); box.union(geom.boundingBox); n += geom.index.count / 3;
    }
    tris[p.id] = n;
    const c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
    const dir = (rug ? new THREE.Vector3(0.9, 1.25, 0.75) : new THREE.Vector3(0.62, 0.42, 1)).normalize();
    const cam = new THREE.PerspectiveCamera(22, 1, 0.1, 60);
    // far enough back that the box's corners all fit
    let need = 0; const fwd = dir.clone().negate(), right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize(), up = new THREE.Vector3().crossVectors(right, fwd);
    const tan = Math.tan(11 * Math.PI / 180) * 0.9;
    for (let k = 0; k < 8; k++) {
      const v = new THREE.Vector3((k & 1 ? 0.5 : -0.5) * sz.x, (k & 2 ? 0.5 : -0.5) * sz.y, (k & 4 ? 0.5 : -0.5) * sz.z);
      need = Math.max(need, Math.max(Math.abs(v.dot(right)), Math.abs(v.dot(up))) / tan - v.dot(fwd));
    }
    cam.position.copy(c).addScaledVector(dir, need); cam.lookAt(c);
    renderer.render(scene, cam);
    cx.drawImage(gl, (i % COLS) * CELL, Math.floor(i / COLS) * CELL, CELL, CELL);
    scene.traverse(o => o.geometry && o.geometry.dispose());
  });
  return { n: DECOR.length, tris, webp: sheet.toDataURL('image/webp', 0.92), png: sheet.toDataURL('image/png') };
};`;
const js = (await build({ stdin: { contents: entry, resolveDir: here, loader: 'js' }, bundle: true, format: 'iife', write: false, logLevel: 'error' })).outputFiles[0].text;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
page.on('pageerror', e => { console.error('page error:', e.message); process.exitCode = 1; });
await page.setContent('<canvas></canvas>');
await page.addScriptTag({ content: js });
const r = await page.evaluate(() => window.draw(144, 8));
fs.mkdirSync(new URL('../../assets/', import.meta.url).pathname, { recursive: true });
fs.writeFileSync(out, Buffer.from(r.webp.split(',')[1], 'base64'));
const i = process.argv.indexOf('--shot');
if (i > 0) fs.writeFileSync(process.argv[i + 1], Buffer.from(r.png.split(',')[1], 'base64'));
const most = Object.entries(r.tris).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => `${k} ${v}`).join(', ');
console.log(`${r.n} pieces -> ${out} (${(fs.statSync(out).size / 1024).toFixed(0)} KB); most triangles: ${most}`);
await browser.close();
