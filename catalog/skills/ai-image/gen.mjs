// Gemini image generation (Nano Banana family). No deps beyond Node 18+; sharp optional for WebP.
// Usage: node gen.mjs "prompt" --out assets/x.webp [--model flash|lite|pro] [--size 1K|2K|4K] [--aspect 16:9] [--ref a.png --ref b.png] [--dry]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(import.meta.dirname, '../../..');
const MODELS = { lite: 'gemini-3.1-flash-lite-image', flash: 'gemini-3.1-flash-image', pro: 'gemini-3-pro-image' };
// USD per image at 1K/2K/4K (Google pricing page, Nov 2026). Lite unpublished: priced as flash (conservative).
const PRICE = { flash: { '1K': .0336, '2K': .0504, '4K': .113 }, lite: { '1K': .0336, '2K': .0504, '4K': .113 }, pro: { '1K': .134, '2K': .134, '4K': .24 } };
const CAP_USD = Number(process.env.AI_IMAGE_MONTH_CAP_USD || 5); // shortcut: hard monthly cap, raise only on the owner's say-so
const LEDGER = path.join(import.meta.dirname, 'ledger.json');

const argv = process.argv.slice(2);
const opt = { ref: [] };
const pos = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--dry') opt.dry = true;
  else if (a === '--ref') opt.ref.push(argv[++i]);
  else if (a.startsWith('--')) opt[a.slice(2)] = argv[++i];
  else pos.push(a);
}
const prompt = pos.join(' ');
if (!prompt || !opt.out) { console.error('usage: node gen.mjs "prompt" --out file.webp [--model flash|lite|pro] [--size 1K] [--aspect 16:9] [--ref f]'); process.exit(2); }
const tier = opt.model || 'flash';
const size = opt.size || '1K';
const model = MODELS[tier] || tier; // allow a raw model id
const cost = (PRICE[tier] || PRICE.flash)[size] ?? .134;

function key() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  try {
    const m = fs.readFileSync(path.join(ROOT, 'your-company/config/secrets.env'), 'utf8').match(/^GEMINI_API_KEY=(.+)$/m);
    return m?.[1].trim();
  } catch {}
}

const month = new Date().toISOString().slice(0, 7);
const ledger = fs.existsSync(LEDGER) ? JSON.parse(fs.readFileSync(LEDGER, 'utf8')) : {};
const spent = ledger[month] || 0;
console.log(`model=${model} size=${size} est=$${cost} month_spent=$${spent.toFixed(3)} cap=$${CAP_USD}`);
if (opt.dry) process.exit(0);
if (spent + cost > CAP_USD) { console.error('BLOCKED: monthly cap reached. Fallback: Canva generate-image or local-designer.'); process.exit(3); }
const k = key();
if (!k) { console.error('BLOCKED: no GEMINI_API_KEY (env or your-company/config/secrets.env). Fallback: Canva generate-image or local-designer.'); process.exit(4); }

const parts = [{ text: prompt }];
for (const r of opt.ref) {
  const ext = path.extname(r).slice(1).toLowerCase().replace('jpg', 'jpeg');
  parts.push({ inline_data: { mime_type: `image/${ext}`, data: fs.readFileSync(r).toString('base64') } });
}
const imageConfig = { imageSize: size };
if (opt.aspect) imageConfig.aspectRatio = opt.aspect;
const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
  method: 'POST',
  headers: { 'x-goog-api-key': k, 'content-type': 'application/json' },
  body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig } }),
});
const j = await res.json();
if (!res.ok) { console.error('API error', res.status, JSON.stringify(j.error || j).slice(0, 500)); process.exit(5); }
const img = j.candidates?.[0]?.content?.parts?.find((p) => (p.inlineData || p.inline_data))?.inlineData
  || j.candidates?.[0]?.content?.parts?.find((p) => p.inline_data)?.inline_data;
if (!img) { console.error('No image returned:', JSON.stringify(j).slice(0, 500)); process.exit(6); }

ledger[month] = spent + cost;
fs.writeFileSync(LEDGER, JSON.stringify(ledger, null, 1));
let buf = Buffer.from(img.data, 'base64');
fs.mkdirSync(path.dirname(path.resolve(opt.out)), { recursive: true });
if (opt.out.endsWith('.webp')) {
  try {
    const sharp = createRequire(path.join(ROOT, 'TechKav/'))('sharp');
    const w = opt.width ? Number(opt.width) : undefined;
    for (const q of [82, 72, 62, 52, 42]) { // image-standard: WebP <=100KB
      const out = await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: q }).toBuffer();
      buf = out;
      if (out.length <= 100 * 1024) break;
    }
  } catch (e) { console.error('sharp missing, saving raw bytes (not WebP):', e.message); opt.out = opt.out.replace(/\.webp$/, '.png'); }
}
fs.writeFileSync(opt.out, buf);
console.log(`OK ${opt.out} ${(buf.length / 1024).toFixed(0)}KB`);
