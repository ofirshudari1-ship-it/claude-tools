// Template B: one continuous animated composition ("הצעת מחיר שיוצאת לבד"). Usage: node build-b.mjs <briefB.json>
// Brief: {brand, slug, voice, labels[5], headline[2], name, tagline, button, phone}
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

// seeded PRNG for confetti and orbs
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const orbs = Array.from({ length: 9 }, (_, i) => {
  const s = 260 + rnd() * 420, c = [C.primary, C.accent, C.bg2][i % 3], o = (0.16 + rnd() * 0.22).toFixed(2);
  return `<div class="orb" id="o${i}" style="left:${Math.round(rnd() * 1080 - s / 2)}px;top:${Math.round(rnd() * 1900 - s / 2)}px;width:${s}px;height:${s}px;background:radial-gradient(circle,${c} 0%,transparent 68%);opacity:${o}"></div>`;
}).join('');
const conf = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2 + rnd() * 0.4, r = 260 + rnd() * 220;
  return { id: `cf${i}`, x: Math.cos(a) * r, y: Math.sin(a) * r, c: [C.primary, C.accent, C.cream][i % 3], s: 16 + Math.round(rnd() * 16) };
});
const confHtml = conf.map(c => `<div class="cf" id="${c.id}" style="width:${c.s}px;height:${c.s}px;background:${c.c};border-radius:${c.s % 2 ? '50%' : '6px'}"></div>`).join('');
const bar = (w, extra = '') => `<div class="sk" style="width:${w}px;${extra}"></div>`;

const html = `<template>
<style>@font-face{font-family:'Heebo';src:url('assets/fonts/Heebo.ttf');font-weight:100 900;}
#root{position:absolute;inset:0;overflow:hidden;font-family:'Heebo',sans-serif;direction:rtl;color:${C.cream};
background:linear-gradient(180deg,${C.bg} 0%,${C.bg2} 100%)}
#root *{box-sizing:border-box;margin:0;padding:0}
.abs{position:absolute}
.orb{position:absolute;border-radius:50%}
#world{position:absolute;inset:0}
.mask{position:absolute;left:0;width:1080px;height:200px;overflow:hidden;text-align:center}
.hl{display:block;font-weight:900;font-size:150px;line-height:200px;white-space:nowrap}
.glass{position:absolute;background:rgba(255,244,220,.10);border:3px solid rgba(255,244,220,.35);border-radius:44px;box-shadow:0 30px 80px rgba(0,18,41,.45)}
#phone{left:280px;top:300px;width:520px;height:900px;background:${C.ink};border:10px solid ${C.cream};border-radius:80px;box-shadow:0 40px 90px rgba(0,18,41,.6),0 0 0 6px rgba(255,244,220,.18)}
#scr{position:absolute;inset:14px;border-radius:64px;background:#fff;overflow:hidden}
.ttl{position:absolute;left:0;width:100%;top:44px;text-align:center;font-size:44px;font-weight:900;color:${C.ink}}
.fl{position:absolute;right:40px;font-size:30px;font-weight:800;color:${C.bg}}
.inp{position:absolute;left:36px;width:440px;height:86px;border-radius:22px;background:#EEF2F7;border:4px solid #D3DBE6;overflow:hidden}
.fill{position:absolute;right:20px;top:30px;height:26px;border-radius:13px;background:${C.bg2};width:300px}
.btn{position:absolute;left:36px;top:680px;width:440px;height:110px;border-radius:30px;background:${C.primary};color:${C.ink};font-size:52px;font-weight:900;text-align:center;line-height:110px;border:6px solid ${C.ink}}
#tap{position:absolute;left:236px;top:690px;width:90px;height:90px;border-radius:50%;border:8px solid ${C.accent}}
#doc{left:260px;top:330px;width:560px;height:700px;background:${C.cream};border-radius:36px;border:8px solid ${C.ink};box-shadow:0 36px 70px rgba(0,18,41,.5);overflow:hidden}
#dh{position:absolute;left:0;top:0;width:100%;height:120px;background:${C.bg}}
#dh img{position:absolute;right:26px;top:14px;width:92px;height:92px}
#dh b{position:absolute;right:136px;top:30px;font-size:46px;font-weight:900;color:${C.cream}}
.row{position:absolute;left:36px;width:488px;height:40px}
.sk{position:absolute;height:22px;top:9px;border-radius:11px;background:rgba(0,33,69,.28)}
.sk.r{right:0}.sk.l{left:0}
#tot{position:absolute;left:36px;top:430px;width:488px;height:84px;border-radius:22px;background:${C.primary};border:6px solid ${C.ink};font-size:40px;font-weight:900;color:${C.ink};line-height:72px;padding:0 22px;overflow:hidden}
#sigline{position:absolute;left:300px;top:640px;width:200px;height:6px;border-radius:3px;background:${C.ink}}
#sig{position:absolute;left:290px;top:560px;width:230px;height:100px}
#stamp{left:330px;top:540px;width:190px;height:190px;border-radius:50%;border:12px solid ${C.primary};color:${C.primary};font-size:78px;font-weight:900;text-align:center;line-height:166px;background:rgba(255,244,220,.9)}
#bub{left:390px;top:540px;width:300px;height:350px;background:${C.cream};border-radius:36px 36px 8px 36px;border:8px solid ${C.ink};box-shadow:0 20px 50px rgba(0,18,41,.4)}
.tick{position:absolute;width:44px;height:30px}
.pill{position:absolute;left:90px;width:900px;height:96px;top:1236px;text-align:center;font-size:54px;font-weight:900;line-height:96px;border-radius:48px;background:${C.cream};color:${C.ink};border:6px solid ${C.ink};box-shadow:0 8px 0 ${C.ink}}
.col{position:absolute;top:470px;width:290px;height:520px;border-radius:30px;background:rgba(0,18,41,.35)}
.col b{position:absolute;left:0;top:18px;width:100%;text-align:center;font-size:40px;font-weight:900;color:${C.accent}}
.ghost{position:absolute;left:20px;width:250px;height:100px;border-radius:20px;background:rgba(255,244,220,.16)}
#lead{left:700px;top:540px;width:270px;height:130px;border-radius:24px;background:${C.cream};border:7px solid ${C.ink};box-shadow:0 10px 0 ${C.ink}}
#cal{left:130px;top:1050px;width:820px;height:130px;border-radius:65px;background:${C.accent};border:7px solid ${C.ink};box-shadow:0 10px 0 ${C.ink};color:${C.ink};font-size:58px;font-weight:900;line-height:116px;padding-right:150px}
#cal img{position:absolute;right:24px;top:14px;width:84px;height:84px}
#chk{position:absolute;left:28px;top:20px;width:76px;height:76px}
.cf{position:absolute;left:515px;top:700px;opacity:0}
#end{position:absolute;inset:0}
#bdg{left:330px;top:300px;width:420px;height:420px}
#ring{opacity:0;left:290px;top:260px;width:500px;height:500px;border-radius:50%;border:10px solid ${C.accent}}
#nm{opacity:0;position:absolute;left:0;top:760px;width:1080px;text-align:center;font-size:132px;font-weight:900;color:${C.cream};white-space:nowrap;overflow:hidden;height:180px;line-height:180px}
#shine{position:absolute;top:0;left:-300px;width:200px;height:200px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent)}
#tg{position:absolute;left:0;top:950px;width:1080px;text-align:center;font-size:58px;font-weight:700;color:${C.accent}}
#cta{left:150px;top:1090px;width:780px;height:150px;border-radius:75px;background:${C.primary};border:8px solid ${C.ink};box-shadow:0 12px 0 ${C.ink};color:${C.ink};font-size:68px;font-weight:900;text-align:center;line-height:134px;overflow:hidden}
#ph{position:absolute;left:0;top:1270px;width:1080px;text-align:center;font-size:58px;font-weight:800;color:${C.cream}}
</style>
<div id="root" data-composition-id="b" data-start="0" data-duration="${D}" data-width="1080" data-height="1920">
${orbs}
<div id="world">
 <div class="mask" id="m1" style="top:420px"><span class="hl" id="h1">${H[0]}</span></div>
 <div class="mask" id="m2" style="top:620px"><span class="hl" id="h2" style="color:${C.accent}">${H[1]}</span></div>

 <div class="abs" id="phone"><div id="scr">
  <div class="ttl">${brief.formTitle || 'בקשה להצעת מחיר'}</div>
  <div class="fl" style="top:150px">${brief.fields?.[0] || 'שם מלא'}</div><div class="inp" style="top:196px"><div class="fill" id="f1"></div></div>
  <div class="fl" style="top:320px">${brief.fields?.[1] || 'סוג שירות'}</div><div class="inp" style="top:366px"><div class="fill" id="f2" style="width:240px"></div></div>
  <div class="fl" style="top:490px">${brief.fields?.[2] || 'מועד'}</div><div class="inp" style="top:536px"><div class="fill" id="f3" style="width:180px"></div></div>
  <div class="btn" id="btn">${brief.send || 'שליחה'}</div><div id="tap"></div>
 </div></div>

 <div class="glass" id="chat" style="left:160px;top:430px;width:760px;height:600px"></div>
 <div class="abs" id="bub"></div>
 <svg class="tick" id="t1" style="left:420px;top:846px;position:absolute" viewBox="0 0 44 30"><path d="M4 16L14 26L28 6" fill="none" stroke="#7C8794" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
 <svg class="tick" id="t2" style="left:442px;top:846px;position:absolute" viewBox="0 0 44 30"><path d="M4 16L14 26L40 4" fill="none" stroke="${C.primary}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>

 <div class="abs" id="doc">
  <div id="dh"><img src="${badge}"><b>${brief.docTitle || 'הצעת מחיר'}</b></div>
  <div class="row" id="r1" style="top:160px">${bar(300, 'right:0')}${bar(90, 'left:0;background:rgba(255,110,0,.55)')}</div>
  <div class="row" id="r2" style="top:236px">${bar(230, 'right:0')}${bar(110, 'left:0;background:rgba(255,110,0,.55)')}</div>
  <div class="row" id="r3" style="top:312px">${bar(340, 'right:0')}${bar(80, 'left:0;background:rgba(255,110,0,.55)')}</div>
  <div id="tot">${brief.total || 'סה״כ'}</div>
  <div id="sigline"></div>
  <svg id="sig" viewBox="0 0 230 100"><path id="sigp" d="M8 70C30 14 52 12 56 56C58 84 84 20 98 52C108 76 126 36 140 50C156 66 170 20 188 44C198 58 208 52 222 30" fill="none" stroke="${C.bg}" stroke-width="7" stroke-linecap="round" pathLength="1"/></svg>
  <div class="abs" id="stamp">${brief.approved || 'אושר'}</div>
 </div>
 ${confHtml}
 <div class="abs" id="ring0" style="opacity:0;left:340px;top:540px;width:400px;height:400px;border-radius:50%;border:14px solid ${C.accent}"></div>

 <div class="glass" id="board" style="left:60px;top:400px;width:960px;height:640px"></div>
 <div class="col" id="c1" style="left:690px"><b>${brief.cols?.[0] || 'ליד חדש'}</b><div class="ghost" style="top:150px"></div><div class="ghost" style="top:280px"></div></div>
 <div class="col" id="c2" style="left:385px"><b>${brief.cols?.[1] || 'הצעה נשלחה'}</b><div class="ghost" style="top:150px"></div></div>
 <div class="col" id="c3" style="left:80px"><b>${brief.cols?.[2] || 'אושר'}</b></div>
 <div class="abs" id="lead">${bar(180, 'right:26px;top:36px;height:24px')}${bar(120, 'right:26px;top:76px;height:20px;background:rgba(255,110,0,.6)')}</div>
 <div class="abs" id="cal"><img src="${cal}">${brief.booked || 'שיחה נקבעה'}
  <svg id="chk" viewBox="0 0 76 76"><circle cx="38" cy="38" r="34" fill="${C.ink}"/><path d="M20 40L33 52L57 26" fill="none" stroke="${C.accent}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>

 <div class="pill" id="p1">${L[0]}</div><div class="pill" id="p2">${L[1]}</div><div class="pill" id="p3">${L[2]}</div><div class="pill" id="p4">${L[3]}</div><div class="pill" id="p5">${L[4]}</div>
</div>
<div id="end">
 <div class="abs" id="ring"></div><img class="abs" id="bdg" src="${badge}">
 <div id="nm"><span id="nmt">${brief.name}</span><div id="shine"></div></div>
 <div id="tg">${brief.tagline}</div>
 <div class="abs" id="cta">${brief.button}</div>
 <div id="ph">${brief.phone}</div>
</div>
</div>
<script>
const tl = gsap.timeline({ paused: true });
const E = 'power3.out';
// orbs drift (parallax, linear)
for (let i = 0; i < 9; i++) tl.fromTo('#o' + i, { y: 0 }, { y: (i % 2 ? -1 : 1) * (120 + i * 22), duration: ${D}, ease: 'none' }, 0);
// hook: masked headline
tl.fromTo('#h1', { y: 210 }, { y: 0, duration: 0.7, ease: 'power4.out' }, 0);
tl.fromTo('#h2', { y: 210 }, { y: 0, duration: 0.7, ease: 'power4.out' }, 0.18);
tl.to('#h1', { y: -210, duration: 0.5, ease: 'power3.in' }, 2.7);
tl.to('#h2', { y: -210, duration: 0.5, ease: 'power3.in' }, 2.8);
// phone rises
tl.fromTo('#phone', { y: 1700, rotation: 8, opacity: 1 }, { y: 0, rotation: 0, duration: 1.0, ease: 'power3.out' }, 2.7);
// pill 1
const pill = (id, a, b) => { tl.fromTo(id, { y: 120, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, a); tl.to(id, { y: -60, opacity: 0, duration: 0.3, ease: 'power2.in' }, b); };
pill('#p1', 3.5, 6.7);
// form fill
[['#f1', 4.0], ['#f2', 4.8], ['#f3', 5.5]].forEach(([id, t]) => tl.fromTo(id, { scaleX: 0, transformOrigin: '100% 50%' }, { scaleX: 1, duration: 0.55, ease: 'power2.out' }, t));
tl.fromTo('#btn', { scale: 1 }, { scale: 1.07, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 6.0);
tl.fromTo('#tap', { scale: 0.3, opacity: 1 }, { scale: 2.2, opacity: 0, duration: 0.6, ease: 'power2.out' }, 6.3);
// doc emerges from the phone (shared element)
tl.fromTo('#doc', { scale: 0.18, y: 300, opacity: 0, rotation: -8 }, { scale: 1, y: 0, opacity: 1, rotation: 0, duration: 0.9, ease: 'back.out(1.5)' }, 6.8);
tl.to('#phone', { x: -380, y: 230, scale: 0.5, rotation: -10, opacity: 0, duration: 0.8, ease: 'power3.inOut' }, 6.9);
pill('#p2', 7.4, 10.6);
['#r1', '#r2', '#r3'].forEach((id, i) => tl.fromTo(id, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.4, ease: E }, 7.8 + i * 0.35));
tl.fromTo('#tot', { scaleX: 0, transformOrigin: '100% 50%', opacity: 1 }, { scaleX: 1, duration: 0.5, ease: 'power3.out' }, 9.0);
tl.to('#doc', { y: -14, duration: 0.35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 9.6);
// chat: doc shrinks into a message bubble
tl.fromTo('#chat', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.4)' }, 10.4);
tl.to('#doc', { scale: 0.42, y: 20, duration: 0.8, ease: 'power3.inOut' }, 10.8);
tl.fromTo('#bub', { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.6)' }, 11.1);
pill('#p3', 11.0, 14.3);
tl.fromTo('#t1', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 11.8);
tl.fromTo('#t2', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(3)' }, 12.7);
// back to full doc for signing
tl.to('#chat', { opacity: 0, scale: 0.8, duration: 0.4, ease: 'power2.in' }, 14.0);
tl.to('#bub', { opacity: 0, scale: 0.8, duration: 0.3 }, 14.0);
tl.to(['#t1', '#t2'], { opacity: 0, duration: 0.2 }, 14.0);
tl.to('#doc', { scale: 1.08, y: 0, duration: 0.7, ease: 'power3.out' }, 14.1);
pill('#p4', 14.4, 18.3);
tl.fromTo('#sigp', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power1.inOut' }, 15.0);
tl.fromTo('#stamp', { scale: 3, rotation: -40, opacity: 0 }, { scale: 1, rotation: -14, opacity: 1, duration: 0.35, ease: 'power4.in' }, 16.5);
tl.fromTo('#ring0', { scale: 0.3, opacity: 0.9 }, { scale: 2.6, opacity: 0, duration: 0.8, ease: 'power2.out', immediateRender: false }, 16.85);
tl.to('#doc', { x: 12, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, 16.85);
${conf.map((c, i) => `tl.fromTo('#${c.id}', { x: 0, y: 0, scale: 0.4, opacity: 1, rotation: 0 }, { x: ${Math.round(c.x)}, y: ${Math.round(c.y)}, scale: 1.2, opacity: 0, rotation: ${i * 53}, duration: 1.1, ease: 'power3.out', immediateRender: false }, 16.85);`).join('\n')}
// camera: doc shrinks into a CRM card
tl.to('#doc', { scale: 0.22, x: 190, y: -90, opacity: 0, duration: 0.7, ease: 'power3.in' }, 18.3);
tl.fromTo('#board', { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.3)' }, 18.5);
['#c1', '#c2', '#c3'].forEach((id, i) => tl.fromTo(id, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.45, ease: E }, 18.8 + i * 0.12));
tl.fromTo('#lead', { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2)' }, 19.1);
pill('#p5', 19.2, 22.4);
tl.to('#lead', { x: -300, y: -60, duration: 0.5, ease: 'power2.inOut' }, 19.9);
tl.to('#lead', { x: -610, y: 0, duration: 0.5, ease: 'power2.inOut' }, 20.4);
tl.fromTo('#lead', { boxShadow: '0 10px 0 ${C.ink}' }, { boxShadow: '0 0 40px 14px ${C.accent}', duration: 0.4 }, 20.9);
tl.fromTo('#cal', { y: 80, opacity: 0, scale: 0.7 }, { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(1.8)' }, 21.4);
tl.fromTo('#chk', { scale: 0 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }, 21.8);
// end card
tl.to('#world', { opacity: 0, scale: 0.9, duration: 0.5, ease: 'power2.in' }, 22.9);
tl.fromTo('#bdg', { scale: 0.2, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.8)' }, 23.2);
tl.fromTo('#ring', { scale: 0.5, opacity: 0.9 }, { scale: 1.5, opacity: 0, duration: 0.9, ease: 'power2.out', immediateRender: false }, 23.5);
tl.fromTo('#nm', { opacity: 0 }, { opacity: 1, duration: 0.1 }, 23.8);
tl.fromTo('#nmt', { y: 190 }, { y: 0, duration: 0.6, ease: 'power4.out' }, 23.8);
tl.fromTo('#shine', { x: 0 }, { x: 1700, duration: 0.9, ease: 'power2.inOut' }, 24.3);
tl.fromTo('#tg', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: E }, 24.2);
tl.fromTo('#cta', { scale: 0.6, opacity: 0, y: 60 }, { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.8)' }, 24.8);
tl.to('#cta', { scale: 1.05, duration: 0.4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 25.5);
tl.fromTo('#ph', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: E }, 25.4);
window.__timelines['b'] = tl;
</script>
</template>`;
fs.writeFileSync(path.join(out, 'compositions', 'b.html'), html);
fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html>
<html lang="he" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>*{margin:0;padding:0}html,body{width:1080px;height:1920px;overflow:hidden;background:${C.bg}}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1080" data-height="1920">
<div id="b" class="clip" data-composition-id="b" data-composition-src="compositions/b.html" data-start="0" data-duration="${D}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
</div><script>const tl=gsap.timeline({paused:true});window.__timelines["main"]=tl;</script></body></html>`);
const hf = path.join(path.dirname(briefPath), '..', 'lead-speed-01', 'video', 'hyperframes.json');
if (fs.existsSync(hf)) fs.copyFileSync(hf, path.join(out, 'hyperframes.json'));
console.log('B built', out);
