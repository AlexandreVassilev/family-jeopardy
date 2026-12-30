/* ===================== draw.js: the drawings and shared screen pieces =====================
   Section 4 of mockup.html (medals, snowman, trees, lights and the street cat), plus the family
   cast: Santa and his four Valais sheep, the bearded collie, the pomsky, the westie and the
   Maine Coons, then a few pieces several pages use: the timer, confetti,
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
/* A black-nosed Valais sheep: curly white wool, black face, ears, knees and feet. */
const sheep=(x,y,n)=>`<g transform="translate(${x} ${y})"><g class="hop" style="animation-delay:-${n*.17}s">
<path d="M10 21v11M15.500 23v10M25 23v10M30 21v11" stroke="#efe8d4" stroke-width="3.600"/><path d="M10 26v2.400M15.500 27v2.400M25 27v2.400M30 26v2.400M10 31v2.600M15.500 32v2.600M25 32v2.600M30 31v2.600" stroke="#1c1a1a" stroke-width="3.800"/>
<g fill="#fdf9ec"><circle cx="11" cy="16" r="6.500"/><circle cx="17" cy="11.500" r="6.500"/><circle cx="24.500" cy="11.500" r="6.500"/><circle cx="30.500" cy="16" r="6.500"/><circle cx="29" cy="21" r="5"/><circle cx="20.500" cy="20" r="7.500"/><circle cx="12.500" cy="21" r="5.500"/><circle cx="36" cy="15" r="2.600"/></g>
<path d="M15 10q2-2 4 0M23 9q2-2 4 0M19 16q2-2 4 0M27 16q2-2 4 0M13 19q2-2 4 0M22 22q2-2 4 0" stroke="#d8ceb4" stroke-width="1.200" fill="none" stroke-linecap="round"/>
<path d="M8 12q-4 1-6 6-1 4 1 5 3 1 6-3 3-4 2-8z" fill="#1c1a1a"/><path d="M9.500 13q5 0 6 5-4 1-7-2z" fill="#1c1a1a"/><circle cx="5.800" cy="15.500" r="1.300" fill="#fff"/><circle cx="5.500" cy="15.600" r=".7" fill="#1c1a1a"/>
<g fill="#fdf9ec"><circle cx="8" cy="9.500" r="3.600"/><circle cx="4.800" cy="11.300" r="2.300"/></g><path d="M10.500 8q6-3 7 2t-5 4q-3-1-1-3" stroke="#c7a768" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M12 9.500q3 7 1 15" stroke="#e0405a" stroke-width="2.200" fill="none"/><circle cx="10.500" cy="23" r="1.900" fill="#ffc94d"/></g></g>`;
export const SANTA=`<svg viewBox="0 -8 268 62"><path d="M14 20L200 28M100 18L200 26" stroke="#ffc94d" stroke-width="1.200" fill="none"/>${[[2,3],[44,0],[86,3],[128,0]].map(([x,y],n)=>sheep(x,y,n)).join("")}<g transform="translate(78 0)">
<path d="M150 6q14-9 24 3 8 10 2 22h-28z" fill="#8a5a33"/><path d="M160 4q4-4 8 0" stroke="#5f3a1b" stroke-width="2" fill="none"/>
<path d="M130 14q10-7 18 2l4 18h-24z" fill="#e0405a"/><path d="M130 20l-10 6 2 3 10-3z" fill="#e0405a"/><circle cx="120" cy="27.500" r="2.300" fill="#fff"/><circle cx="135" cy="8" r="6.500" fill="#f3c7a6"/><path d="M128 9q0 9 7 10 7-1 8-9-4 3-8 1-4 1-7-2z" fill="#fff"/><path d="M128 6q3-10 13-7l9 7-8 1z" fill="#e0405a"/><path d="M127 5l15-1v3.500l-15 1z" fill="#fff"/><circle cx="151" cy="7" r="2.400" fill="#fff"/><circle cx="132" cy="9" r=".9" fill="#1b1f1f"/>
<path d="M118 28q-6-8-1-10 3 9 12 9h36q14 0 16-16 6 2 4 9-4 22-18 24h-32q-14-2-17-16z" fill="#b32841"/><path d="M121 30h58" stroke="#ffc94d" stroke-width="1.600"/><path d="M112 46q-4 6 4 6h58q8 0 10-6M132 44v8M160 44v8" stroke="#ffc94d" stroke-width="2" fill="none" stroke-linecap="round"/></g></svg>`;
const tree=(x,b,s)=>`<g transform="translate(${x} ${b}) scale(${s})"><path d="M-1.500 0h3v-4h-3z" fill="#5f3a1b"/><path d="M0-27L11-3H-11z" fill="#1c6b4c"/><path d="M0-32L8.500-13H-8.500z" fill="#24805b"/><path d="M0-36L6-23H-6z" fill="#2f9a6e"/>
<path d="M0-36L6-23l-3 1.500-3-1.500-3 1.500L-6-23z" fill="#fff" opacity=".0"/><path d="M0-36l2.600 5.600L0-29l-2.600-1.400z" fill="#fff"/><path d="M-6-23l3-.6 3 1.500 3-1.500 3 .6 .6 1.300-3 .4-3.600 1-3.600-1-3-.4zM-8.500-13l4-.6 4.500 1.600 4.500-1.600 4 .6.6 1.400-4 .4L0-10l-5.100-1.200-4-.4z" fill="#fff" opacity=".9"/>
<path d="M0-41l1.200 2.700 3 .3-2.200 2 .6 2.900L0-34.600l-2.600 1.500.6-2.900-2.200-2 3-.3z" fill="#ffc94d"/>${[[-3,-18,0],[3,-17,1],[-6,-7,2],[0,-8,0],[6,-6,3],[0,-26,1]].map(([a,c,l],i)=>`<circle class="twinkle" style="animation-delay:-${i*.5}s" cx="${a}" cy="${c}" r=".95" fill="${LIGHTS[l]}"/>`).join("")}</g>`;
const legs=(list,c)=>list.map(([x,y,w,h,k])=>`<path class="leg ${k}" d="M${x} ${y}h${w}l-${w*.12} ${h-3}q${w*.35} .5 ${w*.35} 3h-${w*1.05}z" fill="${c}"/>`).join("");
/* Lily, the bearded collie: long black and white coat, hair over the eyes. */
export const BEARDIE=`<svg viewBox="0 0 98 62">${legs([[24,38,9,21,"b"],[56,38,9,21,""]],"#c6cfd3")}
<path d="M14 24Q3 25 1 40l4-1 1 6 4-4 3 5 6-14z" fill="#2b2d32"/><path d="M1 40l4-1 1 6 4-4 1-5-7-3z" fill="#fff"/>
<path d="M10 28Q12 16 30 14.500 50 13 64 17L69 40l-3 8-4-5-3 7-4-6-4 7-4-6-4 7-4-6-4 6-4-6-4 6-4-7-4 6-4-7-3 5Q7 39 10 28z" fill="#2b2d32"/>
<path d="M17 21q-3 9-1 19M25 18q-3 12 0 25M34 17q-2 13 1 28M43 16q-1 14 1 28M52 17q0 13 1 27" stroke="#555a63" stroke-width="1.700" fill="none" stroke-linecap="round"/><path d="M21 20q-3 11 0 22M30 18q-2 12 0 26M39 17q-1 13 0 28M48 17q0 13 1 27" stroke="#15161a" stroke-width="1.300" fill="none" stroke-linecap="round"/>
<path d="M58 17q10 0 13 10l1 15-4 7-3-6-4 7-3-8q-4-13 0-25z" fill="#fff"/><path d="M62 24q-1 9 1 18M67 27q0 8 0 14" stroke="#d3dbde" stroke-width="1.200" fill="none"/>
<circle cx="74" cy="16" r="11.500" fill="#2b2d32"/><path d="M73 6q8-1 12 6l7 5q4 3 1 7l-2 5-3-2-2 6-4-4-3 5-4-5q-4-10-2-23z" fill="#fff"/><path d="M79 25l-1 6M84 25l0 6M88 24l1 4" stroke="#d3dbde" stroke-width="1.200"/>
<path d="M67 6q-8 8-5 23l4-3 2 5q6-11 4-21z" fill="#15161a"/><path d="M69 5q9-5 17 6l-2 6-3-3-2 5-3-4-3 5-3-6z" fill="#3d4047"/><path d="M74 6l1 9M79 8l1 7" stroke="#2b2d32" stroke-width="1"/>
<circle cx="84" cy="18" r="1.400" fill="#1b1f1f"/><ellipse cx="94" cy="20" rx="2.700" ry="2.200" fill="#1b1f1f"/><path d="M87 28q3 6 5-.5z" fill="#e0405a"/>
${legs([[13,38,9.500,21,""],[60,40,9.500,19,"b"]],"#fff")}</svg>`;
/* The stray sheep Lily chases (it faces left, so style.css flips it). */
const STRAY=`<svg viewBox="-2 2 44 36">${sheep(0,0,0)}</svg>`;
const TOY=`<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="9.500" fill="#e0334d"/><path d="M4 6q6 4 13 1M3.500 14q7-4 13 0" stroke="#fff" stroke-width="1.500" fill="none" opacity=".8"/></svg>`;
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
export const CAT=`<svg viewBox="0 0 44 78"><g class="cat-tail"><path d="M24 58q14 2 13 10-1 7-8 6" stroke="#a9784b" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M36.800 66q.3 7-7.300 8" stroke="#4a3220" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M31 58.500l-1.500 4M36.500 63l-4 2" stroke="#4a3220" stroke-width="1.700"/></g>
<path d="M13 2Q9 14 13 30M31 2q4 12 0 28" stroke="#a9784b" stroke-width="6.500" fill="none" stroke-linecap="round"/><path d="M8.300 9.500l6 .8M8 14l5.800.4M8.400 18.500l5.600 0M35.700 9.500l-6 .8M36 14l-5.800.4M35.600 18.500l-5.600 0" stroke="#5f3f22" stroke-width="1.500"/><path d="M12.700 1.500l-.5 4M31.300 1.500l.6 4" stroke="#fff" stroke-width="6.700" stroke-linecap="round"/>
<path d="M12 28Q10 46 13 58q9 7 18 0 3-12 1-30z" fill="#a9784b"/><path d="M14.500 28q-1 8 2 14 2.500 6 1 19 4.500 1.700 9 0-1.500-13 1-19 3-6 2-14z" fill="#fff"/><path d="M11.500 42l4 .8M11.600 47l4.500.4M12.300 52l4 0M32.500 42l-4 .8M32.400 47l-4.500.4M31.800 52l-4 0" stroke="#5f3f22" stroke-width="1.500"/>
<path d="M15 56l-2.400 10.500M28 56l2.400 10.500" stroke="#a9784b" stroke-width="6" stroke-linecap="round"/><path d="M11 61.500l5.500 1M32 61.500l-5.500 1" stroke="#5f3f22" stroke-width="1.500"/><path d="M12.200 68.500l-.3 1M30.800 68.500l.3 1" stroke="#fff" stroke-width="6.600" stroke-linecap="round"/>
<path d="M11 18L10 6l8 5zM33 18l1-12-8 5z" fill="#a9784b"/><path d="M12.500 13l-.5-4 3.500 2.500zM31.500 13l.5-4-3.500 2.500z" fill="#f0b9a8"/><ellipse cx="22" cy="20" rx="12.300" ry="10.800" fill="#a9784b"/><path d="M17.500 10.300l.7 3.200M26.500 10.300l-.7 3.200M13.500 12.300l1.700 2.300M30.500 12.300l-1.700 2.300M10 21l2.600.3M34 21l-2.600.3M11 25l2.700-.6M33 25l-2.700-.6" stroke="#5f3f22" stroke-width="1.300" stroke-linecap="round"/>
<path d="M20 23.500V13.700q0-2.300 2-2.300t2 2.300v9.800z" fill="#fff"/><circle cx="18.400" cy="26" r="3.900" fill="#fff"/><circle cx="25.600" cy="26" r="3.900" fill="#fff"/><path d="M14.500 28.560A12.300 10.800 0 0 0 29.500 28.560L29 25h-14z" fill="#fff"/><path d="M14.500 28.560A12.300 10.800 0 0 0 29.500 28.560" stroke="#d3dad8" stroke-width=".5" fill="none"/>
<circle cx="15.600" cy="19" r="3.900" fill="#5f3f22"/><circle cx="28.400" cy="19" r="3.900" fill="#5f3f22"/><circle cx="15.600" cy="19" r="3.500" fill="#8fdc4a"/><circle cx="28.400" cy="19" r="3.500" fill="#8fdc4a"/><ellipse cx="15.900" cy="19" rx="1.700" ry="2.500" fill="#1b1f1f"/><ellipse cx="28.100" cy="19" rx="1.700" ry="2.500" fill="#1b1f1f"/><circle cx="16.700" cy="17.800" r=".8" fill="#fff"/><circle cx="28.900" cy="17.800" r=".8" fill="#fff"/>
<path d="M20.600 23.300h2.800L22 25z" fill="#e58a8a"/><path d="M22 25q-1.500 2-3 1M22 25q1.500 2 3 1" stroke="#6b5a4c" stroke-width=".8" fill="none"/><path d="M15.500 25.500l-7.500-1M15.500 27l-7 1.800M28.500 25.500l7.500-1M28.500 27l7 1.800" stroke="#e6ecea" stroke-width=".6"/>
<ellipse cx="13" cy="2.500" rx="4" ry="3" fill="#fff"/><ellipse cx="31" cy="2.500" rx="4" ry="3" fill="#fff"/></svg>`;
/* A Maine Coon's head. Also used on its own, as a team's avatar. */
const coonHead=c=>`<path d="M14 18L11.500 1.500 23 10zM42 18L44.500 1.500 33 10z" fill="${c.ear||c.base}"/><path d="M15 13l-1.200-7 5 4zM41 13l1.200-7-5 4z" fill="#f0b9a8"/><path d="M11.700 3l-2-5M44.300 3l2-5" stroke="${c.stripe}" stroke-width="1.800" stroke-linecap="round"/>
<path d="M15 21l-7 5 5 1-4 6 9-1zM41 21l7 5-5 1 4 6-9-1z" fill="${c.ruff}"/><ellipse cx="28" cy="22" rx="14.500" ry="12" fill="${c.base}"/>${c.face||""}${c.plain?"":`<path d="M28 10.500v5.500M23.500 11.500l1.200 5M32.500 11.500l-1.200 5M14 20l4.500 1M42 20l-4.500 1M14.500 25.500l4-.3M41.500 25.500l-4-.3" stroke="${c.stripe}" stroke-width="1.900" stroke-linecap="round"/>`}
<ellipse cx="28" cy="28.500" rx="7.500" ry="5" fill="${c.muzzle}"/><circle cx="22" cy="21.500" r="3.100" fill="${c.eye}"/><circle cx="34" cy="21.500" r="3.100" fill="${c.eye}"/><ellipse cx="22" cy="21.500" rx="1.300" ry="2.400" fill="#1b1f1f"/><ellipse cx="34" cy="21.500" rx="1.300" ry="2.400" fill="#1b1f1f"/>
<path d="M26.400 25.800h3.200L28 27.800z" fill="#e58a8a"/><path d="M28 27.800q-1.600 2.400-3.600 1.200M28 27.800q1.600 2.400 3.600 1.200" stroke="#5b4c42" stroke-width=".9" fill="none"/><path d="M19 28l-9-1M19 30l-8 2.500M37 28l9-1M37 30l8 2.500" stroke="#e6ecea" stroke-width=".7"/>${c.over||""}`;
/* ---------- The same cats standing up, for the podium at the end (podium.js) ----------
   Each one has two pairs of arms: `.up` (raised, to cheer) and `.clap`. style.css shows one pair and moves it.
   An arm is drawn from its shoulder, at 0,0, so that it turns around the shoulder. */
const CROWN=`<g class="crown"><path d="M-9.500 0L-11-11.500l5.700 4.700L0-14l5.300 7.200L11-11.500 9.500 0z" fill="#ffc94d" stroke="#c98a17" stroke-width=".9" stroke-linejoin="round"/><path d="M-9.500 0h19v-3.400h-19z" fill="#e0405a"/><circle cx="-5" cy="-1.700" r="1" fill="#fff"/><circle cx="0" cy="-1.700" r="1" fill="#fff"/><circle cx="5" cy="-1.700" r="1" fill="#fff"/><circle cx="-11" cy="-12" r="1.500" fill="#e0405a"/><circle cx="0" cy="-14.500" r="1.800" fill="#e0405a"/><circle cx="11" cy="-12" r="1.500" fill="#e0405a"/></g>`;
// Two arms, left and mirrored right: `x` is how far each shoulder is from the middle of the body (28), `y` its height.
const arms=(kind,x,y,arm,right=arm)=>`<g transform="translate(${28-x} ${y})"><g class="arm ${kind}">${arm}</g></g><g transform="translate(${28+x} ${y}) scale(-1 1)"><g class="arm ${kind}">${right}</g></g>`;
const party=(back,front,crownY)=>`<svg viewBox="0 0 80 106" aria-hidden="true"><g transform="translate(12 18)">${back}${front}<g transform="translate(28 ${crownY})">${CROWN}</g></g></svg>`;
/* A Maine Coon hanging by its paws. `c` holds its colours; `extra` adds patches. */
const coon=c=>({name:c.name,face:`<svg viewBox="3 -4 50 41" aria-hidden="true">${coonHead(c)}</svg>`,svg:`<svg viewBox="0 0 56 92"><g class="cat-tail"><path d="M31 66q18 2 17 13-1 8-9 8" stroke="${c.tail||c.base}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M41 62.500l-3.500 9M52 70l-9.500 3M52.500 81l-9-3" stroke="${c.stripe}" stroke-width="2.400"/></g>
<path d="M17 4Q11.500 18 17 35M39 4Q44.500 18 39 35" stroke="${c.base}" stroke-width="8.500" fill="none" stroke-linecap="round"/><path d="M14 33Q11 52 16 67q12 9 24 0 5-15 2-34z" fill="${c.base}"/>
<path d="M19 66l-3 13M37 66l3 13" stroke="${c.base}" stroke-width="9" stroke-linecap="round"/>${c.patch?`<path d="M41 6Q45 17 41 27" stroke="${c.patch}" stroke-width="7" fill="none"/>`:""}${c.under||""}${c.plain?"":`<path d="M10 15l7 1M10 21l7 .5M46 15l-7 1M46 21l-7 .5M13.500 47l6 1.500M13.500 54l6 .5M15 61l6-1M42.500 47l-6 1.500M42.500 54l-6 .5M41 61l-6-1M13.500 72l7 1.500M42.500 72l-7 1.500" stroke="${c.stripe}" stroke-width="2.200" stroke-linecap="round"/>`}${c.extra||""}
<path d="M15 31l2 11 4-4 3 10 4-6 4 6 3-10 4 4 2-11z" fill="${c.ruff}"/><ellipse cx="15.500" cy="82" rx="5.500" ry="4" fill="${c.paw}"/><ellipse cx="40.500" cy="82" rx="5.500" ry="4" fill="${c.paw}"/>
${coonHead(c)}
<ellipse cx="17" cy="3.500" rx="5" ry="3.600" fill="${c.paw}"/><ellipse cx="39" cy="3.500" rx="5" ry="3.600" fill="${c.paw}"/></svg>`,
party:(()=>{const st=d=>c.plain?"":`<path d="${d}" stroke="${c.stripe}" stroke-width="2.200" stroke-linecap="round"/>`,
 up=p=>`<path d="M0 0Q-5.500-17 0-31" stroke="${c.base}" stroke-width="8.500" fill="none" stroke-linecap="round"/>${p?`<path d="M-1.500-8Q-4-18-1-27" stroke="${p}" stroke-width="7" fill="none"/>`:""}${st("M-7-20l7 1M-7-14l7 .5")}<ellipse cx="0" cy="-32" rx="5" ry="4" fill="${c.paw}"/>`,
 clap=`<path d="M0 0Q-4 9 8 11.500" stroke="${c.base}" stroke-width="8" fill="none" stroke-linecap="round"/>${st("M-3.500 5.500l5-2.500M1 11.500l2-5")}<ellipse cx="9.500" cy="11.500" rx="4.800" ry="4.200" fill="${c.paw}" stroke="${c.stripe}" stroke-width=".7"/>`;
 return party(`<g class="cat-tail"><path d="M31 66q18 2 17 13-1 8-9 8" stroke="${c.tail||c.base}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M41 62.500l-3.500 9M52 70l-9.500 3M52.500 81l-9-3" stroke="${c.stripe}" stroke-width="2.400"/></g>${arms("up",11,35,up(""),up(c.patch))}`,
 `<path d="M14 33Q11 52 16 67q12 9 24 0 5-15 2-34z" fill="${c.base}"/><path d="M19 66l-2 13M37 66l2 13" stroke="${c.base}" stroke-width="9" stroke-linecap="round"/>${c.under||""}${st("M13.500 47l6 1.500M13.500 54l6 .5M15 61l6-1M42.500 47l-6 1.500M42.500 54l-6 .5M41 61l-6-1M14 72l7 1.500M42 72l-7 1.500")}${c.extra||""}
 <path d="M15 31l2 11 4-4 3 10 4-6 4 6 3-10 4 4 2-11z" fill="${c.ruff}"/><ellipse cx="15.500" cy="82" rx="6" ry="4" fill="${c.paw}"/><ellipse cx="40.500" cy="82" rx="6" ry="4" fill="${c.paw}"/>${coonHead(c)}${arms("clap",12.500,39,clap)}`,11.500)})()});
const TED=coon({name:"Ted",base:"#e2893f",stripe:"#b2571b",ruff:"#f6cf9c",muzzle:"#fbe6c8",paw:"#f2b878",eye:"#f2c230"});
const TATER=coon({name:"Tater",base:"#abb8c3",stripe:"#5a6e80",ruff:"#d6dfe6",muzzle:"#f1f5f7",paw:"#cbd5dc",eye:"#8fd06c"});
// Alice, a tortoiseshell tabby: brown and grey fur with orange patches, a light brown tail and golden eyes. No white.
const ALICE=coon({name:"Alice",base:"#8b705a",stripe:"#4d392d",tail:"#bd9068",ruff:"#cfa67c",muzzle:"#ecd2b0",paw:"#cf8a4e",eye:"#efac2b",patch:"#cb7f42",
 under:'<path d="M13.500 41q10 1 10 9t-9.500 8q-2-8-.5-17z" fill="#cb7f42"/><path d="M42.500 45q-9 0-10 7 2 7 9 6 3-6 1-13z" fill="#a8927e"/><path d="M21 60q8-6 14 1 0 8-7 9.500-6-2-7-10.500z" fill="#c9a27c"/><path d="M37 68l2 8" stroke="#cb7f42" stroke-width="8"/>',
 extra:'<path d="M35 65q12 0 14 8" stroke="#cb7f42" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M22 48l3 4M31 47l-2 5M25 56l2 3" stroke="#6a5244" stroke-width="1.600" stroke-linecap="round"/>',
 face:'<path d="M14 18.500Q17 10.300 27 10q-2 7-5 9.500-4 1.500-8.500-1z" fill="#6d5546"/><path d="M27 10q10-.5 14 7-4 1.500-7.500-.5-4-1.500-6.500-6.500z" fill="#d38445"/><path d="M26 11q1.500 6-1 11 3 3 6 0-1.500-6-1.500-11z" fill="#d99a63"/><path d="M41 19q2 5-1.500 9.500-4-.5-5-4.500z" fill="#d38445"/><path d="M15 25q4-1 7 1-1 4-3.500 5.500-3-2.500-3.500-6.500z" fill="#d38445"/><circle cx="22" cy="21.500" r="4.200" fill="#e2c39d"/><circle cx="34" cy="21.500" r="4.200" fill="#e2c39d"/>',
 over:'<g fill="#7a5c48"><circle cx="22.600" cy="27.300" r=".45"/><circle cx="21.900" cy="28.900" r=".45"/><circle cx="33.400" cy="27.300" r=".45"/><circle cx="34.100" cy="28.900" r=".45"/></g>'});
const MARVEL=coon({name:"Marvel",plain:true,base:"#59616b",stripe:"#2e343b",tail:"#4b535c",ruff:"#a9b3bc",muzzle:"#6c757f",paw:"#49515a",eye:"#f0a23a"});
/* Christopher, 18 years old: thin, short-haired since he was shaved, white socks, tired eyes and a red onesie. */
const OLD={fur:"#80562f",dark:"#40280f",pale:"#b08d66",red:"#d3293f",rib:"#a01b30"};
const oldHead=`<path d="M16 18L11 3.500 24 10.500zM40 18L45 3.500 32 10.500z" fill="${OLD.fur}"/><path d="M16.300 14l-2.300-7 5.500 4.300zM39.700 14l2.300-7-5.500 4.300z" fill="#d9a294"/><path d="M11.500 5l-2.600-4M44.500 5l2.600-4" stroke="${OLD.dark}" stroke-width="1.300" stroke-linecap="round"/>
<path d="M15.200 19q0-10 12.800-10t12.800 10q0 6-3.800 9.500-3 5.500-9 5.500t-9-5.500q-3.800-3.500-3.800-9.500z" fill="${OLD.fur}"/><path d="M28 10v5M24 10.800l1 4.500M32 10.800l-1 4.500M15.800 21.500l3 .8M40.200 21.500l-3 .8M17.300 26.500l3-.6M38.700 26.500l-3-.6" stroke="${OLD.dark}" stroke-width="1.500" stroke-linecap="round"/>
<ellipse cx="28" cy="28.400" rx="7" ry="4.800" fill="${OLD.pale}"/><circle cx="22" cy="21" r="3.300" fill="#c3d468"/><circle cx="34" cy="21" r="3.300" fill="#c3d468"/><ellipse cx="22" cy="21.700" rx="1.400" ry="2.100" fill="#1b1f1f"/><ellipse cx="34" cy="21.700" rx="1.400" ry="2.100" fill="#1b1f1f"/><circle cx="22.600" cy="21.200" r=".5" fill="#fff"/><circle cx="34.600" cy="21.200" r=".5" fill="#fff"/>
<path d="M18.300 20.800q0-3.800 3.700-3.800t3.700 3.300q-3.700-1-7.400.5zM37.700 20.800q0-3.800-3.700-3.800t-3.700 3.300q3.700-1 7.400.5z" fill="#6b4523"/><path d="M19.500 25.300q2.500 1.400 5 0M36.500 25.300q-2.500 1.400-5 0" stroke="#59391b" stroke-width=".8" fill="none" stroke-linecap="round"/>
<path d="M20.500 15.800q-2.300-1.800-5-.8M35.500 15.800q2.300-1.800 5-.8" stroke="#dcd8d0" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M17 30l1.500 1.200M39 30l-1.500 1.200M18.500 32l1.300.8M37.500 32l-1.300.8M27 32.300l.2 1.200M29 32.300l-.2 1.200" stroke="#cfc6b8" stroke-width=".8" stroke-linecap="round"/>
<path d="M26.500 25.700h3L28 27.600z" fill="#d98a8a"/><path d="M28 27.600q-1.600 2.400-3.600 1.200M28 27.600q1.600 2.400 3.600 1.200" stroke="#40280f" stroke-width=".9" fill="none" stroke-linecap="round"/><path d="M20 28.300q-5.500 0-9.500 2.700M20 29.800q-4 1-7 4M36 28.300q5.500 0 9.500 2.700M36 29.800q4 1 7 4" stroke="#e6ecea" stroke-width=".7" fill="none"/>`;
const CHRISTOPHER={name:"Christopher",face:`<svg viewBox="3 -4 50 41" aria-hidden="true"><path d="M15 38q0-7 13-7t13 7z" fill="${OLD.red}"/>${oldHead}</svg>`,svg:`<svg viewBox="0 0 56 92"><g class="cat-tail"><path d="M31 64q15 2 15 12 0 7-7 8" stroke="${OLD.fur}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M38.500 63.500l-1.500 5M47 70.500l-4.500 2.500M48 78l-5-1" stroke="${OLD.dark}" stroke-width="1.700"/></g>
<path d="M17 4Q14 12 15.500 20M39 4Q42 12 40.500 20" stroke="${OLD.fur}" stroke-width="5.600" fill="none"/><path d="M13 10.500l4.500.6M13 14l4.500.4M43 10.500l-4.500.6M43 14l-4.500.4" stroke="${OLD.dark}" stroke-width="1.500"/>
<path d="M15.300 18Q15.500 28 20 38M40.700 18Q40.500 28 36 38" stroke="${OLD.red}" stroke-width="7.600" fill="none"/><path d="M11.400 18.500l7.800-.4M44.600 18.500l-7.800-.4" stroke="${OLD.rib}" stroke-width="2.200" stroke-linecap="round"/>
<path d="M20.500 66l-3.200 14M35.500 66l3.200 14" stroke="${OLD.fur}" stroke-width="5.600"/><path d="M21 62l-2.200 11M35 62l2.200 11" stroke="${OLD.red}" stroke-width="8"/><path d="M15 73.300l7.700 1.200M41 73.300l-7.700 1.200" stroke="${OLD.rib}" stroke-width="2.200" stroke-linecap="round"/>
<path d="M17 33Q18.500 48 17 63q11 7.500 22 0-1.500-15 0-30z" fill="${OLD.red}"/><path d="M19.500 43q1 9 0 19M36.500 43q-1 9 0 19" stroke="${OLD.rib}" stroke-width="1" fill="none" opacity=".7"/><path d="M28 38v27" stroke="${OLD.rib}" stroke-width="1"/><g fill="#fff3d6"><circle cx="28" cy="42" r="1.500"/><circle cx="28" cy="49" r="1.500"/><circle cx="28" cy="56" r="1.500"/></g>
<path d="M18.500 34.500q9.500 6 19 0" stroke="${OLD.rib}" stroke-width="3.200" fill="none" stroke-linecap="round"/><ellipse cx="16.600" cy="81.500" rx="4.300" ry="3.500" fill="#fff"/><ellipse cx="39.400" cy="81.500" rx="4.300" ry="3.500" fill="#fff"/>
${oldHead}
<ellipse cx="17" cy="4" rx="4.300" ry="3.800" fill="#fff"/><ellipse cx="39" cy="4" rx="4.300" ry="3.800" fill="#fff"/></svg>`,
party:party(`<g class="cat-tail"><path d="M31 64q15 2 15 12 0 7-7 8" stroke="${OLD.fur}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M38.500 63.500l-1.500 5M47 70.500l-4.500 2.500M48 78l-5-1" stroke="${OLD.dark}" stroke-width="1.700"/></g>${arms("up",10,36,`<path d="M0-16Q-2-24 0-31" stroke="${OLD.fur}" stroke-width="5.600" fill="none"/><path d="M0 0Q-3-8-1-17" stroke="${OLD.red}" stroke-width="7.600" fill="none" stroke-linecap="round"/><path d="M-5-18.500h8" stroke="${OLD.rib}" stroke-width="2.200" stroke-linecap="round"/><ellipse cx="0" cy="-32" rx="4.300" ry="3.900" fill="#fff"/>`)}`,
 `<path d="M20.500 66l-3.200 14M35.500 66l3.200 14" stroke="${OLD.fur}" stroke-width="5.600"/><path d="M21 62l-2.200 11M35 62l2.200 11" stroke="${OLD.red}" stroke-width="8"/><path d="M15 73.300l7.700 1.200M41 73.300l-7.700 1.200" stroke="${OLD.rib}" stroke-width="2.200" stroke-linecap="round"/>
 <path d="M17 33Q18.500 48 17 63q11 7.500 22 0-1.500-15 0-30z" fill="${OLD.red}"/><path d="M28 38v27" stroke="${OLD.rib}" stroke-width="1"/><g fill="#fff3d6"><circle cx="28" cy="42" r="1.500"/><circle cx="28" cy="49" r="1.500"/><circle cx="28" cy="56" r="1.500"/></g>
 <path d="M18.500 34.500q9.500 6 19 0" stroke="${OLD.rib}" stroke-width="3.200" fill="none" stroke-linecap="round"/><ellipse cx="16.600" cy="82" rx="5" ry="3.800" fill="#fff"/><ellipse cx="39.400" cy="82" rx="5" ry="3.800" fill="#fff"/>${oldHead}
 ${arms("clap",10.500,38.500,`<path d="M0 0Q-4 8 4 11" stroke="${OLD.red}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M5.500 7.500l-1.500 6.500" stroke="${OLD.rib}" stroke-width="2.200" stroke-linecap="round"/><ellipse cx="8.500" cy="11.500" rx="4.200" ry="3.800" fill="#fff" stroke="#cfc6b8" stroke-width=".7"/>`)}`,11)};
/* Loki, the street cat: his face is cut out of his full drawing. */
const lokiHead=CAT.slice(CAT.indexOf('<path d="M11 18L10 6'),CAT.lastIndexOf('<ellipse cx="13" cy="2.500"'));
const LOKI={name:"Loki",svg:CAT,face:`<svg viewBox="4 4 36 28" aria-hidden="true">${lokiHead}</svg>`,
party:party(`<g transform="translate(2.300 0) scale(1.170)"><g class="cat-tail"><path d="M24 58q14 2 13 10-1 7-8 6" stroke="#a9784b" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M36.800 66q.3 7-7.300 8" stroke="#4a3220" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M31 58.500l-1.500 4M36.500 63l-4 2" stroke="#4a3220" stroke-width="1.700"/></g></g>${arms("up",10.500,36,`<path d="M0 0Q-5-17 0-31" stroke="#a9784b" stroke-width="7.600" fill="none" stroke-linecap="round"/><path d="M-6-9l7 1M-6.500-15l7 .5M-5.500-21l7 0" stroke="#5f3f22" stroke-width="1.700"/><path d="M-1.200-27l.8-3" stroke="#fff" stroke-width="7.800" stroke-linecap="round"/><ellipse cx="0" cy="-31.500" rx="4.700" ry="3.700" fill="#fff"/>`)}`,
 `<g transform="translate(2.300 0) scale(1.170)"><path d="M12 28Q10 46 13 58q9 7 18 0 3-12 1-30z" fill="#a9784b"/><path d="M14.500 28q-1 8 2 14 2.500 6 1 19 4.500 1.700 9 0-1.500-13 1-19 3-6 2-14z" fill="#fff"/><path d="M11.500 42l4 .8M11.600 47l4.500.4M12.300 52l4 0M32.500 42l-4 .8M32.400 47l-4.500.4M31.800 52l-4 0" stroke="#5f3f22" stroke-width="1.500"/><path d="M15.500 56l-2 12M28.500 56l2 12" stroke="#a9784b" stroke-width="6" stroke-linecap="round"/><path d="M11.500 61.500l5.500 1M32.500 61.500l-5.500 1" stroke="#5f3f22" stroke-width="1.500"/><ellipse cx="13" cy="70.500" rx="4.400" ry="3" fill="#fff" stroke="#d6dcda" stroke-width=".6"/><ellipse cx="31" cy="70.500" rx="4.400" ry="3" fill="#fff" stroke="#d6dcda" stroke-width=".6"/>${lokiHead}</g>
 ${arms("clap",12,40,`<path d="M0 0Q-4 8 7.500 10.500" stroke="#a9784b" stroke-width="7.400" fill="none" stroke-linecap="round"/><path d="M-4 5.500l5.500-2.500M0 11.500l2.500-5" stroke="#5f3f22" stroke-width="1.700"/><ellipse cx="9" cy="10.500" rx="4.300" ry="3.800" fill="#fff" stroke="#c9d3d1" stroke-width=".8"/>`)}`,12)};
/* ---------- The other animals a team can choose: Archie, Violet, Lily, Bilbo and Poppy ----------
   Like the cats: `face` is the avatar, `party` stands on the podium. */
const faceSVG=head=>`<svg viewBox="3 -4 50 41" aria-hidden="true">${head}</svg>`;
// A dog standing up. `c` holds its colours, `head` its head, `tail` and `coat` are extra drawings.
const pup=(name,c,head,tail,coat,crownY)=>{
 const hand=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="4.200" fill="${c.paw}" stroke="${c.shade}" stroke-width=".6"/>`,
 up=`<path d="M0 0Q-5-16 0-29" stroke="${c.arm||c.base}" stroke-width="8.500" fill="none" stroke-linecap="round"/>${hand(0,-31)}`,
 clap=`<path d="M0 0Q-4 9 7.500 11.500" stroke="${c.arm||c.base}" stroke-width="8" fill="none" stroke-linecap="round"/>${hand(9.500,11.500)}`;
 return {name,face:faceSVG(head),party:party(`<g class="cat-tail">${tail}</g>${arms("up",11,36,up)}`,
 `<path d="M19 64l-2.500 15M37 64l2.500 15" stroke="${c.leg||c.base}" stroke-width="9.500" stroke-linecap="round"/><path d="M14.500 33Q11 52 16 67q12 9 24 0 5-15 1.500-34z" fill="${c.base}"/>${coat}<ellipse cx="15.500" cy="82" rx="6.300" ry="4" fill="${c.paw}" stroke="${c.shade}" stroke-width=".6"/><ellipse cx="40.500" cy="82" rx="6.300" ry="4" fill="${c.paw}" stroke="${c.shade}" stroke-width=".6"/>${head}${arms("clap",12,39,clap)}`,crownY)};
};
const smile=(y,dark="#1b1f1f")=>`<path d="M25 ${y+1.500}q3 7 6 0z" fill="#e0405a"/><path d="M28 ${y}v1.500q-2.200 2.400-5 .8M28 ${y+1.500}q2.200 2.400 5 .8" stroke="${dark}" stroke-width=".9" fill="none" stroke-linecap="round"/>`;
const eyes=(x,y,r)=>[28-x,28+x].map(a=>`<circle cx="${a}" cy="${y}" r="${r}" fill="#1b1f1f"/><circle cx="${a+.8}" cy="${y-.8}" r="${r*.32}" fill="#fff"/>`).join("");
const ARCHIE=pup("Archie",{base:"#9a6238",paw:"#fff",shade:"#d9cdbd",leg:"#fff"},
 `<path d="M14.500 19L13-2.500 25.500 9zM41.500 19L43-2.500 30.500 9z" fill="#7d4c29"/><path d="M16.500 12.500l-1.300-9.500 6.300 5.700zM39.500 12.500l1.300-9.500-6.300 5.700z" fill="#f0b9a8"/>
 <path d="M14.500 17q-5 4-6.500 9l3.800-.6L10 31l4.600-1.200L15 35q13 4.500 26 0l.4-5.200L46 31l-1.800-5.600 3.800.6q-1.500-5-6.500-9z" fill="#9a6238"/><ellipse cx="28" cy="20.500" rx="14.500" ry="12.500" fill="#9a6238"/>
 <path d="M28 18.500q-2-6-7-6-6.500 1-6.300 9 .3 5-3 7.500l3.500-.2-.2 4.700q13 5 26 0l-.2-4.700 3.500.2q-3.300-2.500-3-7.500.2-8-6.300-9-5 0-7 6z" fill="#fff"/><path d="M28 9v6" stroke="#7d4c29" stroke-width="2.200" stroke-linecap="round"/>
 ${eyes(6.300,20,2.500)}<ellipse cx="28" cy="25.500" rx="3" ry="2.200" fill="#1b1f1f"/>${smile(27.500)}`,
 `<path d="M38 66q14 0 13-12-1-9-9-8" stroke="#9a6238" stroke-width="10.500" fill="none" stroke-linecap="round"/><path d="M50 50q-2-6-8-5" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`,
 `<path d="M18 32q10 6 20 0l1 13-3-1.500-1.500 8-2.500-2-1 14-3 4-3-4-1-14-2.500 2-1.500-8L17 45z" fill="#fff"/>`,10);
const VIOLET=pup("Violet",{base:"#fff",paw:"#f4f8f7",shade:"#b9c8c4"},
 `<path d="M15 15L14-2 25 7zM41 15L42-2 31 7z" fill="#fff"/><path d="M17 10l-.8-7.500 5.300 4.500zM39 10l.8-7.500-5.300 4.500z" fill="#f0b9a8"/>
 <path d="M28 5l3 2 4-1 2 3 4 1 .5 4 3.500 3-1.500 3.500 2.500 4-3.500 2.500.5 4-4.500.5-2 4-4-1.500L28 37l-4.500-2.500-4 1.500-2-4-4.500-.5.5-4L10 25l2.500-4L11 17.500l3.500-3 .5-4 4-1 2-3 4 1z" fill="#fff"/>
 <path d="M18 27q3 7 10 7t10-7l1.500 5-3 .5-1.500 3-3.500-1.200L28 36.500l-3.500-2.200L21 35.500l-1.500-3-3-.5z" fill="#d5e1de"/><path d="M20 10l2 4M25 8.500l.8 4.500M31 8.500l-.8 4.500M36 10l-2 4M13.500 20l3 1M42.500 20l-3 1" stroke="#c3d1cd" stroke-width="1.100" stroke-linecap="round"/>
 ${eyes(6,19,2.300)}<path d="M18.500 15.500q3-2 6 .5M37.500 15.500q-3-2-6 .5" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/><ellipse cx="28" cy="24.500" rx="3.200" ry="2.400" fill="#1b1f1f"/>${smile(26.700)}`,
 `<path d="M39 64q8-2 9-13" stroke="#fff" stroke-width="7.500" fill="none" stroke-linecap="round"/>`,
 `<path d="M14 56l4 4 2-3 4 5 4-4 4 5 3-5 3 3 4-5q1 7-2 12-12 9-24 0-3-6-2-12z" fill="#dfe7e5"/><path d="M20 44l1 4M26 47l.5 4M32 46l-.5 4M37 43l-1 4" stroke="#c3d1cd" stroke-width="1.200" stroke-linecap="round"/><path d="M16.500 35q11.500 7 23 0" stroke="#e0405a" stroke-width="3.600" fill="none" stroke-linecap="round"/><circle cx="28" cy="40.500" r="2.300" fill="#ffc94d" stroke="#c98a17" stroke-width=".6"/>`,8);
const LILY=pup("Lily",{base:"#2b2d32",arm:"#2b2d32",paw:"#fff",shade:"#c6cfd3",leg:"#fff"},
 `<path d="M17 10Q7 11 7.500 32l3.500-2 2 4 5-6zM39 10q10 1 9.500 22L45 30l-2 4-5-6z" fill="#15161a"/><ellipse cx="28" cy="19" rx="14" ry="12.500" fill="#2b2d32"/>
 <path d="M26 6.500h4l2 9q8 4 8 13l-3-1-1 5-3-1.500-2 5-3-2.500-3 2.500-2-5-3 1.500-1-5-3 1q0-9 8-13z" fill="#fff"/><path d="M22 29l1 3M28 32v3M34 29l-1 3" stroke="#c6cfd3" stroke-width="1.100" stroke-linecap="round"/>
 ${eyes(6.500,19.500,2.500)}<path d="M26 6Q15 6 13.500 21l3.500-3 .5 3.500 3-4.500 1.500 3 4-7zM30 6q11 0 12.500 15L39 18l-.5 3.500-3-4.500-1.500 3-4-7z" fill="#4a4e57"/><path d="M23 8.500l-4 8M20 9l-4 7M33 8.500l4 8M36 9l4 7" stroke="#2b2d32" stroke-width="1" stroke-linecap="round"/>
 <ellipse cx="28" cy="24" rx="3.300" ry="2.500" fill="#1b1f1f"/>${smile(26.300)}`,
 `<path d="M38 66q12 1 14 13l-5-1-2 4-4-5-6 1z" fill="#2b2d32"/><path d="M52 79l-5-1-2 4-1-4 4-4z" fill="#fff"/>`,
 `<path d="M13 54l3 6 3-4 3 6 3-4 3 6 3-6 3 4 3-6 3 4 3-6q1 8-2 13-13 10-26 0-3-5-2-13z" fill="#15161a"/><path d="M18 32q10 6 20 0l1 12-3-2-2 9-3-4-3 9-3-9-3 4-2-9-3 2z" fill="#fff"/><path d="M15.500 45l1 7M40.500 45l-1 7" stroke="#555a63" stroke-width="1.300" stroke-linecap="round"/>`,8);

/* Bilbo (big, light orange) and Poppy (smaller, red with a pale throat), the bearded dragons. */
const spikes=(list,c)=>list.map(([x,y,a,l])=>`<path d="M-1.700 0L0-${l}L1.700 0z" transform="translate(${x} ${y}) rotate(${a})" fill="${c}"/>`).join("");
const both=l=>l.flatMap(([x,y,a,n])=>[[x,y,a,n],[56-x,y,-a,n]]);
const dragonHead=c=>`${spikes(both([[13,14,-50,4],[11.300,18.500,-72,5],[11.500,23,-92,5.500],[13.500,27,-112,5.500],[16.500,30.500,-130,5],[20.500,33,-148,4.500],[25,34.300,-168,4]]),c.spike)}
<path d="M28 5.500q-9-.5-13 4-3 4-4 10-.3 6 4.500 10.500Q20.500 35 28 35t12.500-5q4.800-4.500 4.500-10.500-1-6-4-10-4-4.500-13-4z" fill="${c.base}"/>
<path d="M12.500 24Q19 30 28 30t15.500-6q-.8 4-4 7Q35 35.500 28 35.500T16.500 31q-3.200-3-4-7z" fill="${c.beard}"/><path d="M17 28.500l-.6 2M20.500 30.300l-.4 2.200M24.200 31.300l-.2 2.300M31.800 31.300l.2 2.300M35.500 30.300l.4 2.200M39 28.500l.6 2" stroke="${c.dark}" stroke-width="1" stroke-linecap="round"/>
<path d="M20 6.500q3 3 3 9M36 6.500q-3 3-3 9" stroke="${c.dark}" stroke-width="1" fill="none" opacity=".55"/><g fill="${c.light}"><circle cx="28" cy="9" r="1"/><circle cx="25.500" cy="11.500" r=".9"/><circle cx="30.500" cy="11.500" r=".9"/><circle cx="28" cy="13.700" r=".9"/><circle cx="20" cy="10.500" r=".8"/><circle cx="36" cy="10.500" r=".8"/></g>
<path d="M13 21.500l5.500 2M43 21.500l-5.500 2" stroke="${c.light}" stroke-width="2" stroke-linecap="round"/>
<path d="M13.500 24q7 3.500 14.500 3.500T42.500 24" stroke="${c.dark}" stroke-width="1.300" fill="none" stroke-linecap="round"/><path d="M24 27.200q4 3.200 8 0z" fill="#e58a8a"/><circle cx="25.700" cy="20.500" r=".8" fill="${c.dark}"/><circle cx="30.300" cy="20.500" r=".8" fill="${c.dark}"/>
<circle cx="18.500" cy="16.500" r="4" fill="${c.light}"/><circle cx="37.500" cy="16.500" r="4" fill="${c.light}"/><circle cx="18.500" cy="16.700" r="3" fill="${c.eye}"/><circle cx="37.500" cy="16.700" r="3" fill="${c.eye}"/><circle cx="18.700" cy="16.700" r="1.900" fill="#1b1f1f"/><circle cx="37.300" cy="16.700" r="1.900" fill="#1b1f1f"/><circle cx="19.500" cy="15.900" r=".7" fill="#fff"/><circle cx="38.100" cy="15.900" r=".7" fill="#fff"/>
<path d="M13.800 13q4.200-3.300 8.700-1M42.200 13q-4.200-3.300-8.700-1" stroke="${c.dark}" stroke-width="1.700" fill="none" stroke-linecap="round"/>`;
const claws=(c,x,y,up)=>{const s=up?-1:1;return `<path d="M${x-3.500} ${y}l-2.200 ${4*s}M${x} ${y+s}l0 ${4.500*s}M${x+3.500} ${y}l2.200 ${4*s}" stroke="${c.light}" stroke-width="1.900" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="4.800" ry="3.400" fill="${c.base}"/>`};
const dragon=c=>{const up=`<path d="M0 0Q-5-15 0-27" stroke="${c.base}" stroke-width="7.500" fill="none" stroke-linecap="round"/><path d="M-6-9l6 .8M-6.500-15l6.500.4M-5-21l6 0" stroke="${c.dark}" stroke-width="1.500" stroke-linecap="round" opacity=".7"/>${claws(c,0,-29,true)}`,
 clap=`<path d="M0 0Q-4 9 7 11" stroke="${c.base}" stroke-width="7.200" fill="none" stroke-linecap="round"/><path d="M-4 6l5-2" stroke="${c.dark}" stroke-width="1.500" stroke-linecap="round" opacity=".7"/><path d="M9 8l3-2.500M10.500 10.500l4-.8M10 13l3.500 1.300" stroke="${c.light}" stroke-width="1.800" stroke-linecap="round"/><ellipse cx="8.500" cy="11" rx="4" ry="3.600" fill="${c.base}" stroke="${c.dark}" stroke-width=".6"/>`,
 w=c.wide;
 return {name:c.name,face:faceSVG(dragonHead(c)),party:party(`<g class="cat-tail"><path d="M36 60q12 6 14 16 1 6 9 5-7 5-13 1-7-8-14-11z" fill="${c.base}"/><path d="M42 65l-4 5M47 71l-5 4M50.500 78l-4 3.500" stroke="${c.dark}" stroke-width="1.800" stroke-linecap="round" opacity=".7"/></g>${arms("up",11+w/2,38,up)}`,
 `<path d="M${19-w/2} 64l-3 14M${37+w/2} 64l3 14" stroke="${c.base}" stroke-width="8.500" stroke-linecap="round"/>${spikes(both([[14.500-w,42,-80,3.500],[13.200-w,48,-88,3.500],[13-w,54,-94,3.500],[14-w,60,-104,3.500]]),c.spike)}<path d="M16 33Q${11-w*1.500} 52 ${16-w} 66q${12+w} 9 ${24+w*2} 0 ${5+w*.5}-14 0-33z" fill="${c.base}"/>
 <path d="M20 35q-${3+w} 17 0 30 8 5 16 0 ${3+w}-13 0-30z" fill="${c.belly}"/><path d="M20 45q8 3 16 0M19.500 51q8.500 3 17 0M20 57q8 3 16 0" stroke="${c.beard}" stroke-width="1.100" fill="none" opacity=".6"/>${claws(c,15-w/2,81,false)}${claws(c,41+w/2,81,false)}${dragonHead(c)}${arms("clap",12+w/2,41,clap)}`,6)};
};
const B_COL={name:"Bilbo",wide:3,base:"#e0a04c",light:"#f6d594",beard:"#b9813c",belly:"#f3d49a",dark:"#8d5a22",spike:"#f8e2ae",eye:"#c9822b"},P_COL={name:"Poppy",wide:0,base:"#bf4f2b",light:"#f3dcc0",beard:"#e6c9a6",belly:"#f1dcc0",dark:"#742614",spike:"#f7e6d0",eye:"#d98a3a"};
const BILBO=dragon(B_COL),POPPY=dragon(P_COL);
/* The same two from the side, running after a cockroach along the bottom of the screen. */
const lizard=(c,mouth)=>{const leg=(x,y,k)=>`<g class="leg ${k}"><path d="M${x} ${y}q-7 3-5 9l6 4" stroke="${k==="b"?c.dark:c.base}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x+1} ${y+13}l5 .5M${x+1} ${y+13}l4 2.300" stroke="${c.light}" stroke-width="1.500" stroke-linecap="round"/></g>`,h=c.wide;
 return `<svg viewBox="0 0 116 42">${leg(47,25,"b")}${leg(80,25,"")}
 <g class="wag"><path d="M42 ${15-h}Q22 15 0 27q20-5 40 3z" fill="${c.base}"/><path d="M33 17.500l-2 8M25 19l-1.500 5M17.500 21l-1 3" stroke="${c.dark}" stroke-width="2.200" stroke-linecap="round" opacity=".6"/></g>
 ${spikes([[42,14-h,-20,4],[48,12-h,-12,4],[54,11-h,-6,4],[60,10.500-h,0,4],[66,11-h,4,4],[72,12-h,8,4],[78,13-h*.6,10,3.500]],c.spike)}
 <path d="M36 23Q38 ${12-h} 58 ${10-h} 76 ${10-h} 86 17l-2 12Q66 36 48 33 36 31 36 23z" fill="${c.base}"/><path d="M40 28q20 8 45-1l-1 3Q66 37 48 33.500q-6-1-8-5.500z" fill="${c.belly}"/>
 <path d="M48 ${14-h}l-2 8M56 ${12.500-h}l-1.500 9M64 ${12.500-h}l0 9M72 ${13.500-h}l1 8" stroke="${c.dark}" stroke-width="2" stroke-linecap="round" opacity=".45"/>${spikes([[44,28,200,4],[51,30,190,4],[58,31,184,4],[65,31,178,4],[72,30,172,4]],c.spike)}
 ${spikes([[82,28,215,5],[86,30,200,5.500],[90,30.500,188,5],[94,29.500,176,4],[80,12,-35,4],[79,17,-60,4.500],[79,22,-85,5]],c.spike)}
 <path d="M82 27q8 6 16 1l10-4-6-4-20 1z" fill="${c.beard}"/>${mouth?`<path d="M96 21l17-1-13 6z" fill="#8c2436"/><path class="lick" d="M102 22.500q6 2 11-1" stroke="#f08a9a" stroke-width="2.600" fill="none" stroke-linecap="round"/>`:`<path d="M93 23.500q8 1 15-2" stroke="${c.dark}" stroke-width="1.200" fill="none" stroke-linecap="round"/>`}
 <path d="M80 22Q80 9 91 7q8-1 13 5 8 2 10 6 0 3-4 3.500L92 23q-6 3-12-1z" fill="${c.base}"/><path d="M84 20l7 1.500" stroke="${c.light}" stroke-width="2" stroke-linecap="round"/>${mouth?"":`<path d="M92 23q9 1 17-1.500" stroke="${c.dark}" stroke-width="1.200" fill="none" stroke-linecap="round"/>`}
 <circle cx="98" cy="13.500" r="3.700" fill="${c.light}"/><circle cx="98.300" cy="13.700" r="2.700" fill="${c.eye}"/><circle cx="98.900" cy="13.700" r="1.700" fill="#1b1f1f"/><circle cx="99.500" cy="13" r=".6" fill="#fff"/><path d="M93.500 11.300q4-3.300 8.500-.3" stroke="${c.dark}" stroke-width="1.500" fill="none" stroke-linecap="round"/><circle cx="110.500" cy="16.500" r=".8" fill="${c.dark}"/>
 ${leg(50,26,"")}${leg(84,26,"b").replaceAll(`stroke="${c.dark}"`,`stroke="${c.base}"`)}</svg>`};
const ROACH=`<svg viewBox="0 0 44 22"><g class="feelers"><path d="M34 10q5-9 10-9M34 11q6-5 10-3" stroke="#c98a55" stroke-width="1" fill="none" stroke-linecap="round"/></g>${[[12,"b"],[19,""],[26,"b"]].map(([x,k])=>`<path class="leg ${k}" d="M${x} 14l-3 4-3 2.500M${x+3} 14l2 4 3 2.500" stroke="#8a4a22" stroke-width="1.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
<path d="M3 13Q8 4 20 4.500 30 5 33 11q-2 5-13 5.500Q8 17 3 13z" fill="#a85a28"/><path d="M4 13Q14 9 29 7.500M9 15.300q9-4 20-5" stroke="#6d3514" stroke-width="1.100" fill="none" stroke-linecap="round"/><path d="M10 8q7-3 13-1.500" stroke="#d99a63" stroke-width="1.300" fill="none" stroke-linecap="round"/><path d="M27 5.800q6 1 8 5-1 4-7 5-3-5-1-10z" fill="#7c3e18"/><circle cx="33.500" cy="10.500" r="2" fill="#fff"/><circle cx="34.200" cy="10.500" r="1" fill="#1b1f1f"/><path d="M31.500 7.500l3 .8" stroke="#3f1d0a" stroke-width="1" stroke-linecap="round"/></svg>`;
/* The characters a team can choose. A team's avatar is its character's number in this list, so add new ones at the end. */
export const CAT_LIST=[TED,TATER,ALICE,MARVEL,CHRISTOPHER,LOKI,ARCHIE,VIOLET,LILY,BILBO,POPPY];
export const catFace=n=>CAT_LIST[n]?`<span class="face">${CAT_LIST[n].face}</span>`:"";
// A character standing up on the podium.
export const partyCat=n=>(CAT_LIST[n]||CAT_LIST[0]).party;
/* The cats on the wire: [drawing, position in % of the screen width, size]. They stay clear of the title. */
const WIRE_CATS=[[TED,18.300,5.300],[TATER,25,5.100],[ALICE,31.600,5.300],[MARVEL,68.400,5.300],[CHRISTOPHER,75.100,5.300],[LOKI,81.900,4.300]];
const wireCats=()=>WIRE_CATS.map(([{svg},x,size],i)=>{const u=(x%(100/6))/(100/6),y=2*u*(1-u)*4.4;return `<div class="cat-on-wire" style="left:${(x-size/2).toFixed(2)}%;top:${(y-.35).toFixed(2)}cqw;width:${size}cqw;animation-delay:-${(i*.9).toFixed(1)}s;animation-duration:${(2.6+i%3*.35).toFixed(2)}s">${svg}</div>`}).join("");
export function sceneHTML(){
  let top="",w=100/6;for(let i=0;i<6;i++){const x=i*w;top+=`<path d="M${x} 0Q${x+w/2} 4.400 ${x+w} 0" fill="none" stroke="#4f7d75" stroke-width=".18"/>`;for(let j=1;j<6;j++){const u=j/6,y=2*u*(1-u)*4.4;top+=`<ellipse class="twinkle" style="animation-delay:-${((i*5+j)*.7)%2.4}s" cx="${x+u*w}" cy="${y+.55}" rx=".34" ry=".5" fill="${LIGHTS[(i*5+j)%4]}"/>`}}
  return `${Array.from({length:26},(_,i)=>`<i class="flake" style="left:${(i*37)%100}%;animation-duration:${9+(i*7)%9}s;animation-delay:-${(i*5)%17}s"></i>`).join("")}
  <svg class="wire-top" viewBox="0 0 100 4">${top}</svg>${wireCats()}<div class="act santa">${SANTA}</div>
  <svg class="ground" viewBox="0 0 100 14"><path d="M0 14V8.500Q12 5 26 9T52 10.500 78 8.500 100 7.500V14z" fill="#12433f"/><path d="M0 14v-2.900Q12 10.300 26 11.700T62 12 100 11.100V14z" fill="#dfeeee"/>${tree(11,11.4,.21)}${tree(4.600,12.700,.255)}${tree(89.500,11.600,.2)}${tree(95.500,12.600,.255)}</svg><div class="act beardie"><div class="lily">${BEARDIE}</div><div class="stray">${STRAY}</div></div><div class="act dogs"><div class="west">${WESTIE}</div><div class="pom">${POMSKY}</div><div class="toy">${TOY}</div></div><div class="act dragons"><div class="bilbo">${lizard(B_COL,false)}</div><div class="poppy">${lizard(P_COL,true)}</div><div class="roach">${ROACH}</div></div>`;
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

/* Santa and his sheep, then Lily the bearded collie chasing a stray sheep, then Archie and Violet
   chasing a red ball, then Bilbo and Poppy chasing a cockroach, then Santa again. The parade stops during a question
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
