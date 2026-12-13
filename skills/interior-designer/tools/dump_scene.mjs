import { chromium } from 'file:///C:/Users/ofirs/Downloads/CLAUDE%20BOTS/scripts/playwright-sanity/node_modules/playwright/index.mjs';
import fs from 'fs';
const [,, page, out, pre] = process.argv;
const b = await chromium.launch({ headless: true, channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1000, height: 700 } });
p.on('pageerror', e => console.log('ERR', e.message));
await p.goto('file:///C:/Users/ofirs/Downloads/CLAUDE%20BOTS/' + page);
await p.waitForTimeout(2500);
if (pre) { await p.evaluate(pre); await p.waitForTimeout(500); }
const data = await p.evaluate(() => {
  const res = [];
  scene.updateMatrixWorld(true);
  const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const pos = new THREE.Vector3(), quat = new THREE.Quaternion(), sc = new THREE.Vector3();
  scene.traverse(o => {
    if (!o.isMesh || !vis(o)) return;
    const g = o.geometry, t = g.type;
    let kind, par;
    if (t === 'BoxGeometry') { kind = 'b'; par = [g.parameters.width, g.parameters.height, g.parameters.depth]; }
    else if (t === 'CylinderGeometry') { kind = 'c'; par = [g.parameters.radiusTop, g.parameters.height]; }
    else if (t === 'SphereGeometry') { kind = 's'; par = [g.parameters.radius]; }
    else return;
    o.matrixWorld.decompose(pos, quat, sc);
    const m = o.material;
    res.push({ k: kind, p: par, pos: [pos.x, pos.y, pos.z], q: [quat.x, quat.y, quat.z, quat.w], s: [sc.x, sc.y, sc.z],
      c: m.color.getHex(), op: m.transparent ? m.opacity : 1, e: m.emissive ? m.emissive.getHex() : 0, ei: m.emissiveIntensity || 0,
      me: m.metalness || 0, ro: m.roughness === undefined ? 0.8 : m.roughness });
  });
  return res;
});
fs.writeFileSync(out, JSON.stringify(data));
console.log('objects', data.length);
await b.close();
