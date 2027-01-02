# Admin site

Kroma Mix (the daily's own site) has its own stats page, `daily/admin/`, on the same Firebase project and admin list.

`admin.html` (https://jaredmk.github.io/paint-mix/admin.html): the game's switches and the beta's play numbers.
Only Google accounts listed in Firestore's `admins` collection can read the numbers or change the switches; the
database enforces that (`firestore.rules`), not just the page. Linked from nowhere, not in the iPhone app, and the
service worker never caches it.

## One-time setup (about 10 minutes)

1. **Create the project.** https://console.firebase.google.com → Add project → name it (e.g. `perfect-palette`).
   Google Analytics: off (not needed).
2. **Firestore.** Build → Firestore Database → Create database → Standard edition, a US location (e.g. `nam5`),
   **Start in production mode**.
3. **Google sign-in.** Build → Authentication → Get started → Sign-in method → Google → Enable → pick the support
   email → Save. Then Settings → Authorized domains → Add domain → `jaredmk.github.io`.
4. **Web app config.** Project settings (gear) → General → Your apps → the `</>` (Web) button → nickname
   `admin` → Register (no Hosting). Copy `projectId`, `apiKey` and `authDomain` into `src/firebase-config.js`
   (these are public identifiers, safe in a public repo; the rules are what protect the data). Commit and push.
5. **Rules.** Easiest: Firestore → Rules tab → paste the whole of `firestore.rules` → Publish.
   (Or with the CLI from the repo: `npx firebase-tools login`, then
   `npx firebase-tools deploy --only firestore:rules --project <projectId>`.)
6. **Make yourself admin.** Open `/admin.html`, sign in with Google. The page shows your UID. In the console:
   Firestore → Start collection → ID `admins` → Document ID = that UID → add any field (`name` = `Jared`) → Save.
   Reload the admin page.
7. **Leave your own phones out.** On each test phone: Settings → Debug tools → "Leave this phone out of the stats".
   The admin's "Include my test phones" box brings them back.

## What players get

- Switches are read each time the game opens with a connection. Two-step mix and the Debug tools row change at once;
  exhibits and paintings change from the launch after that (the game builds its gallery as it loads).
- With no connection, or before the first download, the game uses its built-in defaults (everything released,
  two-step on, Debug row shown). The last switches downloaded stay on the phone.
- A hidden exhibit or painting keeps every player's progress; turning it back on brings it back.
- **Live updates** (iPhone app): on, an installed app takes the website's newest game by itself (see
  `docs/PROJECT_NOTES.md`, Build, test, deploy). Off, apps stay on the game they have; turn it off if a bad build went
  out, fix it, then turn it on again. The first time you turn it off, publish `firestore.rules` again first
  (`firebase deploy --only firestore:rules`, or paste the file into the console): the rules from before don't know
  this switch and refuse the save.

## The play log

Each phone queues small events (`src/remote.js` `track`) and sends them in batches (at most every 5 minutes, and when
the game goes to the background) as documents in `ev`: `d` device id, `c` sent at, `v` build, `p` web/ios,
`x` test phone, `n` count, `e` the events as JSON. Offline, they wait on the phone (up to 3,000).
Events: `open`, `t` (seconds by area), `go` (screen), `mix` (`m` e/p/w, `pct`), `lvl`, `popen`, `pdone`, `share`,
`shop`, `buy`, `deco`. The page counts everything in `admin/stats.js`.

Free tier: 50,000 reads and 20,000 writes a day. A phone writes a few batches a session; the admin page reads one
document per batch in the range, so a beta of dozens of players stays well inside it.

**Retention:** the privacy page promises at most two years. Delete old `ev` documents in the console (or ask Claude
for a cleanup script) before then.

## Museum visit links

In the 3D hall (and the flat hall) a Share button appears once Firebase is set up. It saves a frozen copy of the
player's open rooms and painted versions as one document in `visits/{code}` (8 letters; `s` the museum as JSON,
`c` made at, `v` build) and gives a link `https://jaredmk.github.io/paint-mix/?visit=CODE`. The link opens a
read-only walk-through (`src/visit.js`, through `src/boot.js`): no game, nothing saved, a "Get Perfect Palette"
button. The same museum unchanged reuses its link. Anyone with the link can read the copy; nobody can list,
change or delete them (`firestore.rules`). A copy is 20-60 KB; old ones can be deleted in the console.
In the iPhone app the link opens in Safari (opening it in the app would need a custom domain for Universal Links).

## App Store privacy labels (App Store Connect → App Privacy)

- Do you collect data? **Yes.**
- Data type: **Usage Data → Product Interaction** (only this one).
- Used for: **Analytics** (and App Functionality is fine to leave unticked).
- Linked to the user's identity? **No.**
- Used for tracking? **No.**
- Everything else (contact info, identifiers, diagnostics, location, purchases…): **not collected.**
  The random device ID is not an Apple identifier or advertising ID and isn't linked to anyone, so "Identifiers" stays
  unticked.
