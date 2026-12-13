# premium-3d: verify, jury, deliver (Étapes 6-8)

## תוכן עניינים
- Étape 6 : vérifier
- Étape 7 : le jury
- Étape 8 : livrer
- Jamais


> `check.mjs` / `render.mjs` always with `--cpu` (headless, no visible window); never `record.mjs`. Server: `python -I tools/serve.py`.

> **Autonomy override (project rule):** never stop for questions or approval. Where this file says "ask" / `AskUserQuestion`, choose the most reasonable assumption, write it at the top of the direction and continue. Ask only about money, irreversible deletion, or a new channel/account.
> **Spend rule:** paid generation (kie.mjs or any paid API) needs explicit spend confirmation; default is no paid asset generation (see local rules in SKILL.md).

## Étape 6 : vérifier

Copie `tools/browser.mjs`, `tools/check.mjs` et `tools/serve.py` dans un dossier `tools/` du projet ;
options et détails de tous les outils : **`references/tools.md`**. Depuis la racine du projet :
```bash
python -I tools/serve.py 5180 &           # sert le dossier courant (changer le port s'il est pris)
npm i playwright                        # une fois
node tools/check.mjs --cpu http://127.0.0.1:5180/index.html ./captures --section "#ma-scene" --points 0,0.5,1
node tools/check.mjs --cpu http://127.0.0.1:5180/index.html ./captures-full --section "#ma-scene" --full
```
Itère avec peu de points ; conclus avec les points par défaut, les deux vues et `--full` (seul à
montrer le bloom et ses halos). La page expose `window.__demo = { get ready() { return stage.ready; } }`.
Lis « À VÉRIFIER » (3D coupée ou sous un texte, textes superposés, saut entre deux captures,
compteur qui recule, textes provisoires, budget, fluidité). **Chaque alerte se corrige** ; si elle
est voulue (un décor qui sort exprès du cadre), écris pourquoi dans `jury.json` (`"alertes"`). On ne
livre pas avec une alerte sans réponse, ni avec une erreur. Puis regarde **`planche-desktop.png` et
`planche-mobile.png`** (toutes les captures d'une vue sur une seule image : bien moins de tokens que
capture par capture) ; n'ouvre une capture en grand que pour vérifier un détail :
- le **premier écran, avant tout scroll**, est déjà beau et plein (pas d'objet minuscule ni de vide) ;
- arêtes et reflets nets, sans crénelage (sinon : `stage.pixelRatio` doit valoir 1 ou plus sur ordinateur) ;
- la 3D est entière et cadrée à chaque point, y compris les pièces qui arrivent ou s'écartent ;
- métal et chrome lisibles : ni faces noires, ni taches blanches qui bavent (`references/art-direction.md`) ;
- un objet fin vu par la tranche disparaît : donne-lui de l'épaisseur ou tourne-le vers la caméra ;
- sur fond clair, particules denses et lisibles, pas un voile pâle ;
- aucun texte recouvert, contraste suffisant, titres sans caractère manquant (gros plans du rapport) ;
- pas de face noire (normales inversées) ni de pièce qui en traverse une autre ;
- l'objet central passe le test de la silhouette (`references/modeling.md`) et sa matière est la bonne ;
- d'une capture à la suivante, rien ne saute (couleur, éclat, compteur, objet qui surgit) ;
- console propre, pas de débordement horizontal.
Corrige et recommence jusqu'à ce que tout soit propre.

## Étape 7 : le jury

Avant de livrer, **cherche d'abord les défauts**, capture par capture, en regardant les images (pas
le code) et en te demandant ce qu'un directeur artistique exigeant dirait. Ceux que le juge du banc
d'essai relève le plus souvent :
- un objet qu'on ne reconnaît pas ou qui a l'air faux (galet, plastique, sable, cylindres empilés) ;
- une matière qui n'est pas la bonne (verre opaque, bois sans fil, métal noir ou blanc qui bave) ;
- un saut entre deux captures (couleur, halo, compteur, apparition sans transition) ;
- un nuage de particules qui ne dessine rien et ressemble à un bug ;
- un texte superposé, illisible, ou un placeholder qui casse la page ;
- un vide : premier écran pauvre, objet minuscule, fin de scène sans rien.
Écris chaque défaut trouvé (capture, quoi, pourquoi) dans `"defauts"`, corrige, recontrôle. Ensuite
seulement, note sur 10 chaque critère :
| Critère | Question |
|---|---|
| Originalité | Est-ce qu'on a déjà vu cette scène ailleurs ? La signature se voit-elle tout de suite ? |
| Pertinence | La 3D raconte-t-elle quelque chose de vrai sur ce métier et cette marque ? |
| Finition | Matières crédibles, lumière soignée, rien de coupé, aucun bug visuel, transitions propres ? |
| Lisibilité | Les textes se lisent, l'appel à l'action est évident, la 3D ne gêne pas ? |
| Fluidité | Aucun à-coup en arrivant sur la scène ni en la traversant (`references/performance.md`) ? |
| Mobile | Aussi beau et lisible en 390×844 qu'en ordinateur ? |
Écris les notes dans `captures-full/jury.json` :
```json
{ "originalite": 8, "pertinence": 9, "finition": 8, "lisibilite": 9, "fluidite": 8, "mobile": 8,
  "defauts": ["desktop-045 : le flacon paraît opaque → verre teinté plus clair, corrigé"],
  "alertes": "desktop 90 % bord droit : le comptoir sort exprès du cadre",
  "notes": "Ce qui marche, ce qui reste à améliorer, en deux phrases." }
```
puis `node tools/check.mjs --cpu <url> ./captures-full --report-only` : le rapport `report.html` réunit
captures, erreurs et notes. Montre-le à la personne à la livraison.
**Moins de 8 sur un critère : améliore et repasse le jury.** Note avec la même exigence que le juge
externe du banc d'essai (8 = digne d'un studio, 10 = exceptionnel) : il a donné 6,1 en moyenne aux
sites de la version 1.9.0. Un 8 se justifie par une capture précise ; un 10 partout au premier essai
veut dire que tu n'as pas assez regardé. Après trois tours d'amélioration, livre en disant
franchement ce qui reste sous 8 et pourquoi.

Si l'outil Agent est disponible et que la personne veut le meilleur résultat, fais aussi noter
les captures par un agent qui n'a pas vu le travail (donne-lui seulement les captures, la demande
et ce tableau), et corrige ce qu'il relève. Sans outil Agent : écris une critique capture par
capture (ce qui gêne, où, pourquoi) avant de noter, puis corrige.

## Étape 8 : livrer

Si la personne veut présenter son site (réseaux sociaux, client, portfolio), propose la vidéo
(`references/tools.md`) : `tools/render.mjs` la calcule image par image, sans aucune saccade, partout (`--mobile` : 1080×1920) :
```bash
node tools/render.mjs --cpu http://127.0.0.1:5180/index.html video.mp4 --section "#ma-scene" --pause 0.33,0.66
```

Donne les fichiers, explique en deux lignes ce que fait la 3D, liste les éléments à remplacer
(photos, chiffres, textes provisoires marqués `[À REMPLACER]`) et la façon d'intégrer
(`references/integration.md`). Copie les modules de `lib/` utilisés, les icônes utilisées, et dans
`licenses/` seulement les licences de ce qui est livré (three.js, Lucide si icônes, Lenis si utilisé,
polices embarquées).

## Jamais

- Reprendre la mise en page, les couleurs ou les textes d'une démo ou d'un projet précédent.
- Inventer des chiffres, des clients ou des avis présentés comme réels.
- Mettre de la 3D partout : une ou deux zones fortes, le reste reste léger et lisible.
- Faire suivre la souris de façon appuyée sans que la personne l'ait demandé.
- En mode complet, livrer sans avoir regardé les captures ni passé le jury.
- Imposer le parcours complet à quelqu'un qui demande un avis ou un petit effet (Étape 0).
- Utiliser une brique juste parce qu'elle existe : chaque effet doit servir la signature ou le message.
