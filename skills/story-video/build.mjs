// Prototype story-video generator (not yet a skill). Usage: node build.mjs <brief.json>
// Reads brief + brand, writes a HyperFrames project (index.html + compositions/*.html + assets/).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const briefPath = path.resolve(process.argv[2]);
const brief = JSON.parse(fs.readFileSync(briefPath, 'utf8'));
const here = path.dirname(fileURLToPath(import.meta.url));
const brand = JSON.parse(fs.readFileSync(path.join(here, 'brands', brief.brand + '.json'), 'utf8'));
const C = brand.colors;
const out = path.join(path.dirname(briefPath), 'video');
fs.mkdirSync(path.join(out, 'compositions'), { recursive: true });
fs.mkdirSync(path.join(out, 'assets', 'art'), { recursive: true });
fs.mkdirSync(path.join(out, 'assets', 'fonts'), { recursive: true });
fs.copyFileSync(brand.fontFile, path.join(out, 'assets', 'fonts', 'Heebo.ttf'));

const recolor = (s) => Object.entries(brand.svgRecolor || {}).reduce((a, [k, v]) => a.split(k).join(v), s);
// rel = file inside brand.assetsDir (recolored SVG), or 'abs:<full path>' for a brand's own logo/image (copied as is)
const art = (rel) => {
  if (rel.startsWith('abs:')) {
    const src = rel.slice(4), name = path.basename(src);
    fs.copyFileSync(src, path.join(out, 'assets', 'art', name));
    return 'assets/art/' + name;
  }
  const name = path.basename(rel);
  fs.writeFileSync(path.join(out, 'assets', 'art', name), recolor(fs.readFileSync(path.join(brand.assetsDir, rel), 'utf8')));
  return 'assets/art/' + name;
};

const fit = (t, w, max) => Math.min(max, Math.floor(w / (String(t).length * 0.56)));
const rnd = (seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

const FONT = `@font-face{font-family:'Heebo';src:url('assets/fonts/Heebo.ttf');font-weight:100 900;}`;
const BASE = `
#root{position:absolute;inset:0;overflow:hidden;font-family:'Heebo',sans-serif;direction:rtl;color:${C.ink};
--ink:${C.ink};--bg:${C.bg};--bg2:${C.bg2};--pri:${C.primary};--acc:${C.accent};--cream:${C.cream};}
#root *{box-sizing:border-box;margin:0;padding:0}
.bg{position:absolute;inset:0}
.rays{position:absolute;left:-960px;top:-540px;width:3000px;height:3000px}
.t{position:absolute;left:0;width:1080px;text-align:center;font-weight:900;line-height:1.02;text-wrap:balance}
.stk{position:absolute;left:90px;width:900px;text-align:center;font-weight:900;line-height:1.05;border:10px solid var(--ink);
border-radius:30px;box-shadow:0 14px 0 var(--ink);padding:26px 20px}
.wipe{position:absolute;left:-200px;top:-100px;width:1500px;height:2200px;background:var(--pri);z-index:50}
.star{position:absolute;width:90px;height:90px}
.card{position:absolute;left:100px;width:880px;background:#fff;border:10px solid var(--ink);border-radius:32px;box-shadow:0 14px 0 var(--ink);display:flex;align-items:center;gap:28px;padding:0 36px}
.card img{flex:none}
.card span{font-size:62px;font-weight:900;line-height:1.05;text-wrap:balance}
`;

const star = (id, x, y, color, s = 90) =>
  `<svg id="${id}" class="star" data-layout-allow-overflow style="left:${x}px;top:${y}px;width:${s}px;height:${s}px" viewBox="-50 -50 100 100"><path d="M0-46Q6-8 46 0Q6 8 0 46Q-6 8-46 0Q-6-8 0-46Z" fill="${color}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/></svg>`;

const rays = (id, c1, c2, dur, dir = 1) =>
  `<div class="rays" data-layout-ignore id="${id}" style="background:repeating-conic-gradient(from 0deg at 50% 50%,${c1} 0deg 7.5deg,${c2} 7.5deg 15deg)"></div>`;

function wrap(id, dur, css, body, js, { wipe = true } = {}) {
  return `<template>
<style>${FONT}${BASE}${css}</style>
<div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
${body}
${wipe && !IS_FIRST ? `<div class="wipe" id="${id}-wipe" data-layout-ignore></div>` : ''}
</div>
<script>
const tl = gsap.timeline({ paused: true });
const pop = (s, t, o = {}) => tl.fromTo(s, { scale: o.s0 ?? 0.2, opacity: 0, rotation: o.r0 ?? 0, y: o.y0 ?? 0 }, { scale: 1, opacity: 1, rotation: o.r ?? 0, y: 0, duration: o.d ?? 0.5, ease: o.e ?? 'back.out(2.2)' }, t);
const slam = (s, t, o = {}) => tl.fromTo(s, { scale: ${IS_FIRST ? 1.1 : 1.5}, opacity: ${IS_FIRST ? 1 : 0}, y: -40 }, { scale: 1, opacity: 1, y: 0, duration: 0.32, ease: 'power4.out' }, t);
${wipe && !IS_FIRST ? `tl.fromTo('#${id}-wipe', { xPercent: 0 }, { xPercent: 115, duration: 0.38, ease: 'power3.inOut' }, 0);` : ''}
${js}
window.__timelines['${id}'] = tl;
</script>
</template>`;
}

let IS_FIRST = false;
const scenes = [];
const S = brief.scenes;

// ---------- hook: customer message bubble at night ----------
function hook(s, id, d) {
  const r = rnd(7);
  let drops = '', dj = '';
  for (let i = 0; i < 26; i++) {
    const x = Math.round(r() * 1080), y = Math.round(r() * 1900), sz = 14 + Math.round(r() * 22);
    drops += `<div class="drop" data-layout-ignore id="${id}-d${i}" style="left:${x}px;top:${y - 2200}px;width:${sz}px;height:${sz}px"></div>`;
    dj += `tl.fromTo('#${id}-d${i}',{y:0},{y:2300,duration:${d},ease:'none'},0);`;
  }
  const css = `.night{background:linear-gradient(180deg,${C.bg} 0%,${C.bg2} 100%)}
.drop{position:absolute;border-radius:50%;background:rgba(255,255,255,.22)}
.bubble{position:absolute;left:100px;top:880px;width:880px;background:#fff;border:10px solid var(--ink);border-radius:40px;box-shadow:0 14px 0 var(--ink);padding:44px 44px 36px}
.bubble::after{content:'';position:absolute;right:70px;bottom:-46px;width:70px;height:70px;background:#fff;border-right:10px solid var(--ink);border-bottom:10px solid var(--ink);transform:rotate(45deg) skew(8deg,8deg);border-radius:0 0 18px 0}
.who{display:flex;align-items:center;gap:16px;font-size:40px;font-weight:700;color:#5a6b85;margin-bottom:18px}
.dot{width:26px;height:26px;border-radius:50%;background:#25c26e;border:5px solid var(--ink)}
.msg{font-size:72px;font-weight:900;line-height:1.05;white-space:nowrap}
.bell{position:absolute;left:60px;top:790px;width:190px;height:190px}`;
  const body = `<div class="bg night"></div>${drops}
<div class="t" id="${id}-l1" style="top:312px;font-size:${fit(s.top,980,124)}px;color:#fff">${s.top}</div>
<div class="stk" id="${id}-st" style="top:500px;background:${C.cream};font-size:${fit(s.sticker,800,190)}px;white-space:nowrap">${s.sticker}</div>
<div class="bubble" id="${id}-bub"><div class="who"><span class="dot"></span><span>${s.who}</span></div><div class="msg" style="font-size:${fit(s.msg, 780, 72)}px">${s.msg}</div></div>
<svg class="bell" id="${id}-bell" viewBox="-60 -60 120 120"><path d="M0-42C-22-42-30-24-30-4V16L-40 30H40L30 16V-4C30-24 22-42 0-42Z" fill="${C.accent}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-12 38Q0 52 12 38" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><circle cx="26" cy="-34" r="20" fill="${C.primary}" stroke="${C.ink}" stroke-width="6"/><text x="26" y="-26" text-anchor="middle" font-family="Heebo" font-weight="900" font-size="26" fill="${C.ink}">1</text></svg>`;
  const js = `slam('#${id}-l1',0.05);pop('#${id}-st',0.35,{r0:-12,r:-3});
pop('#${id}-bub',1.0,{s0:0.6,y0:160,r0:2,e:'back.out(1.6)'});
pop('#${id}-bell',1.35,{r0:-25,r:0});
tl.to('#${id}-bell',{rotation:14,duration:0.09,yoyo:true,repeat:7,ease:'sine.inOut',transformOrigin:'50% 15%'},1.9);
tl.to('#${id}-bub',{y:-8,duration:0.5,yoyo:true,repeat:3,ease:'sine.inOut'},1.8);`;
  return wrap(id, d, css, body, js, { wipe: false });
}

// ---------- clock: until morning ----------
function clock(s, id, d) {
  const ticks = Array.from({ length: 12 }, (_, i) => `<line x1="280" y1="40" x2="280" y2="${i % 3 ? 62 : 76}" stroke="${C.ink}" stroke-width="${i % 3 ? 8 : 12}" stroke-linecap="round" transform="rotate(${i * 30} 280 280)"/>`).join('');
  const css = `.sun{background:${C.accent}}
.clk{position:absolute;left:290px;top:760px;width:500px;height:500px}
.digi{position:absolute;left:0;width:1080px;text-align:center;font-size:96px;font-weight:900;top:1262px;color:var(--ink)}
.mad{position:absolute;left:660px;top:930px;width:380px;height:317px}`;
  const body = `<div class="bg sun"></div>${rays(id + '-r', 'rgba(255,255,255,.28)', 'rgba(255,255,255,0)', d)}
<div class="t" id="${id}-l1" style="top:312px;font-size:${fit(s.top,980,170)}px">${s.top}</div>
<div class="stk" id="${id}-st" style="top:500px;background:${C.bg};color:${C.accent};font-size:${fit(s.sticker,860,104)}px;left:70px;width:940px">${s.sticker}</div>
<svg class="clk" id="${id}-clk" viewBox="0 0 560 560"><circle cx="280" cy="280" r="262" fill="#fff" stroke="${C.ink}" stroke-width="16"/>${ticks}
<line id="${id}-hh" x1="280" y1="280" x2="280" y2="150" stroke="${C.ink}" stroke-width="20" stroke-linecap="round"/>
<line id="${id}-mh" x1="280" y1="280" x2="280" y2="86" stroke="${C.primary}" stroke-width="14" stroke-linecap="round"/><circle cx="280" cy="280" r="20" fill="${C.ink}"/></svg>
<img class="mad" id="${id}-mad" src="${art('moods/mood-frustrated.svg')}">
<div class="digi" id="${id}-d1">${s.from}</div><div class="digi" id="${id}-d2">${s.to}</div>`;
  const js = `slam('#${id}-l1',0.05);pop('#${id}-st',0.4,{r0:8,r:2});
tl.fromTo('#${id}-r',{rotation:0},{rotation:30,duration:${d},ease:'none'},0);
pop('#${id}-clk',0.8,{s0:0.4,r0:-20});
tl.fromTo('#${id}-mh',{rotation:282,svgOrigin:'280 280'},{rotation:1440,svgOrigin:'280 280',duration:2.2,ease:'power2.inOut'},1.2);
tl.fromTo('#${id}-hh',{rotation:353,svgOrigin:'280 280'},{rotation:599,svgOrigin:'280 280',duration:2.2,ease:'power2.inOut'},1.2);
tl.fromTo('#${id}-d1',{opacity:0,y:30},{opacity:1,y:0,duration:0.3},0.9);
tl.to('#${id}-d1',{opacity:0,duration:0.15},3.2);tl.fromTo('#${id}-d2',{opacity:0,scale:1.4},{opacity:1,scale:1,duration:0.3,ease:'back.out(2)'},3.3);
pop('#${id}-mad',2.4,{s0:0.3,r0:12,e:'back.out(2.5)'});
tl.to('#${id}-mad',{rotation:-5,duration:0.08,yoyo:true,repeat:5,ease:'sine.inOut'},3.0);`;
  return wrap(id, d, css, body, js);
}

// ---------- flow: 3 steps ----------
function flow(s, id, d) {
  const icons = s.steps.map((x) => art(x.icon));
  const ys = [670, 900, 1130];
  const css = `.fl{background:${C.bg2}}
.ar{position:absolute;left:500px;width:80px;height:60px}`;
  const cards = s.steps.map((x, i) => `<div class="card" id="${id}-c${i}" style="top:${ys[i]}px;height:190px"><img src="${icons[i]}" width="150" height="150"><span>${x.label}</span></div>`).join('');
  const arrows = [0, 1].map((i) => `<svg class="ar" id="${id}-a${i}" style="top:${ys[i] + 190}px" viewBox="0 0 80 60"><path d="M10 8L40 46L70 8" fill="none" stroke="${C.accent}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>`).join('');
  const body = `<div class="bg fl"></div>${rays(id + '-r', C.bg, C.bg2, d)}
<div class="t" id="${id}-l1" style="top:312px;font-size:${fit(s.top,980,112)}px;color:#fff">${s.top}</div>
<div class="stk" id="${id}-st" style="top:440px;background:${C.accent};font-size:${fit(s.sticker,860,96)}px;left:70px;width:940px;white-space:nowrap">${s.sticker}</div>
${cards}${arrows}${star(`${id}-s1`, 70, 1120, C.primary, 80)}${star(`${id}-s2`, 930, 640, C.accent, 70)}`;
  const js = `tl.fromTo('#${id}-r',{rotation:0},{rotation:-30,duration:${d},ease:'none'},0);
slam('#${id}-l1',0.4);pop('#${id}-st',0.7,{r0:6,r:-2});
${s.steps.map((_, i) => `tl.fromTo('#${id}-c${i}',{x:${i % 2 ? -900 : 900},opacity:0,rotation:${i % 2 ? -8 : 8}},{x:0,opacity:1,rotation:${i % 2 ? 1.5 : -1.5},duration:0.55,ease:'back.out(1.5)'},${1.5 + i * 1.3});`).join('\n')}
${[0, 1].map((i) => `pop('#${id}-a${i}',${2.1 + i * 1.3},{s0:0.2,e:'back.out(3)'});`).join('\n')}
tl.to('#${id}-c1',{scale:1.06,duration:0.18,yoyo:true,repeat:3,ease:'sine.inOut'},3.1);
pop('#${id}-s1',3.4,{s0:0,r0:90});pop('#${id}-s2',3.7,{s0:0,r0:-90});`;
  return wrap(id, d, css, body, js);
}

// ---------- checks ----------
function checks(s, id, d) {
  const ys = [650, 880, 1110];
  const css = `.ck{background:${C.primary}}`;
  const cards = s.items.map((x, i) => `<div class="card" id="${id}-c${i}" style="top:${ys[i]}px;height:170px"><svg width="110" height="110" viewBox="0 0 110 110" style="flex:none"><circle cx="55" cy="55" r="48" fill="${C.accent}" stroke="${C.ink}" stroke-width="9"/><path id="${id}-p${i}" d="M30 58L48 76L82 36" fill="none" stroke="${C.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="90" stroke-dashoffset="90"/></svg><span>${x}</span></div>`).join('');
  const body = `<div class="bg ck"></div>${rays(id + '-r', 'rgba(0,0,0,.10)', 'rgba(0,0,0,0)', d)}
<div class="t" id="${id}-l1" style="top:312px;font-size:${fit(s.top,980,128)}px;color:${C.ink}">${s.top}</div>
<div class="stk" id="${id}-st" style="top:440px;background:${C.bg};color:#fff;font-size:${fit(s.sticker,740,116)}px;left:130px;width:820px">${s.sticker}</div>
${cards}${star(`${id}-s1`, 60, 560, C.accent, 90)}${star(`${id}-s2`, 930, 1260, C.cream, 80)}`;
  const js = `tl.fromTo('#${id}-r',{rotation:0},{rotation:30,duration:${d},ease:'none'},0);
slam('#${id}-l1',0.4);pop('#${id}-st',0.65,{r0:-8,r:2});
${s.items.map((_, i) => `tl.fromTo('#${id}-c${i}',{x:900,opacity:0},{x:0,opacity:1,duration:0.5,ease:'back.out(1.6)'},${1.2 + i * 0.85});tl.to('#${id}-p${i}',{strokeDashoffset:0,duration:0.3,ease:'power2.out'},${1.55 + i * 0.85});`).join('\n')}
pop('#${id}-s1',0.9,{s0:0,r0:90});pop('#${id}-s2',2.6,{s0:0,r0:-90});`;
  return wrap(id, d, css, body, js);
}

// ---------- logo ----------
function logo(s, id, d) {
  const badge = art(brand.logo ? 'abs:' + brand.logo : 'head/head-badge.svg');
  const css = `.lg{background:${C.cream}}
.tile{position:absolute;left:280px;top:430px;width:520px;height:520px;background:${C.bg};border:12px solid var(--ink);border-radius:90px;box-shadow:0 22px 0 var(--ink);display:flex;align-items:center;justify-content:center}`;
  const body = `<div class="bg lg"></div>${rays(id + '-r', 'rgba(255,110,0,.30)', 'rgba(255,110,0,.08)', d)}
<div class="tile" id="${id}-tile"><img src="${badge}" width="400" height="400"></div>
<div class="stk" id="${id}-st" style="top:1030px;background:${C.bg};color:#fff;font-size:118px;left:100px;width:880px">${s.name}</div>
<div class="stk" id="${id}-tg" style="top:1215px;background:${C.primary};color:${C.ink};font-size:54px;left:100px;width:880px;padding:18px 20px;white-space:nowrap">${s.tagline}</div>
${star(`${id}-s1`, 90, 420, C.primary, 110)}${star(`${id}-s2`, 880, 380, C.accent, 100)}${star(`${id}-s3`, 900, 1000, C.primary, 80)}${star(`${id}-s4`, 70, 1010, C.bg2, 80)}`;
  const js = `tl.fromTo('#${id}-r',{rotation:0},{rotation:30,duration:${d},ease:'none'},0);
pop('#${id}-tile',0.35,{s0:0.1,r0:-40,r:-6,e:'back.out(1.8)'});
pop('#${id}-st',1.0,{r0:6,r:-2});pop('#${id}-tg',1.5,{r0:-6,r:1.5});
['s1','s2','s3','s4'].forEach((k,i)=>pop('#${id}-'+k,0.8+i*0.18,{s0:0,r0:90}));
tl.to('#${id}-tile',{rotation:-2,duration:0.5,yoyo:true,repeat:3,ease:'sine.inOut'},2.2);`;
  return wrap(id, d, css, body, js);
}

// ---------- cta ----------
function cta(s, id, d) {
  const chips = s.chips.concat(s.chips).map((c, i) => `<span class="chip">${c}</span>`).join('');
  const css = `.cb{background:${C.bg}}
.btn{position:absolute;left:100px;top:760px;width:880px;height:190px;background:${C.primary};border:10px solid var(--ink);border-radius:100px;box-shadow:0 16px 0 var(--ink);display:flex;align-items:center;justify-content:center;gap:26px;color:${C.ink};font-size:84px;font-weight:900}
.mq{position:absolute;left:0;top:1240px;height:100px;display:flex;gap:24px;width:max-content}
.chip{display:inline-block;background:${C.cream};border:7px solid var(--ink);border-radius:60px;padding:8px 40px;font-size:54px;font-weight:900;white-space:nowrap}
.ph{position:absolute;left:0;width:1080px;text-align:center;top:1010px;font-size:96px;font-weight:900;color:${C.accent};direction:ltr}`;
  const body = `<div class="bg cb"></div>${rays(id + '-r', C.bg2, C.bg, d)}
<div class="t" id="${id}-l1" style="top:312px;font-size:${fit(s.top,980,150)}px;color:#fff">${s.top}</div>
<div class="stk" id="${id}-st" style="top:470px;background:${C.accent};font-size:${fit(s.sticker,600,150)}px;left:200px;width:680px">${s.sticker}</div>
<div class="btn" id="${id}-btn"><svg width="100" height="100" viewBox="0 0 100 100"><path d="M50 8C27 8 10 25 10 47c0 8 2 14 6 20L10 92l26-7c4 2 9 3 14 3 23 0 40-17 40-40S73 8 50 8Z" fill="#fff" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/></svg><span>${s.button}</span></div>
<div class="ph" id="${id}-ph">${s.phone}</div>
<div class="mq" data-layout-ignore id="${id}-mq">${chips}</div>`;
  const js = `tl.fromTo('#${id}-r',{rotation:0},{rotation:-30,duration:${d},ease:'none'},0);
slam('#${id}-l1',0.4);pop('#${id}-st',0.7,{r0:-10,r:-3});
pop('#${id}-btn',1.4,{s0:0.3,e:'back.out(2)'});
tl.to('#${id}-btn',{scale:1.05,duration:0.28,yoyo:true,repeat:7,ease:'sine.inOut'},2.1);
tl.fromTo('#${id}-ph',{opacity:0,y:40},{opacity:1,y:0,duration:0.4},2.0);
tl.fromTo('#${id}-mq',{x:-1000},{x:0,duration:${d},ease:'none'},0);`;
  return wrap(id, d, css, body, js);
}

// ---------- mascot: big pose/mood + headline ----------
function mascot(s, id, d) {
  const bgc = { accent: C.accent, primary: C.primary, bg2: C.bg2, cream: C.cream }[s.bg || 'accent'];
  const dark = ['bg2'].includes(s.bg || 'accent');
  const wide = (s.art || '').includes('moods/');
  const css = `.mb{background:${bgc}}.mas{position:absolute;left:190px;top:${wide ? 720 : 700}px;width:700px;height:${wide ? 583 : 615}px}`;
  const body = `<div class="bg mb"></div>${rays(id + '-r', 'rgba(255,255,255,.25)', 'rgba(255,255,255,0)', d)}
<div class="t" id="${id}-l1" style="top:312px;font-size:${fit(s.top,980,140)}px;color:${dark ? '#fff' : C.ink}">${s.top}</div>
<div class="stk" id="${id}-st" style="top:500px;background:${dark ? C.accent : C.bg};color:${dark ? C.ink : '#fff'};font-size:${fit(s.sticker,820,100)}px;left:90px;width:900px;white-space:nowrap">${s.sticker}</div>
<img class="mas" id="${id}-m" src="${art(s.art)}">${star(`${id}-s1`, 90, 760, C.cream, 90)}${star(`${id}-s2`, 900, 1180, C.primary, 80)}`;
  const js = `tl.fromTo('#${id}-r',{rotation:0},{rotation:30,duration:${d},ease:'none'},0);
slam('#${id}-l1',0.4);pop('#${id}-st',0.7,{r0:-8,r:-2});
pop('#${id}-m',1.2,{s0:0.2,r0:-10,e:'back.out(2)'});
tl.to('#${id}-m',{rotation:4,y:-14,duration:0.45,yoyo:true,repeat:4,ease:'sine.inOut'},1.9);
pop('#${id}-s1',1.5,{s0:0,r0:90});pop('#${id}-s2',1.8,{s0:0,r0:-90});`;
  return wrap(id, d, css, body, js);
}

// ---------- chaos: messy cards dropping in ----------
function chaos(s, id, d) {
  const slots = [{ x: 90, y: 700, r: -8 }, { x: 520, y: 770, r: 6 }, { x: 110, y: 920, r: 5 }, { x: 540, y: 1030, r: -7 }, { x: 290, y: 1150, r: 3 }];
  const fills = [C.cream, '#fff', C.accent, '#fff', C.cream];
  const css = `.cx{background:${C.bg}}.nt{position:absolute;width:450px;height:130px;border:9px solid var(--ink);border-radius:26px;box-shadow:0 11px 0 var(--ink);display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:900;white-space:nowrap}`;
  const notes = s.cards.slice(0, 5).map((c, i) => `<div class="nt" id="${id}-n${i}" style="left:${slots[i].x}px;top:${slots[i].y}px;background:${fills[i]}">${c}</div>`).join('');
  const body = `<div class="bg cx"></div>${rays(id + '-r', C.bg2, C.bg, d)}
<div class="t" id="${id}-l1" style="top:312px;font-size:${fit(s.top,980,132)}px;color:#fff">${s.top}</div>
<div class="stk" id="${id}-st" style="top:490px;background:${C.accent};font-size:${fit(s.sticker,820,100)}px;left:90px;width:900px;white-space:nowrap">${s.sticker}</div>${notes}`;
  const js = `tl.fromTo('#${id}-r',{rotation:0},{rotation:-30,duration:${d},ease:'none'},0);
slam('#${id}-l1',0.05);pop('#${id}-st',0.35,{r0:6,r:-2});
${s.cards.slice(0, 5).map((_, i) => `tl.fromTo('#${id}-n${i}',{y:-1300,rotation:${slots[i].r * 4},opacity:1},{y:0,rotation:${slots[i].r},duration:0.55,ease:'bounce.out'},${0.9 + i * 0.32});`).join('\n')}
${s.cards.slice(0, 5).map((_, i) => `tl.to('#${id}-n${i}',{x:${i % 2 ? 8 : -8},duration:0.07,yoyo:true,repeat:5,ease:'sine.inOut'},${2.7 + i * 0.05});`).join('\n')}`;
  return wrap(id, d, css, body, js, { wipe: !!s.wipe });
}

// ---------- bars: growing chart ----------
function bars(s, id, d) {
  const cols = [C.accent, C.primary, '#fff'];
  const hs = [260, 400, 540];
  const css = `.br{background:${C.bg2}}.bar{position:absolute;width:250px;bottom:${1920 - 1290}px;border:10px solid var(--ink);border-radius:26px 26px 0 0;box-shadow:0 12px 0 var(--ink)}.bl{position:absolute;width:300px;text-align:center;top:1318px;font-size:54px;font-weight:900;color:#fff}`;
  const xs = [660, 360, 60];
  const bs = s.bars.slice(0, 3).map((b, i) => `<div class="bar" id="${id}-b${i}" style="left:${xs[i] + 25}px;height:${hs[i]}px;background:${cols[i]};transform-origin:50% 100%"></div><div class="bl" id="${id}-t${i}" style="left:${xs[i]}px">${b}</div>`).join('');
  const body = `<div class="bg br"></div>${rays(id + '-r', C.bg, C.bg2, d)}
<div class="t" id="${id}-l1" style="top:312px;font-size:${fit(s.top,980,128)}px;color:#fff">${s.top}</div>
<div class="stk" id="${id}-st" style="top:490px;background:${C.accent};font-size:${fit(s.sticker,820,100)}px;left:90px;width:900px;white-space:nowrap">${s.sticker}</div>${bs}`;
  const js = `tl.fromTo('#${id}-r',{rotation:0},{rotation:-30,duration:${d},ease:'none'},0);
slam('#${id}-l1',0.4);pop('#${id}-st',0.7,{r0:6,r:-2});
${s.bars.slice(0, 3).map((_, i) => `tl.fromTo('#${id}-b${i}',{scaleY:0},{scaleY:1,duration:0.7,ease:'back.out(1.4)'},${1.3 + i * 0.5});pop('#${id}-t${i}',${1.6 + i * 0.5},{s0:0.5,e:'back.out(2)'});`).join('\n')}`;
  return wrap(id, d, css, body, js);
}

// ---------- tool: tool card with free/open-source badges ----------
function tool(s, id, d) {
  const css = `.tb{background:${C.bg2}}
.tc{position:absolute;left:100px;top:600px;width:880px;height:430px;background:#fff;border:10px solid var(--ink);border-radius:40px;box-shadow:0 16px 0 var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:0 30px}
.tn{direction:ltr;font-weight:900;line-height:1;white-space:nowrap}
.td{font-size:64px;font-weight:900;text-align:center;line-height:1.08;text-wrap:balance}
.tg{position:absolute;left:0;width:1080px;display:flex;justify-content:center;gap:26px;top:1090px}
.bd{border:8px solid var(--ink);border-radius:50px;box-shadow:0 9px 0 var(--ink);padding:10px 38px;font-size:60px;font-weight:900;white-space:nowrap}
.ts{position:absolute;left:0;width:1080px;text-align:center;top:1250px;font-size:58px;font-weight:900;color:#fff}`;
  const bd = s.badges.map((b, i) => `<span class="bd" id="${id}-b${i}" style="background:${i ? C.primary : C.accent};color:${C.ink}">${b}</span>`).join('');
  const body = `<div class="bg tb"></div>${rays(id + '-r', C.bg, C.bg2, d)}
<div class="t" id="${id}-l1" style="top:312px;font-size:${fit(s.top, 980, 128)}px;color:#fff">${s.top}</div>
<div class="stk" id="${id}-st" style="top:450px;background:${C.accent};font-size:${fit(s.sticker, 800, 96)}px;left:130px;width:820px;white-space:nowrap;padding:14px 20px">${s.sticker}</div>
<div class="tc" id="${id}-card"><div class="tn" style="font-size:${Math.min(118, Math.floor(760 / (s.name.length * 0.62)))}px;color:${C.bg}">${s.name}</div><div class="td">${s.desc}</div></div>
<div class="tg">${bd}</div><div class="ts" id="${id}-sub">${s.sub}</div>${star(`${id}-s1`, 70, 560, C.accent, 90)}${star(`${id}-s2`, 920, 1000, C.primary, 80)}`;
  const js = `tl.fromTo('#${id}-r',{rotation:0},{rotation:-30,duration:${d},ease:'none'},0);
slam('#${id}-l1',0.4);pop('#${id}-st',0.65,{r0:-6,r:-2});
pop('#${id}-card',1.0,{s0:0.5,y0:200,r0:4,e:'back.out(1.6)'});
${s.badges.map((_, i) => `pop('#${id}-b${i}',${1.9 + i * 0.35},{s0:0.2,r0:${i ? 8 : -8},r:${i ? 2 : -2}});`).join('\n')}
tl.fromTo('#${id}-sub',{opacity:0,y:30},{opacity:1,y:0,duration:0.4},2.7);
pop('#${id}-s1',1.4,{s0:0,r0:90});pop('#${id}-s2',2.1,{s0:0,r0:-90});`;
  return wrap(id, d, css, body, js);
}

// ---------- term: terminal window typing commands ----------
function term(s, id, d) {
  const lh = 66;
  const css = `.tm{background:${C.bg}}
.win{position:absolute;left:70px;top:640px;width:940px;background:#0b1220;border:10px solid var(--ink);border-radius:34px;box-shadow:0 16px 0 var(--ink);overflow:hidden}
.bar{height:76px;background:${C.cream};border-bottom:10px solid var(--ink);display:flex;align-items:center;gap:16px;padding:0 28px;direction:ltr}
.dt{width:26px;height:26px;border-radius:50%;border:5px solid var(--ink)}
.cd{padding:34px 36px 40px;direction:ltr;text-align:left;font-family:'JetBrains Mono',monospace;font-weight:700;font-size:40px;line-height:${lh}px;color:#e8eefc}
.ln{display:block;white-space:pre;overflow:hidden;width:0;height:${lh}px}
.ln.o{color:${C.accent}}.ln.c{color:#fff}`;
  const lines = s.lines.map((l, i) => `<span class="ln ${l.k === 'o' ? 'o' : 'c'}" id="${id}-ln${i}" data-w="${l.t.length}">${l.t.replace(/</g, '&lt;')}</span>`).join('');
  const body = `<div class="bg tm"></div>${rays(id + '-r', C.bg2, C.bg, d)}
<div class="t" id="${id}-l1" style="top:312px;font-size:${fit(s.top, 980, 128)}px;color:#fff">${s.top}</div>
<div class="stk" id="${id}-st" style="top:450px;background:${C.accent};font-size:${fit(s.sticker, 800, 96)}px;left:130px;width:820px;white-space:nowrap;padding:14px 20px">${s.sticker}</div>
<div class="win" id="${id}-win"><div class="bar"><span class="dt" style="background:${C.primary}"></span><span class="dt" style="background:${C.accent}"></span><span class="dt" style="background:#fff"></span></div><div class="cd">${lines}</div></div>`;
  let t = 1.6;
  const typ = s.lines.map((l, i) => {
    const dur = l.k === 'o' ? 0.3 : Math.max(0.4, l.t.length * 0.035);
    const js = `tl.fromTo('#${id}-ln${i}',{width:0},{width:${Math.ceil(l.t.length * 24) + 8},duration:${dur.toFixed(2)},ease:'steps(${l.t.length})'},${t.toFixed(2)});`;
    t += dur + 0.4;
    return js;
  }).join('\n');
  const js = `tl.fromTo('#${id}-r',{rotation:0},{rotation:-30,duration:${d},ease:'none'},0);
slam('#${id}-l1',0.4);pop('#${id}-st',0.65,{r0:6,r:-2});
pop('#${id}-win',1.0,{s0:0.6,y0:150,r0:-2,e:'back.out(1.5)'});
${typ}`;
  return wrap(id, d, css, body, js);
}

const types = { hook, clock, flow, checks, logo, cta, mascot, chaos, bars, tool, term };
let t = 0;
const hosts = [];
S.forEach((s, i) => {
  const id = `s${i + 1}`;
  IS_FIRST = i === 0;
  const html = types[s.type](s, id, s.dur);
  fs.writeFileSync(path.join(out, 'compositions', id + '.html'), html);
  hosts.push(`<div id="${id}" class="clip" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${t.toFixed(2)}" data-duration="${s.dur}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`);
  t += s.dur;
});

const audio = brief.voice ? `<audio id="voice" class="clip" src="${brief.voice}" data-start="0" data-duration="${t.toFixed(2)}" data-track-index="3" data-volume="1"></audio>` : '';
fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html>
<html lang="he" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>*{margin:0;padding:0}html,body{width:1080px;height:1920px;overflow:hidden;background:${C.bg}}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="${t.toFixed(2)}" data-width="1080" data-height="1920">
${hosts.join('\n')}
${audio}
</div><script>const tl=gsap.timeline({paused:true});window.__timelines["main"]=tl;</script></body></html>`);
fs.writeFileSync(path.join(out, 'hyperframes.json'), fs.existsSync(path.join(out, 'hyperframes.json')) ? fs.readFileSync(path.join(out, 'hyperframes.json')) : '{}');
console.log('built', out, 'total', t.toFixed(2) + 's');
