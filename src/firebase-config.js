// The game's Firebase project (the admin site's switches and the play log). These two values are public by design:
// a web app's API key only names the project; what anyone may read or write is decided by firestore.rules.
// Both empty: the game runs exactly as before, on the switches shipped in src/remote.js, and logs nothing.
export const FIREBASE = {
  projectId: 'the-perfect-palette',
  apiKey: 'AIzaSyBTfNeh-Gbn3lnnL7bDioIvqQdpjdxhfmg',
  authDomain: 'the-perfect-palette.firebaseapp.com',   // '<projectId>.firebaseapp.com': the admin site's Google sign-in
};
