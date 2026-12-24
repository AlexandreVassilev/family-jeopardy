/* ===================== draw.js: the drawings and shared screen pieces =====================
   Section 4 of mockup.html (medals, snowman, Santa, polar bear, dogs, cat, trees, lights),
   copied as it is, then a few pieces several pages use: the timer, confetti,
   the rules page and the parade of animals on the Mac.                          */
import { msLeft, isUp, RULES, BACK } from "./game.js";

/* ---------- 4. DRAWINGS (from the mockup) ---------- */
export const LIGHTS=["#ffc94d","#ff6b7f","#6fd3ff","#8be38b"];
export function medal(rank){
  const c={1:["#ffc94d","#ffe39a","#b57e10"],2:["#cfd6da","#f3f6f7","#7d888e"],3:["#d08a4e","#f0b98a","#864d1d"]}[rank];
  if(!c)return `<svg class="medal" viewBox="0 0 48 64" aria-hidden="true"><circle cx="24" cy="38" r="17" fill="#5e8881"/><text x="24" y="46" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="600" font-size="24" fill="#0b2b28">${rank||"–"}</text></svg>`;
  return `<svg class="medal" viewBox="0 0 48 64" aria-hidden="true"><path d="M6 0h13l9 24-10 5z" fill="#e0405a"/><path d="M42 0H29l-9 24 10 5z" fill="#b32841"/><path d="M10 0h4l10 26-3 2zM38 0h-4L24 26l3 2z" fill="#f5f2e9" opacity=".75"/>
  <circle cx="24" cy="42" r="20" fill="${c[2]}"/><circle cx="24" cy="41" r="19" fill="${c[0]}"/><circle cx="24" cy="41" r="14.5" fill="none" stroke="${c[2]}" stroke-width="1.6" stroke-dasharray="1.6 2.2"/><path d="M10 33a16 16 0 0 1 12-8" fill="none" stroke="${c[1]}" stroke-width="3" stroke-linecap="round"/>
  <text x="24" y="50" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="600" font-size="26" fill="#2a1c05">${rank}</text></svg>`;
}
export const BALL=`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19.5" fill="#fff"/><g fill="none" stroke="#a9c9d6" stroke-width="2" stroke-linecap="round"><path d="M8 14q5-6 11-6"/><path d="M27 12q5 3 6 9"/><path d="M12 28q6 5 13 3"/><path d="M18 19q4-2 7 1"/></g></svg>`;
export const MAN=`<svg viewBox="0 0 52 66" overflow="visible"><path class="push" d="M18 36L3 41M4 41l-4-3M4 41l-3 4" stroke="#8a5a33" stroke-width="2.6" stroke-linecap="round" fill="none"/><path class="party" d="M18 32L5 17M7 20l-6 0M7 20l0-7M39 32L50 15M48 18l0-7M48 18l6-1" stroke="#8a5a33" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="31" cy="50" r="15.5" fill="#fff"/><circle cx="28" cy="31" r="11.5" fill="#fff"/><circle cx="25" cy="16.500" r="8.500" fill="#fff"/>
<path d="M17 23q8 5 16 1l1 4q-9 4-17 0z" fill="#e0405a"/><path d="M32 25l9 7-3 4-9-8z" fill="#b32841"/><path d="M17 17L6 19.500 17 20z" fill="#ff9a3d"/><circle cx="21" cy="14" r="1.400" fill="#1b1f1f"/><circle cx="27" cy="14" r="1.400" fill="#1b1f1f"/><circle cx="25" cy="33" r="1.400" fill="#1b1f1f"/><circle cx="25" cy="38" r="1.400" fill="#1b1f1f"/>
<path d="M16 9.500l19-1.500v3L16 12.500z" fill="#14201f"/><path d="M19 10L18.500 0l13-1 .8 10z" fill="#14201f"/><path d="M19 7.500l13-1v2.500l-13 1z" fill="#e0405a"/></svg>`;
const deer=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M6 14q10-4 22 0l3 5-3 1-2 12h-2l-1-10H13L9 32H7l1-12z" fill="#c98d55"/><path d="M8 17L3 6l-5 2-3 3 5 3 3 6z" fill="#c98d55"/><path d="M2 6L0-3M1 0l-4-2M3 6l4-8M5 1l4 0" stroke="#f0d3a8" stroke-width="1.500" fill="none" stroke-linecap="round"/><circle cx="-5" cy="10.500" r="1.800" fill="#e0405a"/><circle cx="1" cy="9" r=".9" fill="#1b1f1f"/><path d="M12 14h3v8h-3z" fill="#e0405a"/></g>`;
export const SANTA=`<svg viewBox="0 -8 190 62"><path d="M36 22L122 28M86 20L122 26" stroke="#ffc94d" stroke-width="1.200" fill="none"/>${deer(8,2)}${deer(58,0)}
<path d="M150 6q14-9 24 3 8 10 2 22h-28z" fill="#8a5a33"/><path d="M160 4q4-4 8 0" stroke="#5f3a1b" stroke-width="2" fill="none"/>
<path d="M130 14q10-7 18 2l4 18h-24z" fill="#e0405a"/><path d="M130 20l-10 6 2 3 10-3z" fill="#e0405a"/><circle cx="120" cy="27.500" r="2.300" fill="#fff"/><circle cx="135" cy="8" r="6.500" fill="#f3c7a6"/><path d="M128 9q0 9 7 10 7-1 8-9-4 3-8 1-4 1-7-2z" fill="#fff"/><path d="M128 6q3-10 13-7l9 7-8 1z" fill="#e0405a"/><path d="M127 5l15-1v3.500l-15 1z" fill="#fff"/><circle cx="151" cy="7" r="2.400" fill="#fff"/><circle cx="132" cy="9" r=".9" fill="#1b1f1f"/>
<path d="M118 28q-6-8-1-10 3 9 12 9h36q14 0 16-16 6 2 4 9-4 22-18 24h-32q-14-2-17-16z" fill="#b32841"/><path d="M121 30h58" stroke="#ffc94d" stroke-width="1.600"/><path d="M112 46q-4 6 4 6h58q8 0 10-6M132 44v8M160 44v8" stroke="#ffc94d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
const tree=(x,b,s)=>`<g transform="translate(${x} ${b}) scale(${s})"><path d="M-1.500 0h3v-4h-3z" fill="#5f3a1b"/><path d="M0-27L11-3H-11z" fill="#1c6b4c"/><path d="M0-32L8.500-13H-8.500z" fill="#24805b"/><path d="M0-36L6-23H-6z" fill="#2f9a6e"/>
<path d="M0-36L6-23l-3 1.500-3-1.500-3 1.500L-6-23z" fill="#fff" opacity=".0"/><path d="M0-36l2.600 5.600L0-29l-2.600-1.400z" fill="#fff"/><path d="M-6-23l3-.6 3 1.500 3-1.500 3 .6 .6 1.300-3 .4-3.600 1-3.600-1-3-.4zM-8.500-13l4-.6 4.500 1.600 4.500-1.600 4 .6.6 1.400-4 .4L0-10l-5.100-1.200-4-.4z" fill="#fff" opacity=".9"/>
<path d="M0-41l1.200 2.700 3 .3-2.200 2 .6 2.900L0-34.600l-2.600 1.500.6-2.900-2.200-2 3-.3z" fill="#ffc94d"/>${[[-3,-18,0],[3,-17,1],[-6,-7,2],[0,-8,0],[6,-6,3],[0,-26,1]].map(([a,c,l],i)=>`<circle class="twinkle" style="animation-delay:-${i*.5}s" cx="${a}" cy="${c}" r=".95" fill="${LIGHTS[l]}"/>`).join("")}</g>`;
const legs=(list,c)=>list.map(([x,y,w,h,k])=>`<path class="leg ${k}" d="M${x} ${y}h${w}l-${w*.12} ${h-3}q${w*.35} .5 ${w*.35} 3h-${w*1.05}z" fill="${c}"/>`).join("");
export const BEAR=`<svg viewBox="0 0 102 58">${legs([[27,31,11,25,"b"],[62,30,10,26,""]],"#b9cdd4")}
<path d="M9 30Q8 13 30 10 52 5 68 14 75 11 82 14 91 17 97 24 99 28 94 29 87 31 81 30 76 38 67 40 44 44 24 41 10 39 9 30z" fill="#f7fafa"/><path d="M12 34Q30 41 50 39T80 30Q76 38 67 40 44 44 24 41 14 40 12 34z" fill="#d3e1e5"/>
<circle cx="78" cy="12.500" r="3.600" fill="#f7fafa"/><circle cx="78" cy="12.800" r="1.700" fill="#b9cdd4"/><circle cx="86" cy="20" r="1.300" fill="#1b1f1f"/><ellipse cx="96" cy="24.500" rx="2.300" ry="1.900" fill="#1b1f1f"/><path d="M95 28q-4 1-7-.5" stroke="#6d8087" stroke-width="1" fill="none"/><circle cx="9.500" cy="27" r="3" fill="#f7fafa"/>
<path d="M69 13q7 8 5 21l-6 4q4-13-3-23z" fill="#e0405a"/>${legs([[14,32,12,24,""],[52,33,11,23,"b"]],"#f7fafa")}</svg>`;
export const POMSKY=`<svg viewBox="0 0 74 54">${legs([[20,33,6,19,"b"],[45,33,6,19,""]],"#d9cdbd")}
<path d="M17 28Q2 28 3 14 5 3 15 5q8 2 5 10-2 4-6 2 1 5 8 7z" fill="#9a6238"/><path d="M3 14Q5 3 15 5q5 1 6 5-5-4-10-1-5 3-8 5z" fill="#fff"/>
<path d="M12 28Q12 18 26 18 40 15 50 20 56 28 51 36 40 42 24 40 12 38 12 28z" fill="#9a6238"/><path d="M13 32l4 1 2 3 5-1 4 3 5-2 5 2 5-5 3-9 7-1q2 8-2 13-11 6-27 4-10-2-11-8z" fill="#fff"/>
<path d="M46 11L46 0l8 6z" fill="#7d4c29"/><path d="M57 6l5-8 2 10z" fill="#9a6238"/><path d="M59.500 5l2-4 1 5z" fill="#f0b9a8"/><circle cx="56" cy="15" r="10.500" fill="#9a6238"/>
<path d="M56 9q3-3 6 0 6 3 5 9l3 1q3 3-2 5-8 4-14 1-4-3-3-7 3 1 5-2z" fill="#fff"/><circle cx="61" cy="13.500" r="1.500" fill="#1b1f1f"/><circle cx="61.500" cy="13" r=".5" fill="#fff"/><ellipse cx="70.500" cy="19" rx="2" ry="1.600" fill="#1b1f1f"/><path d="M64 23.500q3 6 5-.5z" fill="#e0405a"/>
${legs([[14,34,6.500,18,""],[39,34,6.500,18,"b"]],"#fff")}</svg>`;
export const WESTIE=`<svg viewBox="0 0 62 46">${legs([[16,30,6,13,"b"],[36,30,6,13,""]],"#cfd8d6")}
<path d="M11 21L7 6q3-2 5 1l6 11z" fill="#fff"/><path d="M8 22Q9 15 20 15L38 14Q46 17 45 26l-1 9-3-2-2 4-4-3-3 4-4-3-4 3-3-3-4 3-3-4-3 2Q7 29 8 22z" fill="#fff"/><path d="M9 27q8 5 18 3t17-2l0 7-3-2-2 4-4-3-3 4-4-3-4 3-3-3-4 3-3-4-3 2z" fill="#dfe7e5"/>
<path d="M38 8L38-2l6 5zM49 4l5-6 1 9z" fill="#fff"/><path d="M39.500 5l0-4 2.500 3zM51 4l2-3 .5 5z" fill="#f0b9a8"/><path d="M36 14l-1-5 5-5 6-2 6 2 4 5 4 4 0 5-4 5-5 3-6-1-6-2-3-4z" fill="#fff"/><path d="M47 18l5-3 7 1 1 3-4 5-5 2z" fill="#eef3f2"/>
<circle cx="50" cy="11" r="1.500" fill="#1b1f1f"/><ellipse cx="59.500" cy="15.500" rx="2" ry="1.700" fill="#1b1f1f"/><path d="M36 20q5 6 12 5l-1 3.500q-8 1-13-5z" fill="#e0405a"/>
${legs([[10,31,6.500,12,""],[31,31,6.500,12,"b"]],"#fff")}</svg>`;
export const CAT=`<svg viewBox="0 0 44 78"><g class="cat-tail"><path d="M24 58q14 2 13 10-1 7-8 6" stroke="#a9784b" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M31 58.500l-1.500 4M36.500 63l-4 2M37 69l-4-1" stroke="#5f3f22" stroke-width="1.600"/></g>
<path d="M13 2Q9 14 13 30M31 2q4 12 0 28" stroke="#fff" stroke-width="6.500" fill="none" stroke-linecap="round"/>
<path d="M12 28Q10 46 13 58q9 7 18 0 3-12 1-30z" fill="#fff"/><path d="M12 32q-1 12 0 20 5-2 5-10t-5-10zM32.500 38q1 9-.5 17-5-3-4-9t4.500-8z" fill="#a9784b"/><path d="M12 37l4 1M11.800 42l5 .5M12 47l4 0M32.500 44l-4 .5M32.400 49l-4 .2" stroke="#5f3f22" stroke-width="1.400"/>
<path d="M15 56l-3 13M28 56l3 13" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
<path d="M11 18L10 6l8 5zM33 18l1-12-8 5z" fill="#a9784b"/><path d="M12.500 13l-.5-4 3.500 2.500zM31.500 13l.5-4-3.500 2.500z" fill="#f0b9a8"/><ellipse cx="22" cy="20" rx="12" ry="10.500" fill="#fff"/><path d="M10.200 18Q11 9.500 22 9.500T33.800 18q-6 1-9-2l-2.800-5-2.800 5q-3 3-9 2z" fill="#a9784b"/><path d="M22 9.500v4M18.500 10l.8 3.500M25.500 10l-.8 3.500M11 15l3.500.8M33 15l-3.500.8" stroke="#5f3f22" stroke-width="1.300"/>
<circle cx="17" cy="20" r="2.500" fill="#b7d86b"/><circle cx="27" cy="20" r="2.500" fill="#b7d86b"/><ellipse cx="17" cy="20" rx="1.100" ry="2" fill="#1b1f1f"/><ellipse cx="27" cy="20" rx="1.100" ry="2" fill="#1b1f1f"/><path d="M20.800 23.500h2.400L22 25z" fill="#e58a8a"/><path d="M22 25q-1.500 2-3 1M22 25q1.500 2 3 1" stroke="#6b5a4c" stroke-width=".8" fill="none"/><path d="M14 24l-6-1M14 25.500l-6 1.500M30 24l6-1M30 25.500l6 1.500" stroke="#c9d3d1" stroke-width=".6"/>
<ellipse cx="13" cy="2.500" rx="4" ry="3" fill="#fff"/><ellipse cx="31" cy="2.500" rx="4" ry="3" fill="#fff"/></svg>`;
export function sceneHTML(){
  let top="",w=100/6;for(let i=0;i<6;i++){const x=i*w;top+=`<path d="M${x} 0Q${x+w/2} 4.400 ${x+w} 0" fill="none" stroke="#4f7d75" stroke-width=".18"/>`;for(let j=1;j<6;j++){const u=j/6,y=2*u*(1-u)*4.4;top+=`<ellipse class="twinkle" style="animation-delay:-${((i*5+j)*.7)%2.4}s" cx="${x+u*w}" cy="${y+.55}" rx=".34" ry=".5" fill="${LIGHTS[(i*5+j)%4]}"/>`}}
  return `${Array.from({length:26},(_,i)=>`<i class="flake" style="left:${(i*37)%100}%;animation-duration:${9+(i*7)%9}s;animation-delay:-${(i*5)%17}s"></i>`).join("")}
  <svg class="wire-top" viewBox="0 0 100 4">${top}</svg><div class="act santa">${SANTA}</div><div class="cat-on-wire">${CAT}</div>
  <svg class="ground" viewBox="0 0 100 14"><path d="M0 14V8.500Q12 5 26 9T52 10.500 78 8.500 100 7.500V14z" fill="#12433f"/><path d="M0 14v-2.900Q12 10.300 26 11.700T62 12 100 11.100V14z" fill="#dfeeee"/>${tree(11,11.4,.21)}${tree(4.600,12.700,.255)}${tree(89.500,11.600,.2)}${tree(95.500,12.600,.255)}</svg><div class="act bear">${BEAR}</div><div class="act dogs"><div class="west">${WESTIE}</div><div class="pom">${POMSKY}</div></div>`;
}

/* ---------- Shared screen pieces (from section 5 of the mockup) ---------- */

/* While the snowman falls (about 1.2 s) we play the animation, then he is gone. */
export const fallState = (k, now) => !isUp(k, now) ? "" : now - k.endsAt < 1300 ? "fall late" : "gone late";
export const timer = (k, now) => `<div class="timer ${fallState(k, now)}" data-timer><div class="track"><div class="ledge"></div><div class="lying"></div><div class="runner"><div class="ball">${BALL}</div><div class="man">${MAN}</div></div></div><span class="secs"></span></div>`;

/* Runs on every frame: moves the snowman and updates the seconds. */
export function paintTimers(k, now) {
  if (!k || k.phase !== "answer") return;
  const ms = Math.max(0, msLeft(k, now)), s = Math.ceil(ms / 1000);
  document.querySelectorAll("[data-timer]").forEach(t => {
    t.firstElementChild.style.setProperty("--f", (ms / 1000 / k.total).toFixed(4));
    t.classList.toggle("late", s <= 10); t.classList.toggle("still", k.paused !== null);
    const e = t.lastElementChild; if (e.textContent !== String(s)) e.textContent = s;
  });
}

/* The rules page. `l` is "fr", "en", or "both" for the host. */
export const rulesPage = l => `<div class="rules" ${l === "both" ? "" : `lang="${l}"`}>${l === "both" ? RULES.en + `<hr style="margin:16px 0">` + RULES.fr : RULES[l]}<button data-rules>${BACK[l] || BACK.en}</button></div>`;

export function confetti(box, n, spread) {
  const d = document.createElement("div"); d.className = "boom";
  d.innerHTML = Array.from({ length: n }, (_, i) => { const a = Math.random() * 6.283, r = spread * (.3 + Math.random() * .7); return `<i style="background:${LIGHTS[i % 4]};--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r - spread * .25}px;--r:${Math.random() * 720 - 360}deg;--d:${Math.random() * .12}s"></i>` }).join("");
  box.append(d); setTimeout(() => d.remove(), 2700);
}

/* Santa, then the bear, then the dogs, then Santa again. The parade stops during a question
   and carries on with the next one when we are back on the board. */
let actNo = 0, actWait = null;
function parade() {
  const a = document.querySelectorAll(".act"), el = a[actNo % a.length]; actNo++;
  el.classList.add("onstage");
  el.onanimationend = e => { if (e.target !== el) return; el.classList.remove("onstage"); actWait = setTimeout(parade, 1500) };
}
export function setCalm(on) {
  const s = document.getElementById("scene"); if (s.classList.contains("calm") === on && (on || actWait)) return;
  s.classList.toggle("calm", on); clearTimeout(actWait); actWait = null;
  if (on) document.querySelectorAll(".act.onstage").forEach(x => x.classList.remove("onstage"));
  else actWait = setTimeout(parade, 1000);
}
