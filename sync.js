/* ===================== sync.js: the link to Firebase =====================
   Every page loads this file. It connects to our Firebase Realtime Database,
   which is the shared "whiteboard" that all screens read and write.

   The settings below are NOT secret: Firebase expects them to be public.
   What protects the data is the set of rules in database.rules.json.       */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getDatabase, ref, onValue, set, runTransaction } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

// Filled in from the Firebase console (Project settings > Your apps).
const firebaseConfig = {
  apiKey: "AIzaSyAWyffApMZ9StBqY0P12aCvQGGDo1iWa-Q",
  authDomain: "family-jeopardy-7f9a9.firebaseapp.com",
  databaseURL: "https://family-jeopardy-7f9a9-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "family-jeopardy-7f9a9",
  appId: "1:479659728992:web:b93d294c92dfca83d8e305"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

// A shortcut to a place inside one room, for example roomRef("TEST", "score").
// Everything we store lives under rooms/<CODE>/..., which the rules allow.
export const roomRef = (code, path = "") => ref(db, `rooms/${code}/${path}`);

// Calls `show(true/false)` whenever this device connects to or loses Firebase.
export function watchConnection(show) {
  onValue(ref(db, ".info/connected"), snap => show(snap.val() === true));
}

// Re-export the few Firebase tools the pages use, so they only import sync.js.
export { onValue, set, runTransaction };
