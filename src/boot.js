// The page's first script: a visit link (?visit=CODE) opens a friend's museum (src/visit.js) and nothing of the game;
// anything else is the game (src/app.js).
import { NATIVE, registerServiceWorker } from './platform.js';

const code = (() => { try { return new URLSearchParams(location.search).get('visit'); } catch (e) { return null; } })();
const worker = (() => { try { return !code && !NATIVE ? navigator.serviceWorker : null; } catch (e) { return null; } })();
const initialController = worker?.controller;
const start = code ? import('./visit.js').then(m => m.start(code.toLowerCase())) : import('./app.js');

start.catch(error => {
  console.error('Perfect Palette could not start', error);
  const status = document.getElementById('boot-status');
  if (status) status.textContent = 'Perfect Palette couldn’t open.';
  else if (document.getElementById('app')?.childElementCount) return;
  if (!worker) return;

  // A failed import never reaches registration in app.js. Check for fresh files and retry
  // once a different worker takes over. A reload keeps the player’s browser save intact.
  const retry = () => {
    if (worker.controller && worker.controller !== initialController) location.reload();
  };
  worker.addEventListener('controllerchange', retry);
  retry();
  Promise.resolve(registerServiceWorker()).then(reg => reg?.update()).catch(() => {});
});
