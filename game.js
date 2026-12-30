/* ===================== game.js: the rules and the text =====================
   Shared by board.html (Mac), host.html (host's phone) and index.html (players).
   Copied from sections 2 and 3 of mockup.html. Nothing in here draws on screen.

   The whole game lives in one object, called `g` below, stored in Firebase at
   rooms/<CODE>/game. Every action (pick, right, wrong...) is a small function
   that changes `g`. sync.js runs them safely, so all screens see the same thing.

   One difference with the mockup: there, one page knew the time. Here each device
   has its own clock, so every function that needs the time gets `now`, the time
   on Firebase's clock (see sync.js).                                            */

/* ---------- 2. GAME RULES ---------- */
export const POINTS = [100, 200, 300, 400, 500], SECONDS = [60, 60, 90, 90, 120], STEAL_SECONDS = 30, HINTS = 2;
export const MIN_TEAMS = 2, MAX_TEAMS = 8;

// Mixes a list in random order (the playing order and the stealing team are drawn with this).
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };

/* Room codes: 4 capital letters. We leave out I and O because they look like 1 and 0. */
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
export const randomCode = () => Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join("");
export const isCode = s => /^[A-Z]{4}$/.test(s || "");

// A team name: no spaces at the ends, no double spaces, at most 18 characters.
export const cleanName = s => String(s || "").trim().replace(/\s+/g, " ").slice(0, 18);

/* Firebase doesn't keep empty lists or empty values, so we put them back after
   every read. Without this, "nobody has tried yet" would come back as "missing". */
export function norm(g) {
  if (!g) return g;
  g.v = g.v || 0;              // goes up by one at every action (stops double taps, see sync.js)
  g.used = g.used || {};       // squares already played, like {"3-2": true}
  g.teams = g.teams || {};
  g.order = g.order || [];
  g.turn = g.turn || 0;        // how many squares have been picked
  g.ending = !!g.ending;       // the host pressed "End game": finish this round, then stop
  if (g.cur) {                 // the question being played
    g.cur.tried = g.cur.tried || [];
    g.cur.paused = g.cur.paused ?? null;
    g.cur.winner = g.cur.winner ?? null;
    g.cur.hint = !!g.cur.hint;
  } else g.cur = null;
  return g;
}

// The teams in the order they joined. Firebase keys made by push() sort by time.
export const teamList = g => Object.entries(g?.teams || {}).sort(([a], [b]) => a < b ? -1 : 1).map(([id, t]) => ({ id, ...t }));

/* The lobby: adds a team. Returns "" if it worked, or the reason it didn't:
   "started" (too late), "full" (already 8 teams), "taken" (same name) or "catTaken" (another team has that character).
   `cat` is the number of the team's character in CAT_LIST (draw.js), 0 to 10. */
export const CAT_COUNT = 11;
export const takenCats = g => { const used = teamList(g).map(t => t.cat).filter(c => c != null); return used.length >= CAT_COUNT ? [] : used };
export function addTeam(g, id, name, lang, cat) {
  if (g.phase !== "lobby") return "started";
  const teams = teamList(g);
  if (teams.length >= MAX_TEAMS) return "full";
  if (teams.some(t => t.name.toLowerCase() === name.toLowerCase())) return "taken";
  if (cat != null && takenCats(g).includes(cat)) return "catTaken";
  g.teams = g.teams || {};
  g.teams[id] = { name, lang, cat: cat ?? null, score: 0, hints: HINTS };
  return "";
}

const T_ = (g, id) => g.teams[id];
/* Counters for the statistics on the final screen. They never change the score:
   ok = right answers to its own questions, steals = right answers to other teams' questions, wrong = wrong answers,
   missed = the value of the questions it got wrong, fast = its fastest right answer in milliseconds,
   run / best = right answers in a row, now and at best, hints = hints used. */
const stats = t => t.st = { ok: 0, steals: 0, wrong: 0, missed: 0, run: 0, best: 0, hints: 0, ...t.st };
export const picker = g => g.order[g.turn % g.order.length];       // the id of the team whose turn it is to pick

/* Timer: one end time, and every screen counts down to it. While paused we keep the time left instead. */
const startTimer = (k, s, now) => { k.total = s; k.endsAt = now + s * 1000; k.paused = null };
export const msLeft = (k, now) => k.paused !== null ? k.paused : k.endsAt - now;
// Time is up: the snowman has fallen. Each device works this out by itself from the end time.
export const isUp = (k, now) => !!k && k.phase === "answer" && k.paused === null && now >= k.endsAt;

export const canHint = (g, now) => { const k = g.cur; return !!k && k.phase === "answer" && k.paused === null && !isUp(k, now) && !k.hint && !k.tried.length && k.r >= 1 && k.r <= 3 && T_(g, k.player).hints > 0 };

// The game ends when every square is used, or at the end of a round after "End game".
function endCheck(g, total) {
  if (Object.keys(g.used).length >= total || (g.ending && g.turn % g.order.length === 0)) g.phase = "end";
}

/* The actions. Each one gets the game and returns true if it changed something,
   or false if it isn't allowed right now (then nothing happens).
   `x` holds `now` and any extra details, like which square was clicked. */
export const ACTIONS = {
  // The host presses Start: the playing order is drawn at random, then never changes.
  start(g) {
    if (g.phase !== "lobby") return false;
    const ids = teamList(g).map(t => t.id);
    if (ids.length < MIN_TEAMS || ids.length > MAX_TEAMS) return false;
    g.order = shuffle(ids); g.turn = 0; g.phase = "play";
    return true;
  },
  // A square is clicked on the Mac: the question opens and the timer starts at once.
  pick(g, x) {
    const { c, r, now } = x;
    if (g.phase !== "play" || g.cur || g.used[c + "-" + r]) return false;
    g.cur = { c, r, value: POINTS[r], player: picker(g), tried: [], hint: false, phase: "answer", winner: null };
    startTimer(g.cur, SECONDS[r], now);
    return true;
  },
  right(g, { now }) {
    const k = g.cur; if (!k || k.phase !== "answer" || k.paused !== null) return false;
    const s = stats(T_(g, k.player)), took = Math.max(1, Math.round(k.total * 1000 - msLeft(k, now)));
    s[k.tried.length ? "steals" : "ok"]++; s.run++; s.best = Math.max(s.best, s.run); s.fast = Math.min(s.fast || took, took);
    T_(g, k.player).score += k.value; k.winner = k.player; k.phase = "reveal";
    return true;
  },
  // Wrong: a random team that hasn't tried yet gets 30 seconds to steal. Everyone wrong: nobody scores.
  wrong(g, { now }) {
    const k = g.cur; if (!k || k.phase !== "answer" || k.paused !== null) return false;
    const s = stats(T_(g, k.player)); s.wrong++; s.missed += k.value; s.run = 0;
    k.tried.push(k.player);
    const left = g.order.filter(id => !k.tried.includes(id));
    if (!left.length) { k.phase = "reveal"; return true }
    k.player = shuffle(left)[0];
    if (k.r >= 1 && k.r <= 3) k.value = Math.max(100, k.value - 100);   // 100 and 500 never drop
    startTimer(k, STEAL_SECONDS, now);
    return true;
  },
  // A hint costs 100 points, or nothing at 0.
  hint(g, { now }) {
    if (!canHint(g, now)) return false;
    const p = T_(g, g.cur.player); p.hints--; p.score = Math.max(0, p.score - 100); g.cur.hint = true; stats(p).hints++;
    return true;
  },
  // Pause and resume. While paused we keep the time left; when resuming, a new end time.
  pause(g, { now }) {
    const k = g.cur; if (!k || k.phase !== "answer" || isUp(k, now)) return false;
    if (k.paused === null) k.paused = Math.max(0, msLeft(k, now)); else { k.endsAt = now + k.paused; k.paused = null }
    return true;
  },
  // "Back to the board": the square is crossed out, and the next team in the order picks.
  back(g, { total }) {
    if (!g.cur || g.cur.phase !== "reveal") return false;
    g.used[g.cur.c + "-" + g.cur.r] = true; g.cur = null; g.turn++;
    endCheck(g, total);
    return true;
  },
  // "End game" (press again to cancel). Ends now if we are between two rounds, otherwise after this round.
  endGame(g) {
    if (g.phase !== "play") return false;
    g.ending = !g.ending;
    if (g.ending && !g.cur && g.turn > 0 && g.turn % g.order.length === 0) g.phase = "end";
    return true;
  },
  // The host corrects a score by hand. A total never goes below 0.
  adjust(g, { id, d }) {
    const t = g.teams[id]; if (!t || g.phase === "lobby") return false;
    t.score = Math.max(0, t.score + d);
    return true;
  }
};
// Pause is the only action that can't be undone (it is undone by pressing it again).
export const NO_UNDO = ["start", "pause"];

/* The ranking: highest score first. Equal scores share a place; then the playing order decides who is listed first. */
export const ranked = g => { const all = teamList(g); return all.map(p => ({ ...p, rank: 1 + all.filter(o => o.score > p.score).length })).sort((a, b) => b.score - a.score || g.order.indexOf(a.id) - g.order.indexOf(b.id)) };
export const level = g => { const all = teamList(g); return all.every(p => p.score === all[0].score) };   // nobody is ahead yet
export const mixed = g => new Set(teamList(g).map(p => p.lang)).size > 1;                               // both languages are playing
export const L = lang => lang === "fr" ? 0 : 1;                                                        // position of the language in [fr, en] pairs

/* ---------- 3. TEXT IN BOTH LANGUAGES ----------
   The mockup's text, plus a few lines for the lobby and the end (marked "new"). */
export const FLAG = { fr: "🇫🇷", en: "🇬🇧" };
export const T = {
 fr:{pickMac:n=>`<b>${n}</b>, à toi de choisir`,answerMac:n=>`<b>${n}</b>, à toi de répondre`,stealMac:(n,v)=>`<b>${n}</b>, à toi de voler ${v} points`,
  wins:(n,v)=>`+${v} points pour <b>${n}</b>`,nobody:"Personne n’a trouvé. Aucun point.",now:"Réponds maintenant !",paused:"Pause",
  hints:n=>`💡 ${n} indice${n>1?"s":""} restant${n>1?"s":""}`,rules:"Règles",pick:"Choisis une case !",answer:"À toi de répondre !",steal:v=>`À toi de voler ${v} pts !`,
  wait:n=>`Réponse attendue :<br><b>${n}</b>`,won:v=>`+${v} pts !`,place:r=>`Tu es en ${r===1?"1re":r+"e"} place`,
  tieAll:"Tout le monde est à égalité",tie:n=>`À égalité avec ${n}`,ahead:(d,n)=>`${d<=200?"Seulement ":""}${d} pts d’avance sur ${n}`,behind:(d,n)=>`${d<=200?"Seulement ":""}${d} pts de retard sur ${n}`,
  name:"Nom de ton équipe",lang:"Langue",join:"Rejoindre",ready:"C’est bon !",wait4:"La partie va bientôt commencer.",
  // new: lobby and end
  room:"Code de la partie",noRoom:"Ce code n’existe pas.",full:"La partie est complète (8 équipes).",taken:"Ce nom est déjà pris.",cat:"Choisis ton personnage",catTaken:"Ce personnage vient d’être pris. Choisis-en un autre.",
  started:"La partie a déjà commencé.",whichTeam:"Quelle est ton équipe ?",already:"Déjà inscrit ? Choisis ton équipe",newTeam:"Nouvelle équipe",
  position:n=>`Tu joues en ${n===1?"1re":n+"e"} position`,offline:"Pas de connexion…",lastRound:"Dernier tour",over:"Partie terminée !",
  quips:{all:["Tout est encore possible.","Qui va craquer en premier ?"],first:["Bien joué !","Ne prends pas la grosse tête.","Fais comme si c’était facile."],mid:["Rien n’est perdu.","Le podium, c’est déjà ça."],last:["Même la dinde fait mieux.","Quelqu’un doit bien finir dernier.","Demande de l’aide au père Noël."]}},
 en:{pickMac:n=>`<b>${n}</b>, pick a square`,answerMac:n=>`<b>${n}</b>, your turn to answer`,stealMac:(n,v)=>`<b>${n}</b>, your chance to steal ${v} points`,
  wins:(n,v)=>`+${v} points for <b>${n}</b>`,nobody:"Nobody got it. No points.",now:"Answer now!",paused:"Paused",
  hints:n=>`💡 ${n} hint${n===1?"":"s"} left`,rules:"Rules",pick:"Pick a square!",answer:"Your turn to answer!",steal:v=>`Steal ${v} pts!`,
  wait:n=>`Now answering:<br><b>${n}</b>`,won:v=>`+${v} pts!`,place:r=>`You are ${["","1st","2nd","3rd"][r]||r+"th"}`,
  tieAll:"Everyone is level",tie:n=>`Level with ${n}`,ahead:(d,n)=>`${d<=200?"Only ":""}${d} pts ahead of ${n}`,behind:(d,n)=>`${d<=200?"Only ":""}${d} pts behind ${n}`,
  name:"Your team name",lang:"Language",join:"Join",ready:"You’re in!",wait4:"The game starts soon.",
  // new: lobby and end
  room:"Game code",noRoom:"That code doesn’t exist.",full:"The game is full (8 teams).",taken:"That name is already taken.",cat:"Choose your character",catTaken:"That character was just taken. Pick another one.",
  started:"The game has already started.",whichTeam:"Which team are you?",already:"Already joined? Pick your team",newTeam:"New team",
  position:n=>`You play ${["","1st","2nd","3rd"][n]||n+"th"}`,offline:"No connection…",lastRound:"Last round",over:"Game over!",
  quips:{all:["Anything can happen.","Who will crack first?"],first:["Good job!","Don’t let it go to your head.","Act like it was easy."],mid:["Still all to play for.","Well, it’s not last place."],last:["Even the turkey is doing better.","Somebody has to be last.","Ask Santa for help."]}}
};
export const RULES={
fr:`<h2>Règles du jeu</h2><ul>
<li>L’ordre des équipes est tiré au sort au début, puis il ne change plus.</li>
<li>À ton tour, choisis une catégorie et une valeur. Réponds à voix haute.</li>
<li>Temps : 60 s pour 100 et 200, 90 s pour 300 et 400, 120 s pour 500. À zéro, il faut répondre tout de suite.</li>
<li>Mauvaise réponse : une équipe tirée au sort, parmi celles qui n’ont pas encore essayé, a 30 s pour voler.</li>
<li>À chaque vol, les cases 200, 300 et 400 perdent 100 points, jamais moins de 100. Les cases 100 et 500 ne baissent pas.</li>
<li>Si personne ne trouve, la case est annulée.</li>
<li>Une mauvaise réponse ne fait jamais perdre de points.</li>
<li>Indices : 2 par partie, pour l’équipe qui a choisi la case, sur 200, 300 et 400. Un indice coûte 100 points, ou rien si tu es à 0.</li>
<li>L’animateur a toujours le dernier mot.</li></ul>
<h3>Difficulté</h3><ul><li><b>100</b> : presque tout le monde sait.</li><li><b>200</b> : il faut s’y intéresser un peu.</li><li><b>300</b> : pour un amateur régulier.</li><li><b>400</b> : pour un vrai passionné.</li><li><b>500</b> : même un expert doit réfléchir. Ne viens pas te plaindre !</li></ul>`,
en:`<h2>Rules of the game</h2><ul>
<li>The playing order is drawn at random at the start, then it never changes.</li>
<li>On your turn, pick a category and a value. Answer out loud.</li>
<li>Time: 60 s for 100 and 200, 90 s for 300 and 400, 120 s for 500. At zero, you must answer right away.</li>
<li>Wrong answer: a random team that has not tried yet gets 30 s to steal.</li>
<li>Each steal takes 100 points off 200, 300 and 400 squares, never below 100. Squares worth 100 and 500 never drop.</li>
<li>If nobody gets it, the square is cancelled.</li>
<li>A wrong answer never costs you points.</li>
<li>Hints: 2 per game, for the team that picked the square, on 200, 300 and 400. A hint costs 100 points, or nothing if you are at 0.</li>
<li>The host always has the final say.</li></ul>
<h3>Difficulty</h3><ul><li><b>100</b>: almost everyone knows it.</li><li><b>200</b>: you need a little interest in the topic.</li><li><b>300</b>: for a regular fan.</li><li><b>400</b>: for a real enthusiast.</li><li><b>500</b>: even an expert has to think. Don’t come complaining!</li></ul>`};
export const BACK={fr:"Retour au jeu",en:"Back to the game"};

// Makes text safe to put on the page (a team called "<b>" stays plain text).
export const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
