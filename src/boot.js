// The page's first script: a visit link (?visit=CODE) opens a friend's museum (src/visit.js) and nothing of the game;
// anything else is the game (src/app.js).
const code = (() => { try { return new URLSearchParams(location.search).get('visit'); } catch (e) { return null; } })();
if (code) import('./visit.js').then(m => m.start(code.toLowerCase()));
else import('./app.js');
