# premium-3d: workflow (Étapes 0-3)

> **Autonomy override (project rule):** never stop for questions or approval. Where this file says "ask" / `AskUserQuestion`, choose the most reasonable assumption, write it at the top of the direction and continue. Ask only about money, irreversible deletion, or a new channel/account.
> **Spend rule:** paid generation (kie.mjs or any paid API) needs explicit spend confirmation; default is no paid asset generation (see local rules in SKILL.md).

## Étape 0 : doser le travail

Avant tout, classe la demande. Le parcours complet (étapes 1 à 8) n'est utile que pour une vraie
scène 3D à livrer. Ne l'impose pas quand la personne veut autre chose.

| Mode | Quand | Ce que tu fais |
|---|---|---|
| **Conseil** | Avis, idées, « quel effet mettre », « est-ce trop », critique d'un site, pas de code demandé | Étapes 2 et 3 seulement : signature, direction en 6 lignes, dosage des effets (ce qu'on garde, ce qu'on enlève, pourquoi). Aucun fichier, aucun outil. |
| **Léger** | Un effet ou une petite section sur un site existant (hover, apparition au scroll, logo qui tourne, fond animé) | Étape 1 réduite (pas de `brand.mjs` si la marque est connue), un seul module de `lib/`, pas de squelette `new.mjs`. Étape 6 : une passe `check.mjs` desktop + mobile. Pas de jury chiffré ni d'agent. |
| **Complet** | Page, landing, hero ou scène 3D à livrer | Étapes 1 à 8, comme décrites ci-dessous. |

Si la demande est floue, pars sur le mode le plus léger qui y répond et propose de monter d'un cran
à la fin. Si un effet 3D n'apporte rien au message, dis-le : un site sobre bien dosé vaut mieux
qu'une 3D gratuite.

## Étape 1 : comprendre la demande

Lis tout ce que la personne a fourni (texte, logo, photos, site existant, captures). Si elle a déjà
un site, extrais sa marque avant toute question (copie `tools/` dans le projet, puis
`npm i playwright` si besoin) :
```bash
node tools/brand.mjs https://site-du-client.fr ./brand
```
`brand/brand.html` montre les couleurs, les polices, le logo (récupéré en SVG quand c'est possible)
et les textes du site : pars de là pour la palette, les polices et les mots du client, et ne
redemande pas ce qui s'y trouve. Relis-le : une couleur peut venir d'un bandeau cookies ou d'un
widget. Puis décide seul des points qui manquent (hypothèses écrites en tête de la direction), parmi : le livrable, le métier et le message principal, les éléments de marque, la stack.

## Étape 2 : choisir le concept

Lis `references/concepts.md` : ce sont des pistes, pas des scènes à reproduire. Imagine deux ou
trois idées pour CE projet, puis garde celle qui raconte le mieux quelque chose de vrai sur ce
métier et cette marque. Une idée forte bien exécutée vaut mieux que cinq effets. La scène, son
déroulé et ses animations sont à concevoir à chaque fois : la boîte à outils ne contient aucune
scène toute faite.

### La signature (obligatoire)
Trouve **un détail que personne d'autre n'aurait**, tiré de cette marque précise, et construis la
scène autour. C'est lui qui rend le site unique. Pistes pour le trouver :
- **la forme** : les particules, la matière ou la caméra dessinent le logo, l'initiale, un objet du
  métier (une goutte pour un plombier, une feuille pour un paysagiste, un grain pour un torréfacteur) ;
- **le geste** : le mouvement imite le métier (un coup de ciseaux, une vague, un pétrissage, une
  pièce qu'on visse, une page qu'on tourne) ;
- **la matière** : celle du produit ou du lieu (cuivre d'un bar, céramique d'un potier, chrome d'un
  garage, verre dépoli d'un cabinet) ;
- **la lumière** : la couleur exacte de la marque, l'heure du métier (aube d'un boulanger, néon d'un
  bar de nuit) ;
- **le contenu** : les vraies photos, le vrai nom, la vraie adresse mis en scène.
Écris la signature en une phrase. Si elle pourrait s'appliquer à n'importe quelle entreprise du
secteur, elle n'est pas assez précise : cherche encore.

### La direction
Écris ensuite une **direction en 6 lignes** (pour toi, et à montrer à la personne si la demande
est floue) :
1. l'histoire en une phrase (ce que la 3D raconte) ;
2. la signature ;
3. le concept et où vit la 3D dans la page ;
4. la palette (tirée du logo ou de la marque) et le fond (clair ou sombre) ;
5. les polices ;
6. les matériaux et le rythme (scroll, temps, interaction).

## Étape 3 : direction artistique

Lis `references/art-direction.md` et applique-le à cette marque. Points clés :
- palette dérivée du logo et du secteur, pas de couleur « par défaut » ;
- fond clair ou sombre selon la marque, pas systématiquement une section noire ;
- polices choisies pour le secteur (la liste par secteur est dans la référence) ;
- mise en page propre au projet (hero plein écran, écran partagé, scène épinglée, carte, bandeau…).
