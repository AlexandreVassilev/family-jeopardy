/* ===================== game.js: the rules and the text =====================
   Shared by board.html (Mac), host.html (host's phone) and index.html (players).
   Copied from sections 2 and 3 of mockup.html. Nothing in here draws on screen. */

/* ---------- 2. GAME RULES ---------- */
export const POINTS = [100, 200, 300, 400, 500], SECONDS = [60, 60, 90, 90, 120], STEAL_SECONDS = 30, HINTS = 2;
export const MIN_TEAMS = 2, MAX_TEAMS = 8;

// Mixes a list in random order (the playing order is drawn with this).
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };

/* Room codes: 4 capital letters. We leave out I and O because they look like 1 and 0. */
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
export const randomCode = () => Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join("");
export const isCode = s => /^[A-Z]{4}$/.test(s || "");

// A team name: no spaces at the ends, no double spaces, at most 18 characters.
export const cleanName = s => String(s || "").trim().replace(/\s+/g, " ").slice(0, 18);

// The teams in the order they joined. Firebase keys made by push() sort by time.
export const teamList = room => Object.entries(room?.teams || {}).sort(([a], [b]) => a < b ? -1 : 1).map(([id, t]) => ({ id, ...t }));

/* Adds a team to the room. Returns "" if it worked, or the reason it didn't:
   "started" (too late), "full" (already 8 teams) or "taken" (same name). */
export function addTeam(room, id, name, lang) {
  if (room.phase !== "lobby") return "started";
  const teams = teamList(room);
  if (teams.length >= MAX_TEAMS) return "full";
  if (teams.some(t => t.name.toLowerCase() === name.toLowerCase())) return "taken";
  room.teams = room.teams || {};
  room.teams[id] = { name, lang, score: 0, hints: HINTS };
  return "";
}

/* The host presses Start: the playing order is drawn at random, then never changes. */
export function startGame(room) {
  if (room.phase !== "lobby") return "started";
  const ids = teamList(room).map(t => t.id);
  if (ids.length < MIN_TEAMS || ids.length > MAX_TEAMS) return "count";
  room.order = shuffle(ids);
  room.turn = 0;
  room.phase = "play";
  return "";
}

/* ---------- 3. TEXT IN BOTH LANGUAGES ----------
   The mockup's text, plus a few lines for the lobby (marked "lobby"). */
export const FLAG = { fr: "🇫🇷", en: "🇬🇧" };
export const T = {
 fr:{pickMac:n=>`<b>${n}</b>, à toi de choisir`,answerMac:n=>`<b>${n}</b>, à toi de répondre`,stealMac:(n,v)=>`<b>${n}</b>, à toi de voler ${v} points`,
  wins:(n,v)=>`+${v} points pour <b>${n}</b>`,nobody:"Personne n’a trouvé. Aucun point.",now:"Réponds maintenant !",paused:"Pause",
  hints:n=>`💡 ${n} indice${n>1?"s":""} restant${n>1?"s":""}`,rules:"Règles",pick:"Choisis une case !",answer:"À toi de répondre !",steal:v=>`À toi de voler ${v} pts !`,
  wait:n=>`Réponse attendue :<br><b>${n}</b>`,won:v=>`+${v} pts !`,place:r=>`Tu es en ${r===1?"1re":r+"e"} place`,
  tieAll:"Tout le monde est à égalité",tie:n=>`À égalité avec ${n}`,ahead:(d,n)=>`${d<=200?"Seulement ":""}${d} pts d’avance sur ${n}`,behind:(d,n)=>`${d<=200?"Seulement ":""}${d} pts de retard sur ${n}`,
  name:"Nom de ton équipe",lang:"Langue",join:"Rejoindre",ready:"C’est bon !",wait4:"La partie va bientôt commencer.",
  // lobby
  room:"Code de la partie",noRoom:"Ce code n’existe pas.",full:"La partie est complète (8 équipes).",taken:"Ce nom est déjà pris.",
  started:"La partie a déjà commencé.",whichTeam:"Quelle est ton équipe ?",already:"Déjà inscrit ? Choisis ton équipe",newTeam:"Nouvelle équipe",
  position:n=>`Tu joues en ${n===1?"1re":n+"e"} position`,offline:"Pas de connexion…",
  quips:{all:["Tout est encore possible.","Qui va craquer en premier ?"],first:["Bien joué !","Ne prends pas la grosse tête.","Fais comme si c’était facile."],mid:["Rien n’est perdu.","Le podium, c’est déjà ça."],last:["Même la dinde fait mieux.","Quelqu’un doit bien finir dernier.","Demande de l’aide au père Noël."]}},
 en:{pickMac:n=>`<b>${n}</b>, pick a square`,answerMac:n=>`<b>${n}</b>, your turn to answer`,stealMac:(n,v)=>`<b>${n}</b>, your chance to steal ${v} points`,
  wins:(n,v)=>`+${v} points for <b>${n}</b>`,nobody:"Nobody got it. No points.",now:"Answer now!",paused:"Paused",
  hints:n=>`💡 ${n} hint${n===1?"":"s"} left`,rules:"Rules",pick:"Pick a square!",answer:"Your turn to answer!",steal:v=>`Steal ${v} pts!`,
  wait:n=>`Now answering:<br><b>${n}</b>`,won:v=>`+${v} pts!`,place:r=>`You are ${["","1st","2nd","3rd"][r]||r+"th"}`,
  tieAll:"Everyone is level",tie:n=>`Level with ${n}`,ahead:(d,n)=>`${d<=200?"Only ":""}${d} pts ahead of ${n}`,behind:(d,n)=>`${d<=200?"Only ":""}${d} pts behind ${n}`,
  name:"Your team name",lang:"Language",join:"Join",ready:"You’re in!",wait4:"The game starts soon.",
  // lobby
  room:"Game code",noRoom:"That code doesn’t exist.",full:"The game is full (8 teams).",taken:"That name is already taken.",
  started:"The game has already started.",whichTeam:"Which team are you?",already:"Already joined? Pick your team",newTeam:"New team",
  position:n=>`You play ${["","1st","2nd","3rd"][n]||n+"th"}`,offline:"No connection…",
  quips:{all:["Anything can happen.","Who will crack first?"],first:["Good job!","Don’t let it go to your head.","Act like it was easy."],mid:["Still all to play for.","Well, it’s not last place."],last:["Even the turkey is doing better.","Somebody has to be last.","Ask Santa for help."]}}
};

// Makes text safe to put on the page (a team called "<b>" stays plain text).
export const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
