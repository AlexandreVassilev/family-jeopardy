/* ===================== sync.js: the link to Firebase =====================
   Every page loads this file. It connects to our Firebase Realtime Database,
   which is the shared "whiteboard" that all screens read and write.

   The settings below are NOT secret: Firebase expects them to be public.
   What protects the data is the set of rules in database.rules.json.       */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getDatabase, ref, onValue, get, set, push, remove, runTransaction, serverTimestamp, query, limitToLast } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";
import { ACTIONS, NO_UNDO, norm, msLeft } from "./game.js";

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

/* ---------- The shared clock ----------
   Every device's clock is a little off. Firebase tells us by how much, so `now()`
   is the same moment on every screen. The timers all count down to one end time. */
let offset = 0;
onValue(ref(db, ".info/serverTimeOffset"), snap => { offset = snap.val() || 0 });
export const now = () => Date.now() + offset;

/* ---------- Doing an action safely ----------
   `act` runs one action from game.js (pick, right, wrong...) as a "transaction":
   Firebase reads the latest game, we change it, and Firebase only saves it if
   nobody else changed it in between (otherwise it tries again with the new game).

   `v` is the game's version number that the button was drawn with. If the game
   has already moved on (for example, the first of two quick taps on "wrong" went
   through), the version no longer matches and the second tap does nothing.

   Before the change, a copy of the game goes into rooms/<CODE>/history for Undo. */
export async function act(code, v, name, extra = {}) {
  let before = null;
  const res = await runTransaction(ref(db, `rooms/${code}/game`), g => {
    if (!g) return g;                           // not loaded yet: Firebase tries again with the real game
    norm(g);
    if (g.v !== v) return;                      // "undefined" means: change nothing
    const copy = JSON.stringify({ g, left: g.cur ? msLeft(g.cur, now()) : 0 });
    if (!ACTIONS[name](g, { now: now(), ...extra })) return;
    g.v++; before = copy;
    return g;
  });
  if (res.committed && before && !NO_UNDO.includes(name)) await push(ref(db, `rooms/${code}/history`), before);
  return res.committed && !!before;
}

/* Calls `show(entry)` with the last saved copy for Undo ({key, json}), or null if there is none. */
export function watchLastUndo(code, show) {
  onValue(query(ref(db, `rooms/${code}/history`), limitToLast(1)), snap => {
    let last = null; snap.forEach(c => { last = { key: c.key, json: c.val() } }); show(last);
  });
}

/* Undo: puts back the copy saved before the last action. A running timer gets back
   the time it had left at that moment. */
export async function undo(code, v, entry) {
  const o = JSON.parse(entry.json);
  const res = await runTransaction(ref(db, `rooms/${code}/game`), g => {
    if (!g) return g;
    if ((g.v || 0) !== v) return;
    const back = o.g; back.v = g.v + 1;
    if (back.cur && back.cur.paused == null) back.cur.endsAt = now() + o.left;
    return back;
  });
  if (res.committed && res.snapshot.val()) await remove(ref(db, `rooms/${code}/history/${entry.key}`));
}

/* Loads a board of questions: questions-1.js or questions-2.js. */
export const loadBoard = n => import(`./questions-${n}.js`);

// Re-export the few Firebase tools the pages use, so they only import sync.js.
export { onValue, get, set, push, remove, runTransaction, serverTimestamp };
