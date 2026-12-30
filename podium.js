/* ===================== podium.js: the show at the end of the game =====================
   Used only by board.html (the Mac). In order:
     1. "Who won?" in the dark, in front of an empty podium.
     2. The spotlight finds the third place (left), then the second (right). Each cat jumps out and claps.
     3. It gets darker, two spotlights search... and the winner jumps out: crown, confetti, fireworks.
     4. The camera moves back and the results appear on the right: points, statistics, fun titles.
   Teams with the same score share a place, so they appear together.
   The numbers come from the `st` counters that game.js keeps for each team.
   To see the show without playing: open board.html?podium=3 (any number of teams from 2 to 8). */
import { ranked, mixed, teamList, esc } from "./game.js";
import { partyCat, catFace, medal, confetti } from "./draw.js";

const X = [50, 67.5, 32.5];               // where 1st, 2nd and 3rd stand, in % of the screen width (3rd is on the left)
const HEIGHT = [18, 14, 11], FLOOR = 4;   // height of the steps and of the floor, in % of the screen width
const num = v => Number(v) || 0;

let timers = [], stopFire = null;
const at = (ms, f) => timers.push(setTimeout(f, ms));
export function stopPodium() { timers.forEach(clearTimeout); timers = []; stopFire?.(); stopFire = null }

/* ---------- The results ---------- */
const ROWS = [
  ["Bonnes réponses", "Right answers", s => num(s.ok) + num(s.steals)],
  ["Vols", "Steals", s => num(s.steals)],
  ["Erreurs", "Mistakes", s => num(s.wrong)],
  ["Points ratés", "Points missed", s => num(s.missed)],
  ["La plus rapide", "Fastest", s => s.fast ? Math.max(1, Math.round(s.fast / 1000)) + " s" : "–"],
  ["Meilleure série", "Best streak", s => num(s.best)]
];
// Fun titles: [picture, French, English, the number that decides, how it is shown, is the smallest number the best?]
const AWARDS = [
  ["🦝", "Voleur de Noël", "Christmas thief", s => num(s.steals), v => "×" + v],
  ["⚡", "Plus rapide que Rodolphe", "Faster than Rudolph", s => num(s.fast), v => Math.max(1, Math.round(v / 1000)) + " s", true],
  ["🔥", "En feu", "On fire", s => num(s.best) > 1 ? num(s.best) : 0, v => "×" + v],
  ["🎁", "Le plus généreux", "Most generous", s => num(s.missed), v => "−" + v],
  ["💡", "Ami des indices", "Hint lover", s => num(s.hints), v => "×" + v]
];
/* At most three titles, for different teams if possible. A title shared by more than two teams isn't given. */
function awards(teams) {
  const all = AWARDS.map(([icon, fr, en, value, show, small]) => {
    const list = teams.map(t => [t, value(t.st || {})]).filter(([, v]) => v > 0); if (!list.length) return null;
    const best = Math[small ? "min" : "max"](...list.map(([, v]) => v)), who = list.filter(([, v]) => v === best).map(([t]) => t);
    return who.length > 2 ? null : { icon, fr, en, who, text: show(best) };
  }).filter(Boolean);
  const seen = new Set(), chosen = [];
  for (const fresh of [true, false]) for (const a of all) {
    if (chosen.length === 3 || chosen.includes(a) || (fresh && a.who.some(t => seen.has(t.id)))) continue;
    chosen.push(a); a.who.forEach(t => seen.add(t.id));
  }
  return chosen;
}

function resultsHTML(g, top, rest, two) {
  const first = top.filter(t => t.rank === 1), names = first.map(t => esc(t.name)).join(" & ");
  return `<div class="results"><div class="fit"><h2>${first.length > 1 ? `${two("Égalité !", "It’s a tie!")}<br>` : "Bravo "}${names}${first.length > 1 ? "" : "&nbsp;!"}</h2>
  <table><thead><tr><td></td>${top.map(t => `<th>${medal(t.rank)}${catFace(t.cat)}<span>${esc(t.name)}</span></th>`).join("")}</tr></thead>
  <tbody><tr class="big"><th>Points</th>${top.map(t => `<td>${t.score}</td>`).join("")}</tr>
  ${ROWS.map(([fr, en, f]) => `<tr><th>${two(fr, en)}</th>${top.map(t => `<td>${f(t.st || {})}</td>`).join("")}</tr>`).join("")}</tbody></table>
  <ul>${awards(teamList(g)).map(a => `<li><i>${a.icon} <em>${a.text}</em></i><span>${two(a.fr, a.en)}</span><b>${a.who.map(t => esc(t.name)).join(" & ")}</b></li>`).join("")}</ul>
  ${rest.length ? `<p>${rest.map(t => `${t.rank}. ${esc(t.name)} <b>${t.score}</b>`).join(" · ")}</p>` : ""}</div></div>`;
}

export function podiumHTML(g) {
  const all = ranked(g), top = all.slice(0, 3), rest = all.slice(3), both = mixed(g), fr = all[0]?.lang === "fr";
  const two = (f, e) => both ? `${f} <small lang="en">${e}</small>` : fr ? f : e;
  return `<div class="view show" id="show"><h1>Jeopardy</h1><div class="stage">
  ${top.map((t, i) => `<div class="step" data-i="${i}" data-rank="${t.rank}" style="left:${X[i]}cqw;--h:${HEIGHT[t.rank - 1]}cqw">
    <div class="pcat"><div class="leap">${partyCat(t.cat)}</div></div>
    <div class="block"><b class="place">${t.rank}</b><div class="who2"><span>${esc(t.name)}</span><b>${t.score}</b></div></div></div>`).join("")}
  <div class="dark"></div><div class="beam"></div><div class="beam"></div></div>
  <p class="ask"><span>Qui a gagné ?</span><span lang="en">Who won?</span></p>
  ${resultsHTML(g, top, rest, two)}
  <button class="replay" data-replay>↻ ${both ? "Revoir · Replay" : fr ? "Revoir" : "Replay"}</button></div>`;
}

/* ---------- Lights and camera ----------
   Everything is measured in % of the screen width ("cqw"), like the rest of the Mac page. */
function studio(el) {
  const stage = el.querySelector(".stage"), dark = el.querySelector(".dark"), beams = [...el.querySelectorAll(".beam")];
  const H = () => el.clientHeight / el.clientWidth * 100;      // the height of the screen, in the same unit
  const set = (e, o) => Object.assign(e.style, o);
  const mid = steps => ({ x: steps.reduce((s, e) => s + X[e.dataset.i], 0) / steps.length, y: H() - FLOOR - HEIGHT[steps[0].dataset.rank - 1] - 3 });
  return {
    mid,
    // Points the light at x,y. `size` 1 is one cat.
    aim({ x, y }, size = 1, ms = 800) {
      set(dark, { transitionDuration: `${ms}ms,.6s`, transform: `translate(${x}cqw,${y}cqw) scale(${size})` });
      beams.forEach((b, i) => {
        const from = i ? 78 : 22, dx = x - from, dy = y + 6;
        set(b, { left: from + "cqw", height: Math.hypot(dx, dy) * 1.1 + "cqw", transitionDuration: `${ms}ms,.35s`, transform: `translateX(-50%) rotate(${-Math.atan2(dx, dy) * 57.3}deg) scaleX(${size})` });
      });
    },
    lights(on, left = on, right = on) { el.classList.toggle("lit", on); beams[0].style.opacity = left ? 1 : 0; beams[1].style.opacity = right ? 1 : 0 },
    // Moves the camera: `z` is the zoom.
    camera({ x, y }, z, ms = 1100) { set(stage, { transitionDuration: ms + "ms", transform: `translate(${50 - x * z}cqw,${H() * .5 - y * z}cqw) scale(${z})` }) },
    wide(ms = 1100) { set(stage, { transitionDuration: ms + "ms", transform: "none" }) },
    // The podium moves to the left to make room for the results.
    aside(ms = 1300) { set(stage, { transitionDuration: ms + "ms", transform: `translate(${24.5 - 50 * .8}cqw,${H() * .2}cqw) scale(.8)` }) }
  };
}

const winners = el => el.querySelectorAll('.step[data-rank="1"]');

/* The end of the show, at once: used after the show, after a reload, or if the Mac asks for less motion. */
export function showResults(el, ms = 0) {
  const s = studio(el);
  el.querySelectorAll(".step").forEach(e => e.classList.add("out", e.dataset.rank === "1" ? "cheer" : "claps"));
  s.lights(false); el.classList.remove("dim", "asking"); s.aside(ms);
  // With long names, many teams or a low window, the results shrink a little so that everything fits.
  const box = el.querySelector(".results"), fit = el.querySelector(".fit");
  fit.style.transform = `scale(${Math.min(1, box.clientHeight / fit.offsetHeight)})`;
  if (ms) at(ms * .55, () => el.classList.add("done")); else el.classList.add("done");
}

export function playPodium(el, box, over = () => {}) {
  stopPodium();
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) { showResults(el); return over() }
  const s = studio(el), steps = [...el.querySelectorAll(".step")], first = [...winners(el)];
  el.classList.add("dim", "asking");
  s.wide(0); s.aim({ x: 50, y: 0 }, 1, 0); s.lights(false);
  let t = 2300;
  at(t - 300, () => el.classList.remove("asking"));

  // Third, then second. (One light only: the one on the far side, so the beam crosses the stage.)
  for (const rank of [3, 2]) {
    const now = steps.filter(e => +e.dataset.rank === rank); if (!now.length) continue;
    const p = s.mid(now), size = now.length > 1 ? 1.7 : 1.05, left = p.x > 50;
    at(t, () => { s.aim(p, size, 0); s.camera(p, now.length > 1 ? 1.15 : 1.35) });
    at(t + 450, () => s.lights(true, left, !left));
    at(t + 1250, () => now.forEach(e => e.classList.add("out", "claps")));
    at(t + 4600, () => s.lights(false));
    t += 5200;
  }

  // Darker. Two lights search along the podium, then nothing... then the winner.
  const p = s.mid(first), y = p.y + 3;
  at(t, () => { el.classList.add("night"); s.wide(1200); s.aim({ x: 33, y }, .7, 0) });
  at(t + 500, () => s.lights(true));
  at(t + 700, () => s.aim({ x: 67, y }, .7, 900));
  at(t + 1600, () => s.aim({ x: 36, y }, .7, 800));
  at(t + 2400, () => s.aim({ x: 60, y }, .7, 600));
  at(t + 3000, () => s.lights(false));
  at(t + 3100, () => { s.aim(p, first.length > 1 ? 1.9 : 1.3, 0); s.camera(p, first.length > 1 ? 1.1 : 1.3, 1500) });
  at(t + 4300, () => s.lights(true));
  at(t + 5000, () => first.forEach(e => e.classList.add("out", "cheer")));
  at(t + 5700, () => { stopFire = fireworks(box, 6200); confetti(box, 130, innerWidth * .45) });
  for (const d of [6700, 7900, 9300]) at(t + d, () => confetti(box, 100, innerWidth * .45));
  at(t + 7000, () => { el.classList.remove("dim", "night"); s.lights(true) });
  at(t + 10200, () => { showResults(el, 1300); over() });
}

/* ---------- Fireworks ----------
   Drawn on a canvas on top of everything. Rockets go up for `ms`, then the last sparks fall and it cleans up. */
function fireworks(box, ms) {
  const c = document.createElement("canvas"), k = Math.min(2, devicePixelRatio || 1), W = c.width = box.clientWidth * k, H = c.height = box.clientHeight * k;
  c.className = "fire"; box.append(c);
  const x = c.getContext("2d"), colours = ["#ff5a6e", "#ffc94d", "#7ee08a", "#7cc7ff", "#ffffff", "#ff9ad5"], u = W / 1000;
  let sparks = [], rockets = [], start = performance.now(), last = start, next = 0, id = 0, over = false;
  const stop = () => { if (over) return; over = true; cancelAnimationFrame(id); c.remove() };
  const burst = r => { const n = 70, v = (150 + Math.random() * 120) * u, two = Math.random() < .4;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + Math.random() * .1, s = v * (two && i % 2 ? .5 : .85 + Math.random() * .2); sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, fade: .55 + Math.random() * .35, col: two && i % 2 ? "#fff3c4" : r.col }) } };
  const frame = t => {
    const dt = Math.min(.04, (t - last) / 1000); last = t;
    if (t - start < ms && t - start > next) { rockets.push({ x: W * (.1 + Math.random() * .8), y: H, vy: -H * 1.15, top: H * (.1 + Math.random() * .3), col: colours[Math.floor(Math.random() * colours.length)] }); next = t - start + 180 + Math.random() * 380 }
    x.clearRect(0, 0, W, H); x.globalCompositeOperation = "lighter"; x.lineCap = "round";
    rockets = rockets.filter(r => { r.y += r.vy * dt; x.globalAlpha = .9; x.strokeStyle = r.col; x.lineWidth = 2.4 * u; x.beginPath(); x.moveTo(r.x, r.y); x.lineTo(r.x, r.y + 26 * u); x.stroke(); if (r.y > r.top) return true; burst(r); return false });
    const drag = Math.pow(.32, dt);
    sparks = sparks.filter(p => { p.vx *= drag; p.vy = p.vy * drag + 95 * u * dt; const ox = p.x, oy = p.y; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= p.fade * dt; if (p.life <= 0) return false;
      x.globalAlpha = Math.min(1, p.life * 1.4); x.strokeStyle = p.col; x.lineWidth = 2.6 * u * (.4 + p.life * .6); x.beginPath(); x.moveTo(ox - p.vx * .035, oy - p.vy * .035); x.lineTo(p.x, p.y); x.stroke(); return true });
    if (t - start > ms && !rockets.length && !sparks.length) return stop();
    id = requestAnimationFrame(frame);
  };
  id = requestAnimationFrame(frame);
  return stop;
}

/* An invented game, only for board.html?podium=3. Nothing is saved. */
export function demoGame(n) {
  n = Math.min(8, Math.max(2, n || 3));
  const names = ["Les Huîtres", "Team Reindeer", "Ctrl Alt Suppr", "Les Loups", "Snow Patrol", "Mumu", "Team Raclette", "Les Lutins"], cats = [10, 6, 9, 8, 7, 0, 5, 4];
  const score = [3400, 2900, 2100, 1600, 1200, 900, 500, 300], teams = {};
  for (let i = 0; i < n; i++) teams["d" + i] = { name: names[i], lang: i % 2 ? "en" : "fr", cat: cats[i], score: score[i], hints: i % 3, st: { ok: 11 - i, steals: [1, 4, 2, 0, 1, 0, 2, 0][i], wrong: 5 + i, missed: 1100 + i * 350, fast: [9000, 6000, 3000, 14000, 8000, 21000, 12000, 30000][i], best: [5, 3, 2, 2, 1, 1, 1, 1][i], hints: 2 - i % 3 } };
  return { phase: "end", board: 1, v: 1, teams, order: Object.keys(teams), used: {}, turn: 60, ending: false, cur: null };
}
