# premium-3d: build and performance (Étapes 4-5)

Module map (lib/, tools/):

```
lib/core.js        scène, studio de reflets, matériaux (verre, métal, émail, dépoli, doux),
                   bloom, boucle unique, scroll mesuré, trajet caméra, préchauffage, perf adaptative
lib/logo3d.js      logo SVG → objet 3D extrudé (une pièce par path) ; explode()
lib/icon3d.js      icône SVG (traits) → néon sous verre
lib/objects3d.js   photoFrame, pedestal, glowRing, dust, aurora
lib/shaders.js     liquify (surface liquide : métal fondu, gelée, eau), dissolve (apparition en
                   se consumant avec un bord lumineux), melt (fond et coule en flaque), blobGeometry
lib/particles.js   particules qui prennent la forme d'une photo, d'un logo, d'un texte ou d'un
                   objet 3D, et passent de l'une à l'autre (morphing)
lib/text3d.js      texte en volume avec la vraie police de la marque (.ttf/.otf/.woff), lettre par lettre
lib/models.js      modèles .glb/.gltf du client (Draco, Meshopt, KTX2), lumière studio, ombres douces au sol
lib/splat.js       scans 3D réels (Gaussian splatting .spz/.ply) : le vrai lieu ou produit, filmé au téléphone
lib/interact.js    attraper pour tourner (inertie), survol d'objets, lumière qui suit le pointeur, gyroscope
lib/fx.js          grain, aberration chromatique, vignette, profondeur de champ
lib/textures.js    matières procédurales sans image : bois, marbre, béton, papier
lib/forms.js       modéliser les objets du métier : profil lissé (flacon, verre, bol), paroi épaisse,
                   liquide qui se remplit, formes organiques (pain, pierre, fruit), couleurs peintes
lib/props.js       objets réglables aux vraies proportions : flacon à pipette, bouteille de vin, tasse,
                   pain qui cuit, roue, fleur qui éclot (à adapter à la marque, jamais tels quels)
lib/swarm.js       nuée de vrais petits objets 3D (grains, pétales, pièces) qui écrivent un nom ou un logo
lib/ribbon.js      ruban ou fil qui se dessine au scroll (trajet GPS, signature, mèche) ; un objet le suit
lib/ink.js         style illustré : aplats de couleur et contour encré
lib/terrain.js     relief qui sort du plat, lignes de niveau (carte, montagne, vignoble, quartier)
lib/cloth.js       tissu qui ondule et s'enroule pour dévoiler un objet
lib/daylight.js    l'heure qui passe au scroll : jour → nuit, nuit → aube (fond, lumières, matières)
lib/story.js       scène en plusieurs actes : acts(), steps() à paliers, captionSync() (légendes sans superposition)
lib/react.js       hook usePremium3D pour React / Next.js (montage, préchauffage, nettoyage)
lib/r3f.js         composants React Three Fiber : Studio, Material, Logo3D, Text3D, Particles
icons/             78 icônes Lucide (licence ISC, dessinées en traits) couvrant la plupart des métiers
demos/             démos TECHNIQUES (comment appeler le code, pas des modèles de design)
references/        api.md (toutes les fonctions en une ligne), concepts.md, art-direction.md,
                   modeling.md, performance.md, integration.md, tools.md
tools/new.mjs      squelette d'une nouvelle page : toute la plomberie, aucun design
tools/brand.mjs    extrait la marque d'un site existant : couleurs, polices, logo, textes (brand.html)
tools/check.mjs    captures desktop + mobile, erreurs, 3D coupée, performances, rapport report.html (avec le jury)
tools/record.mjs   vidéo de la page filmée en direct (ordinateur avec écran et carte graphique)
tools/render.mjs   vidéo calculée image par image, parfaitement fluide, de n'importe quelle page WebGL
tools/browser.mjs  lanceur commun (carte graphique ou rendu logiciel, cookies) ; options : references/tools.md
tools/optimize.mjs allège un modèle .glb du client (Meshopt, textures WebP/KTX2, version mobile)
tools/serve.py     serveur local
licenses/          licences tierces à livrer avec le projet
```

## Étape 4 : construire

Les fichiers de ce skill (`lib/`, `icons/`, `references/`, `tools/`) sont dans le dossier du skill,
dont le chemin est donné au chargement. **Pour une nouvelle page, commence par le squelette** : il
pose toute la plomberie (importmap, canvas épinglé, fondu, préchauffage, scroll lissé, pause,
`__demo`, cadrage `fitZone`) et copie les modules et les outils, sans aucun design :
```bash
node <dossier du skill>/tools/new.mjs mon-projet --modules story,particles   # --hero : scène fixe
```
Puis écris tout ce qui est marqué `[À ÉCRIRE]` / `[À CHOISIR]`. Pour une section dans un site
existant, copie seulement les modules de `lib/` et les icônes utilisés (ils s'importent entre eux :
garde-les dans le même dossier).

**Lis `references/api.md`** : toutes les fonctions et leurs options, en une ligne. C'est plus
rapide et plus sûr que de parcourir les sources de `lib/`.

La scène peut (et souvent doit) contenir des objets construits pour le projet (une jante, un flacon,
un pain, un comptoir) : `lib/` fournit le rendu, les matières, le scroll et les effets, pas les objets
du métier. **Lis `references/modeling.md` avant de modéliser** : c'est le défaut n° 1 relevé par le
juge du banc d'essai (pain en « galet », flacon « en plastique », bois « en sable »). Si l'objet
existe dans `lib/props.js` (flacon à pipette, bouteille, tasse, pain, roue, fleur), pars de lui et
règle-le pour la marque. Sinon : `lib/forms.js` (`lathe` creux, `liquid`, `deform`, `organic`, `tint`, `roundedBox`). Un objet doit se
reconnaître à sa silhouette seule, avec au moins trois détails vrais (bords arrondis, épaisseur,
irrégularité, variation de couleur, pièce secondaire, ombre au sol).
Pour des particules qui dessinent une forme qui n'est ni une image, ni un SVG, ni un texte (une
mèche, une vague, un plan), écris-la avec `shape()`.

Les icônes de `icons/` sont dessinées en **traits** : elles marchent avec `icon3d` et `sampleSVG`,
pas avec `logoPieces` (qui extrude des aplats).

Pour un **logo** : chaque `<path>` du SVG devient une pièce, avec sa couleur d'origine
(`material: (i, color) => materials.enamel({ color })`). Le texte `<text>` du SVG est ignoré : le nom
se fait avec `text3d` ou reste en HTML. Trop de paths (texte vectorisé) : garde le symbole ou regroupe
avec `pieces`. Pour qu'une pièce tourne autour de sa base ou d'un bord (pétale, porte, couvercle) :
`pivot(piece, "bottom")`. Logo en PNG/JPG : redessine le symbole en SVG propre (polygones aux coins
arrondis), ne vectorise pas au pixel.

Comment brancher le socle (la scène elle-même est à écrire pour le projet) :
```js
import { createStage, scrollTrack, materials, cameraPath, fitDistance, ss, hdr, neon, THREE } from "./lib/core.js";
const stage = createStage(canvas, { background: "#…", accent: "#…", accent2: "#…" }); // null si pas de WebGL
if (stage) {
  // … construire les objets de la scène avec lib/ et THREE …
  const track = scrollTrack(section);              // si la scène suit le scroll
  let P = 0;
  await stage.warm();                              // compile tout avant d'arriver sur la scène
  stage.start((dt, t, real) => {
    P += (track.progress() - P) * (stage.reduce ? 1 : 1 - Math.pow(0.0005, real));   // real : jamais figé
    // … animer selon P (scroll) et/ou t (temps, figé par le bouton pause) …
  });
}
```
- La page utilise une **importmap** vers `three@0.186.1` (jsdelivr), ou `npm i three@0.186.1`.
  Sans CDN (intranet, hors ligne, CSP stricte, RGPD) : `new.mjs --vendor`.
- Lenis (scroll fluide) est optionnel : charge-le et appelle `smoothScroll()`.
- Pour une scène en plusieurs temps : `acts()` pour nommer les actes, `steps()` pour des paliers
  lisibles, `captionSync()` pour les légendes HTML, `cameraPath()` pour la caméra.
- **Continuité** : chaque valeur animée (position, couleur, éclat, compteur) est une fonction lisse et
  croissante de `P` (`ss()`), jamais un `if (P > x)` qui fait apparaître, changer de couleur ou
  allumer d'un coup ; une même couleur d'accent du début à la fin (`references/art-direction.md`).
- Cadrage : `fitZone(camera, largeur, hauteur, zone)` place l'objet dans la zone de l'écran qui lui
  revient (ex. mobile `{ top: 0.1, bottom: 0.52 }`, ordinateur `{ left: 0.45 }`) sans le déplacer.
  C'est la façon la plus simple de garder texte et 3D séparés à toutes les tailles.
- Dose ce qui coûte cher selon `stage.tier` ("low" / "mid" / "high") : nombre de particules,
  subdivisions, ombres, profondeur de champ. Ex. `{ low: 6000, mid: 12000, high: 20000 }[stage.tier]`.
- Néons, anneaux, flux lumineux : `neon(couleur)` plutôt que `hdr()` : un rouge ou un bleu brille
  alors autant qu'un vert (le bloom trie par luminance).
- Textes : en HTML (accessibles, indexables), jamais uniquement dans la 3D.
- Animation qui tourne en continu plus de 5 secondes : bouton pause (`motionToggle`), c'est une
  règle d'accessibilité. Il fige le temps, jamais le scroll : le récit reste lisible.
- Scène plus bas dans la page : `whenNear()`. Fondu d'apparition : classe `p3d-ready`
  (`references/performance.md`).
- Image de secours : option `poster` de `createStage`, générée à la fin avec `check.mjs --poster`.

## Étape 5 : performances (obligatoire)

Lis `references/performance.md`. Le socle gère déjà le préchauffage, la pause hors écran, le pixel
ratio adaptatif et la boucle unique : **ne contourne pas ces mécanismes**. Les erreurs à éviter :
créer un matériau ou un objet pendant le scroll, mettre `visible = false` sur un objet jamais
rendu avant, lire la mise en page (`getBoundingClientRect`) dans la boucle, `backdrop-filter`
au-dessus du canvas.
