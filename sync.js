/* ===================== sync.js: the link to Firebase =====================
   Every page loads this file. It connects to our Firebase Realtime Database,
   which is the shared "whiteboard" that all screens read and write.

   The settings below are NOT secret: Firebase expects them to be public.
   What protects the data is the set of rules in database.rules.json.       */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getDatabase, ref, onValue, get, set, push, remove, runTransaction, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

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
// "Not connected" is only reported after 2 seconds, because every page starts
// unconnected for a moment and we don't want a warning to flash on screen.
export function watchConnection(show) {
  let wait = null;
  onValue(ref(db, ".info/connected"), snap => {
    clearTimeout(wait);
    if (snap.val() === true) show(true); else wait = setTimeout(() => show(false), 2000);
  });
}

/* Keeps the screen from going to sleep, on browsers that allow it.
   The browser drops this when the page is hidden, so we ask again when it comes back. */
export function keepAwake() {
  if (!("wakeLock" in navigator)) return;
  const ask = () => { if (document.visibilityState === "visible") navigator.wakeLock.request("screen").catch(() => {}) };
  document.addEventListener("visibilitychange", ask);
  ask();
}

/* Remembers small things on this device only (which room, which team).
   Wrapped in try/catch because private browsing can block it. */
export const remember = {
  get: k => { try { return localStorage.getItem("jeopardy-" + k) } catch { return null } },
  set: (k, v) => { try { v == null ? localStorage.removeItem("jeopardy-" + k) : localStorage.setItem("jeopardy-" + k, v) } catch {} }
};

// Re-export the few Firebase tools the pages use, so they only import sync.js.
export { onValue, get, set, push, remove, runTransaction, serverTimestamp };
