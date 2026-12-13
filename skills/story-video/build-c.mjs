// Template C: cinematic glass + moving camera ("הצעת מחיר שיוצאת לבד"). Usage: node build-c.mjs <brief.json>
// Brief: {brand, slug, dur, headline[2], labels[5], name, tagline, button, phone, chat{in,out,file,fileSub}, items[3], cols[3], booked, approved}
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const briefPath = path.resolve(process.argv[2]);
const brief = JSON.parse(fs.readFileSync(briefPath, 'utf8'));
const here = path.dirname(fileURLToPath(import.meta.url));
const brand = JSON.parse(fs.readFileSync(path.join(here, 'brands', brief.brand + '.json'), 'utf8'));
const C = brand.colors;
const D = brief.dur || 27;
const out = path.join(path.dirname(briefPath), 'video');
for (const d of ['compositions', 'assets/art', 'assets/fonts']) fs.mkdirSync(path.join(out, d), { recursive: true });
fs.copyFileSync(brand.fontFile, path.join(out, 'assets', 'fonts', 'Heebo.ttf'));
const recolor = (s) => Object.entries(brand.svgRecolor || {}).reduce((a, [k, v]) => a.split(k).join(v), s);
const art = (rel) => {
  if (rel.startsWith('abs:')) { const src = rel.slice(4), n = path.basename(src); fs.copyFileSync(src, path.join(out, 'assets/art', n)); return 'assets/art/' + n; }
  const n = path.basename(rel);
  fs.writeFileSync(path.join(out, 'assets/art', n), recolor(fs.readFileSync(path.join(brand.assetsDir, rel), 'utf8')));
  return 'assets/art/' + n;
};
const badge = art(brand.logo ? 'abs:' + brand.logo : 'head/head-badge.svg');
const cal = art('elements/el-calendar.svg');
const L = brief.labels, H = brief.headline;
const ch = Object.assign({ in: 'היי, אשמח להצעת מחיר', out: 'היי! הצעת המחיר שלך מוכנה ובדרך אליך', file: 'הצעת-מחיר.pdf', fileSub: 'מוכנה לחתימה' }, brief.chat || {});
const items = brief.items || ['ייעוץ ראשוני', 'הטמעה והתאמה', 'תמיכה ועדכונים'];
const cols = brief.cols || ['ליד חדש', 'הצעה נשלחה', 'אושר'];

let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const parts = Array.from({ length: 26 }, (_, i) => {
  const s = 6 + Math.round(rnd() * 12), c = [C.accent, C.primary, C.cream][i % 3];
  return `<div class="pt" id="pt${i}" style="left:${Math.round(rnd() * 1060)}px;top:${Math.round(300 + rnd() * 1500)}px;width:${s}px;height:${s}px;background:${c};opacity:${(0.25 + rnd() * 0.45).toFixed(2)}"></div>`;
}).join('');
const conf = Array.from({ length: 18 }, (_, i) => {
  const a = (i / 18) * Math.PI * 2 + rnd() * 0.3, r = 240 + rnd() * 200;
  return { id: `cf${i}`, x: Math.round(Math.cos(a) * r), y: Math.round(Math.sin(a) * r), c: [C.primary, C.accent, C.cream][i % 3], s: 14 + Math.round(rnd() * 14) };
});
const confHtml = conf.map(c => `<div class="cf" id="${c.id}" style="width:${c.s}px;height:${c.s}px;background:${c.c};border-radius:${c.s % 2 ? '50%' : '5px'}"></div>`).join('');
const sk = (w, extra = '') => `<div class="sk" style="width:${w}px;${extra}"></div>`;
const word = (id, t, color, size) => `<div class="wm"><span class="wd" id="${id}" style="color:${color};font-size:${size}px">${t}</span></div>`;
const wordsOf = (s, pre, color, size) => s.split(' ').map((w, i) => word(`${pre}${i}`, w, color, size)).join('');
const nameWords = brief.name.split(' ');
const tick = (id, left, col) => `<svg class="tick" id="${id}" style="left:${left}px" viewBox="0 0 44 30"><path d="M4 16L14 26L${id === 't2' ? 40 : 28} ${id === 't2' ? 4 : 6}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const T = [3.6, 6.4, 8.2, 10.3, 16.2];
const labHtml = L.map((t, i) => `<div class="lab" id="lb${i}"><span class="num">${i + 1}</span><span class="lt">${t}</span></div>`).join('');

const html = `<template>
<style>@font-face{font-family:'Heebo';src:url('assets/fonts/Heebo.ttf');font-weight:100 900;}
#root{position:absolute;inset:0;overflow:hidden;font-family:'Heebo',sans-serif;direction:rtl;color:${C.cream};
background:radial-gradient(120% 80% at 50% 0%,${C.bg2} 0%,${C.bg} 55%,${C.ink} 100%)}
#root *{box-sizing:border-box;margin:0;padding:0}
.abs{position:absolute}
.blob{position:absolute;width:1000px;height:1000px;border-radius:50%}
.pt{position:absolute;border-radius:50%}
#grid{position:absolute;inset:0;background-image:radial-gradient(rgba(255,244,220,.10) 2px,transparent 2px);background-size:60px 60px}
#vig{position:absolute;inset:0;background:radial-gradient(90% 70% at 50% 45%,transparent 55%,rgba(0,18,41,.65) 100%);pointer-events:none}
#cam{position:absolute;inset:0}
.hrow{position:absolute;left:0;width:1080px;display:flex;justify-content:center;gap:40px;direction:rtl}
.wm{height:210px;overflow:hidden;display:block}
.wd{display:block;font-weight:900;line-height:210px;white-space:nowrap}
#ul{position:absolute;left:250px;top:770px;width:580px;height:40px}
#lab{position:absolute;left:0;top:296px;width:1080px;height:84px}
.lab{position:absolute;left:0;top:0;width:1080px;height:84px;display:flex;justify-content:center;align-items:center;gap:22px;direction:rtl}
.num{width:64px;height:64px;border-radius:50%;background:${C.accent};color:${C.ink};font-size:40px;font-weight:900;text-align:center;line-height:64px}
.lt{font-size:56px;font-weight:900;color:${C.cream};white-space:nowrap}
#phone{left:290px;top:420px;width:500px;height:880px;border-radius:78px;background:linear-gradient(160deg,#1c2f4d,${C.ink});border:3px solid rgba(255,244,220,.5);box-shadow:0 50px 110px rgba(0,10,30,.7),0 0 0 10px rgba(255,244,220,.07),inset 0 0 0 3px rgba(255,255,255,.08)}
#scr{position:absolute;inset:14px;border-radius:64px;background:linear-gradient(180deg,#0e2a4f,#0a1e3a);overflow:hidden}
#hd{position:absolute;left:0;top:0;width:100%;height:132px;background:${C.bg};border-bottom:2px solid rgba(255,244,220,.12)}
#hd img{position:absolute;right:22px;top:26px;width:80px;height:80px;border-radius:50%;background:${C.cream}}
#hn{position:absolute;right:116px;top:30px;font-size:38px;font-weight:900;color:${C.cream};white-space:nowrap}
#hs{position:absolute;right:136px;top:76px;font-size:28px;font-weight:600;color:${C.accent}}
#hs i{position:absolute;right:-26px;top:12px;width:14px;height:14px;border-radius:50%;background:#37d67a}
.msg{position:absolute;font-size:32px;font-weight:700;line-height:44px;padding:18px 24px;color:${C.ink}}
.min{left:20px;top:170px;width:420px;height:84px;white-space:nowrap;background:${C.cream};border-radius:30px 30px 30px 8px}
.mout{right:20px;background:${C.primary};border-radius:30px 30px 8px 30px}
#m2{top:296px;width:400px;height:128px}
#typ{right:20px;top:296px;width:130px;height:72px;background:rgba(255,244,220,.16);border-radius:30px 30px 8px 30px}
.dot{position:absolute;top:29px;width:14px;height:14px;border-radius:50%;background:${C.cream}}
#fc{right:20px;top:452px;width:430px;height:176px;background:${C.cream};border-radius:30px 30px 8px 30px;box-shadow:0 12px 30px rgba(0,10,30,.35)}
#pdf{position:absolute;right:22px;top:24px;width:76px;height:96px;border-radius:14px;background:${C.primary};color:${C.ink};font-size:28px;font-weight:900;text-align:center;line-height:100px}
#fn{position:absolute;right:116px;top:22px;font-size:32px;font-weight:900;color:${C.ink};white-space:nowrap}
#fs{position:absolute;right:116px;top:66px;font-size:28px;font-weight:600;color:${C.bg2};white-space:nowrap}
#fbar{position:absolute;left:22px;right:22px;top:140px;height:12px;border-radius:6px;background:rgba(0,33,69,.18);overflow:hidden}
#ffill{position:absolute;inset:0;background:${C.primary};border-radius:6px}
.tick{position:absolute;top:116px;width:44px;height:30px}
#glare{position:absolute;top:-80px;left:-300px;width:160px;height:1100px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);transform:rotate(14deg);pointer-events:none}
#tap{opacity:0;position:absolute;left:480px;top:940px;width:90px;height:90px;border-radius:50%;border:8px solid ${C.accent};opacity:0}
#doc{left:220px;top:400px;width:640px;height:820px;background:${C.cream};border-radius:40px;box-shadow:0 50px 100px rgba(0,10,30,.6),0 0 0 3px rgba(255,244,220,.5);overflow:hidden;opacity:0}
#dh{position:absolute;left:0;top:0;width:100%;height:132px;background:${C.bg}}
#dh img{position:absolute;right:30px;top:18px;width:96px;height:96px}
#dh b{position:absolute;right:146px;top:36px;font-size:54px;font-weight:900;color:${C.cream}}
.dl{position:absolute;right:40px;font-size:32px;font-weight:700;color:${C.bg2}}
.sk{position:absolute;height:22px;top:9px;border-radius:11px;background:rgba(0,33,69,.22)}
.rw{position:absolute;left:40px;width:560px;height:70px;border-bottom:3px solid rgba(0,33,69,.14)}
.rw span{position:absolute;right:0;top:12px;font-size:36px;font-weight:800;color:${C.ink};white-space:nowrap}
.rw .sk{left:0;top:24px;background:rgba(255,110,0,.5)}
#tot{position:absolute;left:40px;top:540px;width:560px;height:96px;border-radius:26px;background:${C.primary};color:${C.ink};font-size:44px;font-weight:900;line-height:96px;padding:0 28px}
#tot .sk{left:28px;top:36px;width:150px;background:rgba(0,18,41,.4)}
#sigl{position:absolute;right:50px;top:760px;width:300px;height:5px;border-radius:3px;background:${C.ink}}
#sigt{position:absolute;right:50px;top:664px;font-size:30px;font-weight:700;color:${C.bg2}}
#sig{position:absolute;right:50px;top:660px;width:290px;height:120px}
#stamp{left:70px;top:630px;width:190px;height:190px;border-radius:50%;border:12px solid ${C.primary};color:${C.primary};font-size:76px;font-weight:900;text-align:center;line-height:166px;background:rgba(255,244,220,.92);opacity:0}
.cf{position:absolute;left:370px;top:1130px;opacity:0}
.wv{position:absolute;left:270px;top:1030px;width:200px;height:200px;border-radius:50%;border:8px solid ${C.accent};opacity:0}
#board{left:50px;top:470px;width:980px;height:700px;border-radius:50px;background:rgba(255,244,220,.09);border:3px solid rgba(255,244,220,.38);box-shadow:0 40px 90px rgba(0,10,30,.5);opacity:0}
.col{position:absolute;top:570px;width:290px;height:540px;border-radius:30px;background:rgba(0,18,41,.4);opacity:0}
.col b{position:absolute;left:0;top:18px;width:100%;text-align:center;font-size:36px;font-weight:900;color:${C.accent}}
.gc{position:absolute;left:20px;width:250px;height:100px;border-radius:20px;background:rgba(255,244,220,.15)}
.gc .sk{right:22px;top:30px;height:18px;background:rgba(255,244,220,.35)}
.gc .sk.s{top:58px;height:14px;opacity:.6}
#lead{left:710px;top:640px;width:250px;height:110px;border-radius:22px;background:${C.cream};box-shadow:0 18px 40px rgba(0,10,30,.5);opacity:0}
#lead b{position:absolute;right:20px;top:14px;font-size:32px;font-weight:900;color:${C.ink}}
#lead .sk{right:20px;top:64px;height:18px;width:120px;background:rgba(255,110,0,.6)}
#glow{left:690px;top:620px;width:290px;height:150px;border-radius:30px;background:radial-gradient(circle,${C.accent} 0%,transparent 70%);opacity:0}
#toast{left:130px;top:1200px;width:820px;height:118px;border-radius:59px;background:${C.accent};color:${C.ink};font-size:54px;font-weight:900;line-height:118px;padding-right:150px;box-shadow:0 24px 50px rgba(0,10,30,.5);opacity:0}
#toast img{position:absolute;right:26px;top:16px;width:84px;height:84px}
#end{position:absolute;inset:0}
#rays{position:absolute;left:-160px;top:90px;width:1400px;height:1400px;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(255,206,38,.20) 0deg 9deg,transparent 9deg 24deg);-webkit-mask-image:radial-gradient(circle,#000 8%,transparent 62%);mask-image:radial-gradient(circle,#000 8%,transparent 62%);opacity:0}
#bdg{left:350px;top:380px;width:380px;height:380px;opacity:0}
#nmr{position:absolute;left:0;top:800px;width:1080px;display:flex;justify-content:center;gap:34px;direction:rtl}
#tg{position:absolute;left:0;top:1000px;width:1080px;text-align:center;font-size:58px;font-weight:700;color:${C.accent}}
#cta{left:140px;top:1100px;width:800px;height:140px;border-radius:70px;background:${C.primary};color:${C.ink};font-size:66px;font-weight:900;text-align:center;line-height:140px;overflow:hidden;box-shadow:0 18px 50px rgba(255,110,0,.45)}
#csh{position:absolute;top:0;left:-300px;width:160px;height:140px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.7),transparent)}
#ph{position:absolute;left:0;top:1274px;width:1080px;text-align:center;font-size:58px;font-weight:800;color:${C.cream}}
</style>
<div id="root" data-composition-id="c" data-start="0" data-duration="${D}" data-width="1080" data-height="1920">
<div class="blob" id="bl1" style="left:-420px;top:-200px;background:radial-gradient(circle,${C.primary} 0%,transparent 66%);opacity:.32"></div>
<div class="blob" id="bl2" style="left:380px;top:700px;background:radial-gradient(circle,${C.bg2} 0%,transparent 66%);opacity:.9"></div>
<div class="blob" id="bl3" style="left:-300px;top:1100px;width:800px;height:800px;background:radial-gradient(circle,${C.accent} 0%,transparent 66%);opacity:.18"></div>
<div id="grid"></div>
${parts}
<div id="cam">
 <div class="hrow" style="top:430px">${wordsOf(H[0], 'a', C.cream, 190)}</div>
 <div class="hrow" style="top:660px">${wordsOf(H[1], 'b', C.accent, 190)}</div>

 <div id="lab">${labHtml}</div>

 <div class="abs" id="phone"><div id="scr">
  <div id="hd"><img src="${badge}"><div id="hn">${brief.name}</div><div id="hs">${brief.online || 'מחובר'}<i></i></div></div>
  <div class="msg min" id="m1">${ch.in}</div>
  <div class="msg" id="typ"><span class="dot" style="left:30px" id="d1"></span><span class="dot" style="left:58px" id="d2"></span><span class="dot" style="left:86px" id="d3"></span></div>
  <div class="msg mout" id="m2">${ch.out}</div>
  <div class="msg" id="fc"><div id="pdf">PDF</div><div id="fn">${ch.file}</div><div id="fs">${ch.fileSub}</div><div id="fbar"><div id="ffill"></div></div>${tick('t1', 24, '#7C8794')}${tick('t2', 46, C.bg2)}</div>
 </div><div id="glare"></div></div>
 <div id="tap"></div>

 <div class="abs" id="doc">
  <div id="dh"><img src="${badge}"><b>${brief.docTitle || 'הצעת מחיר'}</b></div>
  <div class="dl" style="top:158px">${brief.clientLabel || 'לכבוד:'}</div><div class="rw" style="top:158px;left:40px;width:420px;border:0">${sk(240, 'right:0;top:22px;left:auto')}</div>
  <div class="dl" style="top:226px;color:${C.primary}">${brief.colService || 'שירות'}</div><div class="dl" style="top:226px;right:auto;left:40px;color:${C.primary}">${brief.colAmount || 'סכום'}</div>
  <div class="rw" id="r1" style="top:280px"><span>${items[0]}</span>${sk(110)}</div>
  <div class="rw" id="r2" style="top:360px"><span>${items[1]}</span>${sk(90)}</div>
  <div class="rw" id="r3" style="top:440px"><span>${items[2]}</span>${sk(120)}</div>
  <div id="tot">${brief.total || 'סה״כ'}${sk(150)}</div>
  <div id="sigt">${brief.signLabel || 'חתימה'}</div><div id="sigl"></div>
  <svg id="sig" viewBox="0 0 290 120"><path id="sigp" d="M8 84C40 16 66 14 70 66C72 100 104 24 122 62C134 90 156 44 172 60C190 78 206 24 228 52C240 68 252 62 280 34" fill="none" stroke="${C.bg}" stroke-width="8" stroke-linecap="round" pathLength="1"/></svg>
  <div class="abs" id="stamp">${brief.approved || 'אושר'}</div>
 </div>
 ${confHtml}
 <div class="wv" id="wv1"></div><div class="wv" id="wv2"></div>

 <div class="abs" id="board"></div>
 <div class="col" id="c1" style="left:700px"><b>${cols[0]}</b><div class="gc" style="top:230px">${sk(150)}${sk(100, 'top:58px;height:14px')}</div><div class="gc" style="top:360px">${sk(130)}${sk(90, 'top:58px;height:14px')}</div></div>
 <div class="col" id="c2" style="left:395px"><b>${cols[1]}</b><div class="gc" style="top:230px">${sk(140)}${sk(110, 'top:58px;height:14px')}</div></div>
 <div class="col" id="c3" style="left:90px"><b>${cols[2]}</b></div>
 <div class="abs" id="glow"></div>
 <div class="abs" id="lead"><b>${brief.leadName || 'ליד חדש'}</b>${sk(120)}</div>
 <div class="abs" id="toast"><img src="${cal}">${brief.booked || 'שיחה נקבעה'}</div>
</div>
<div id="end">
 <div id="rays"></div><img class="abs" id="bdg" src="${badge}">
 <div id="nmr">${nameWords.map((w, i) => word(`n${i}`, w, C.cream, 124)).join('')}</div>
 <div id="tg">${brief.tagline}</div>
 <div class="abs" id="cta">${brief.button}<div id="csh"></div></div>
 <div id="ph">${brief.phone}</div>
</div>
<div id="vig"></div>
</div>
<script>
const tl = gsap.timeline({ paused: true });
const EO = 'power3.out';
// background life
tl.to('#bl1', { x: 300, y: 260, duration: ${D / 2}, ease: 'sine.inOut' }, 0); tl.to('#bl1', { x: 0, y: 0, duration: ${D / 2}, ease: 'sine.inOut' }, ${D / 2});
tl.to('#bl2', { x: -260, y: -200, duration: ${D / 2}, ease: 'sine.inOut' }, 0); tl.to('#bl2', { x: 0, y: 0, duration: ${D / 2}, ease: 'sine.inOut' }, ${D / 2});
tl.to('#bl3', { x: 360, y: -300, duration: ${D / 2}, ease: 'sine.inOut' }, 0); tl.to('#bl3', { x: 0, y: 0, duration: ${D / 2}, ease: 'sine.inOut' }, ${D / 2});
for (let i = 0; i < 26; i++) tl.to('#pt' + i, { y: -(260 + (i % 7) * 120), duration: ${D}, ease: 'none' }, 0);
// 0-3.2 hook: kinetic words
['a0','a1','b0','b1'].forEach((id, i) => tl.fromTo('#' + id, { y: 230, rotation: 6 }, { y: 0, rotation: 0, duration: 0.7, ease: 'back.out(1.5)' }, 0.1 + i * 0.16));
['a0','a1','b0','b1'].forEach((id, i) => tl.to('#' + id, { opacity: 0, duration: 0.35, ease: 'power2.in' }, 2.8));
// phone enters with 3D tilt
tl.fromTo('#phone', { y: 1500, rotationY: -28, rotationX: 14, transformPerspective: 1400 }, { y: 0, rotationY: 0, rotationX: 0, duration: 1.15, ease: 'power3.out' }, 2.75);
tl.to('#glare', { x: 1100, duration: 1.2, ease: 'power2.inOut' }, 3.7);
// chapter labels
const T = ${JSON.stringify(T)};
T.forEach((t, i) => {
  tl.fromTo('#lb' + i, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' }, t);
  tl.to('#lb' + i, { opacity: 0, duration: 0.3, ease: 'power2.in' }, (i < 4 ? T[i + 1] - 0.35 : 21.7));
});
// chat
tl.fromTo('#m1', { scale: 0.5, opacity: 0, x: -40, transformOrigin: '0% 100%' }, { scale: 1, opacity: 1, x: 0, duration: 0.5, ease: 'back.out(1.7)' }, 4.2);
tl.fromTo('#typ', { scale: 0.5, opacity: 0, transformOrigin: '100% 100%' }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.7)' }, 5.3);
['#d1', '#d2', '#d3'].forEach((d, i) => tl.to(d, { y: -10, duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 5.5 + i * 0.12));
tl.to('#typ', { opacity: 0, scale: 0.6, duration: 0.2 }, 6.5);
tl.fromTo('#m2', { scale: 0.5, opacity: 0, x: 40, transformOrigin: '100% 100%' }, { scale: 1, opacity: 1, x: 0, duration: 0.5, ease: 'back.out(1.7)' }, 6.6);
tl.fromTo('#fc', { scale: 0.6, opacity: 0, y: 40, transformOrigin: '100% 0%' }, { scale: 1, opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.5)' }, 8.0);
tl.fromTo('#ffill', { scaleX: 0, transformOrigin: '100% 50%' }, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, 8.3);
tl.to('#fbar', { opacity: 0, duration: 0.2 }, 9.25);
tl.fromTo('#t1', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2)' }, 9.3);
tl.fromTo('#t2', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2)' }, 9.6);
// camera push
tl.fromTo('#cam', { scale: 1, transformOrigin: '50% 55%' }, { scale: 1.05, duration: 7, ease: 'none' }, 3.5);
// tap on file, doc grows out of the chat card
tl.fromTo('#tap', { scale: 0.3, opacity: 1 }, { scale: 2.2, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, 10.0);
tl.to('#phone', { scale: 0.86, opacity: 0, y: 60, duration: 0.7, ease: 'power2.in' }, 10.3);
tl.to('#cam', { scale: 1, duration: 0.7, ease: 'power2.out' }, 10.3);
tl.fromTo('#doc', { scale: 0.62, y: 190, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }, 10.4);
['#r1', '#r2', '#r3', '#tot'].forEach((id, i) => tl.fromTo(id, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: EO }, 11.1 + i * 0.22));
// signature + stamp
tl.fromTo('#sigp', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut' }, 12.5);
tl.fromTo('#stamp', { scale: 2.6, rotation: -25, opacity: 0 }, { scale: 1, rotation: -10, opacity: 1, duration: 0.3, ease: 'power4.in' }, 14.2);
tl.to('#doc', { y: 14, duration: 0.07, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 14.5);
tl.fromTo('#wv1', { scale: 0.5, opacity: 0.9 }, { scale: 3.6, opacity: 0, duration: 0.9, ease: 'power2.out', immediateRender: false }, 14.5);
tl.fromTo('#wv2', { scale: 0.5, opacity: 0.7 }, { scale: 2.7, opacity: 0, duration: 0.8, ease: 'power2.out', immediateRender: false }, 14.7);
${conf.map((c, i) => `tl.fromTo('#${c.id}', { x: 0, y: 0, opacity: 1, scale: 1 }, { x: ${c.x}, y: ${c.y}, opacity: 0, scale: 0.3, rotation: ${Math.round((i % 2 ? 1 : -1) * (120 + i * 30))}, duration: 1.1, ease: 'power2.out', immediateRender: false }, 14.5);`).join('\n')}
// doc becomes the lead card in the CRM board
tl.to('#doc', { scale: 0.3, x: 360, y: -150, opacity: 0, duration: 0.7, ease: 'power3.in' }, 16.0);
tl.fromTo('#board', { scale: 0.88, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' }, 16.3);
['#c1', '#c2', '#c3'].forEach((id, i) => tl.fromTo(id, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: EO }, 16.5 + i * 0.12));
tl.fromTo('#lead', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.7)' }, 16.8);
tl.to('#lead', { x: -305, y: 40, duration: 0.8, ease: 'power3.inOut' }, 17.8);
tl.to('#lead', { x: -610, y: 0, duration: 0.8, ease: 'power3.inOut' }, 19.0);
tl.fromTo('#glow', { opacity: 0, x: 0 }, { opacity: 0.8, x: -610, duration: 0.8, ease: 'power3.inOut', immediateRender: false }, 19.0);
tl.to('#glow', { opacity: 0, duration: 0.5 }, 19.9);
tl.fromTo('#toast', { y: 120, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(1.7)' }, 20.2);
tl.to('#toast', { y: 0, scale: 1.04, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 20.9);
tl.to(['#board', '#c1', '#c2', '#c3', '#lead', '#toast'], { opacity: 0, y: -60, scale: 0.94, duration: 0.5, ease: 'power2.in' }, 21.7);
// end card
tl.fromTo('#rays', { opacity: 0, rotation: 0 }, { opacity: 1, rotation: 70, duration: 5, ease: 'none' }, 22.0);
tl.fromTo('#bdg', { scale: 0.3, opacity: 0, rotation: -12 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.7)' }, 22.1);
tl.to('#bdg', { y: -16, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 23.3);
${nameWords.map((w, i) => `tl.fromTo('#n${i}', { y: 190 }, { y: 0, duration: 0.55, ease: 'back.out(1.4)' }, ${(22.8 + i * 0.15).toFixed(2)});`).join('\n')}
tl.fromTo('#tg', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: EO }, 23.3);
tl.fromTo('#cta', { scale: 0.6, opacity: 0, y: 60 }, { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.8)' }, 23.7);
tl.fromTo('#csh', { x: 0 }, { x: 1100, duration: 0.8, ease: 'power2.inOut' }, 24.6);
tl.to('#cta', { scale: 1.05, duration: 0.4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 25.0);
tl.fromTo('#ph', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: EO }, 24.4);
window.__timelines['c'] = tl;
</script>
</template>`;
fs.writeFileSync(path.join(out, 'compositions', 'c.html'), html);
fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html>
<html lang="he" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>*{margin:0;padding:0}html,body{width:1080px;height:1920px;overflow:hidden;background:${C.bg}}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1080" data-height="1920">
<div id="c" class="clip" data-composition-id="c" data-composition-src="compositions/c.html" data-start="0" data-duration="${D}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
</div><script>const tl=gsap.timeline({paused:true});window.__timelines["main"]=tl;</script></body></html>`);
const hf = path.join(path.dirname(briefPath), '..', 'lead-speed-01', 'video', 'hyperframes.json');
if (fs.existsSync(hf)) fs.copyFileSync(hf, path.join(out, 'hyperframes.json'));
console.log('C built', out);
