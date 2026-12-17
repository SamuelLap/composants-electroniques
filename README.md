# Explorateur de composantes

Outil Web pour apprendre à reconnaître les composantes électroniques du DEP 5295 (Électricité) et du DEP 5388 (Électromécanique).

Pour chaque composante, l'élève peut :

- **tourner le modèle 3D** (souris, doigt ou flèches du clavier) et zoomer;
- **cliquer une partie** (patte, bande, languette, broche…) pour savoir à quoi elle sert;
- lire la **fiche** : description, caractéristiques et symbole;
- voir **comment la vérifier au multimètre**;
- voir **où et comment on l'utilise**, avec un exemple de calcul;
- ouvrir la **fiche technique** de la composante seule sur une page, prête à imprimer (bouton 📄 *Fiche technique*);
- se pratiquer avec le **mode défi** : « Trouve la broche 3 », pointage et série de bonnes réponses.

L'outil fonctionne **sans Internet** et **sans installation** : c'est seulement du HTML, du CSS et du JavaScript. Il suffit d'ouvrir `index.html` dans un navigateur.

---

## Où se trouve quoi

| Fichier | Rôle | À modifier? |
|---|---|---|
| `js/config.js` | Titre, sous-titre, pied de page, composante de départ | ✅ Oui, au besoin |
| `js/composantes.js` | **Le catalogue** : toutes les composantes et leurs textes | ✅ Oui, c'est le fichier principal |
| `js/fiches.js` | **Les fiches techniques du cours** (tirées du document Word) | ✅ Oui, quand les fiches changent |
| `fiche.html`, `js/fiche.js`, `css/fiche.css` | Page « fiche seule » à imprimer | Normalement non |
| `outils/convertir_fiches.py` | Transforme le Word des fiches en `js/fiches.js` | Non |
| `js/symboles.js` | Les symboles schématiques (dessins SVG) | Pour ajouter un symbole |
| `js/modeles3d.js` | Les formes 3D | Pour ajouter un nouveau type de boîtier |
| `css/style.css` | Couleurs et mise en page | Pour changer les couleurs (début du fichier) |
| `manifest.webmanifest`, `sw.js`, `js/installation.js`, `icones/` | Installation comme application et mode hors ligne | Normalement non |
| `js/app.js`, `js/visionneuse.js` | Fonctionnement de l'interface et de la 3D | Normalement non |
| `vendor/three.min.js` | Bibliothèque 3D (three.js r158, licence MIT) | Non |

---

## Modifier l'outil directement sur GitHub (sans rien installer)

1. Ouvre le fichier à changer sur github.com (ex. `js/composantes.js`).
2. Clique le crayon ✏️ (« Edit this file ») en haut à droite.
3. Fais la modification.
4. Clique **Commit changes…**, écris une courte description, puis **Commit changes**.
5. Si GitHub Pages est activé, le site se met à jour tout seul en une ou deux minutes.

> Astuce : attention aux virgules et aux guillemets. Si la page devient blanche après une modification, il manque probablement une virgule, un guillemet ou une accolade. Sur github.com, l'historique du fichier (bouton **History**) permet de revenir à la version précédente.

---

## Recettes courantes

### Ajouter une valeur de résistance, de condensateur ou de DEL

Dans `js/composantes.js`, trouve la liste et ajoute une ligne. Le code de couleurs, la tolérance, le calcul de courant et le modèle 3D sont générés automatiquement.

```js
const LISTE_RESISTANCES = [
  ...
  [1e3,   "La plus courante au labo : ..."],
  [1.2e3, ""],          // ← nouvelle ligne : 1,2 kΩ, texte d'utilisation automatique
  ...
];
```

Même principe pour `LISTE_ELECTROLYTIQUES` (capacité, tension, diamètre, hauteur, utilisation) et `LISTE_CERAMIQUES` (code, valeur en pF, utilisation). Pour les DEL, c'est la liste `[["rouge", 0xe02a20, 1.9], ...]` : nom de couleur, couleur 3D, tension directe.

### Indiquer dans quels labos on utilise une composante

Chaque composante a un champ `labos`. Il est vide au départ, donc la section ne s'affiche pas. Écris-y ce que tu veux :

```js
labos: "Labo 4 (bloc d'alimentation) · exercices du chapitre 3"
```

La section « Dans nos labos » apparaît alors dans l'onglet **Utiliser**.

### Corriger ou changer un texte

Cherche la composante par son `id` (ex. `id: "2n3904"`) dans `js/composantes.js` et modifie les champs `description`, `verification`, `utilisation`, ou le texte d'une partie dans `parties`.

### Ajouter une nouvelle composante

Le plus simple : **copier une composante semblable** (même boîtier) et changer ses textes. Par exemple, pour ajouter un régulateur 7809, copie le bloc du 7805 et change le nom, l'`id`, le texte et le marquage.

Règles à respecter :

- L'`id` doit être unique, sans espace ni accent (ex. `"lm7809"`).
- `categorie` doit être un des `id` de la liste `CATEGORIES` en haut du fichier.
- Les clés de `parties` doivent correspondre aux parties du modèle 3D choisi. Les modèles disponibles et leurs parties :

| `modele.type` | Parties cliquables |
|---|---|
| `resistance` | `b1`, `b2`, `b3`, `b4`, `corps`, `fils` |
| `resistanceCiment` | `corps`, `marquage`, `fils` |
| `potentiometre` | `axe`, `corps`, `p1`, `p2`, `p3` |
| `ldr` | `cellule`, `pattes` |
| `ctn` | `tete`, `pattes` |
| `electrolytique` | `boitier`, `bande`, `event`, `plus`, `moins` |
| `ceramique` | `disque`, `code`, `pattes` |
| `diode` (style `noire` ou `verre`) | `anode`, `corps`, `bande`, `cathode` |
| `diode` (style `diac`) | `a1`, `corps`, `a2` |
| `del` | `lentille`, `puce`, `meplat`, `anode`, `cathode` |
| `pont` | `corps`, `plus`, `ca`, `moins` |
| `afficheur7` | `boitier`, `segments`, `point`, `communs`, `broches` |
| `to92`, `to126`, `to220` | `corps`, `p1`, `p2`, `p3` (+ `languette` pour TO-220, `dos` pour TO-126) |
| `dip` (avec `broches: 8`, `14`, `16`…) | `corps`, `encoche`, `p1` à `pN` |
| `relais` | `boitier`, `bobine`, `com`, `nf`, `no` |
| `bouton` | `poussoir`, `corps`, `paireA`, `paireB` |
| `transfo` | `noyau`, `bobinage`, `primaire`, `secondaire`, `prise` |
| `fusible` | `tube`, `element`, `embouts` |
| `moteur` | `carcasse`, `arbre`, `flasque`, `bornes` |
| `piezo` | `boitier`, `plus`, `moins` |
| `fourche` | `corps`, `fente`, `emetteur`, `recepteur`, `pattesDel`, `pattesPhoto` |
| `tcrt5000` | `corps`, `del`, `photo`, `pattesDel`, `pattesPhoto` |
| `arduino` | `carte`, `usb`, `jack`, `numeriques`, `analogiques`, `alim`, `micro`, `reset`, `del13` |

Pour un circuit intégré, la fonction `partiesCI(...)` crée les parties des broches à partir d'une simple liste (voir le NE555).

### Mettre à jour les fiches techniques

Le contenu des fiches vient du document Word *Fiches techniques* et se trouve dans `js/fiches.js`. Trois façons de le mettre à jour :

1. **Le plus simple :** modifier le document Word, puis le redonner à Claude en lui demandant de mettre les fiches à jour dans le dépôt.
2. **Soi-même avec le script** (il faut [pandoc](https://pandoc.org) et le module Python `beautifulsoup4`) :
   ```
   python3 outils/convertir_fiches.py "Fiches_Techniques.docx"
   ```
   Le script réécrit `js/fiches.js` au complet et affiche la liste des fiches trouvées.
3. **Petite correction rapide :** modifier le texte directement dans `js/fiches.js` sur github.com (c'est du HTML entre accents graves `` ` ``). Attention : cette correction sera écrasée à la prochaine conversion du Word, alors faites-la aussi dans le Word.

Règles pour le document Word :

- Chaque fiche commence par un **Titre 1** (ex. « 10. Timer 555 »). Son identifiant est fabriqué à partir du titre, sans le numéro : `timer-555-ne555-lm555`.
- Les sous-sections sont des **Titre 2** (ex. « 9.3 — Drivers de triac MOC301x »).
- Les images du Word ne sont **pas** reprises : plusieurs viennent de sites Web et ne peuvent pas être republiées. La page de la fiche affiche le symbole de l'outil.
- Si on renomme un Titre 1, il faut corriger son identifiant dans `LIENS_FICHES`.

**Relier une composante à sa fiche :** à la fin de `js/composantes.js`, la liste `LIENS_FICHES` associe chaque composante à une fiche, et au besoin à une sous-section :

```js
"moc3021": ["opto-coupleurs", "9.3"],   // n'affiche que la description et la section 9.3
"ne555":   ["timer-555-ne555-lm555"],   // affiche toute la fiche
```

Une composante qui n'est pas dans cette liste a quand même sa page : la fiche est alors construite avec les informations de l'explorateur (caractéristiques, brochage, vérification, utilisation).

Adresses utiles :

- `fiche.html` : liste de toutes les fiches
- `fiche.html?id=ne555` : fiche d'une composante
- `fiche.html?fiche=opto-coupleurs` : une fiche complète du cours

### Changer le titre ou la composante de départ

Tout est dans `js/config.js`.

### Changer les couleurs

Au début de `css/style.css`, section « Couleurs » : change `--accent` (boutons et titres) ou `--surbrillance` (partie choisie).

---

## Publier pour les élèves (GitHub Pages)

1. Sur la page du dépôt : **Settings** → **Pages**.
2. Sous « Build and deployment », choisis **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
3. Après une ou deux minutes, le site est en ligne à :
   **https://samuellap.github.io/composants-electroniques/**

### Installer l'outil comme une application

Une fois le site en ligne (GitHub Pages), les élèves peuvent installer l'outil sur leur appareil. Il s'ouvre alors dans sa propre fenêtre, avec son icône, et **fonctionne sans Internet**.

- **Ordinateur ou Chromebook (Chrome, Edge) :** cliquer le bouton **⬇ Installer l'application** en haut à droite, ou l'icône d'installation dans la barre d'adresse.
- **Android (Chrome) :** menu **⋮** → **Installer l'application** (ou « Ajouter à l'écran d'accueil »).
- **iPhone / iPad (Safari) :** bouton **Partager** → **Sur l'écran d'accueil**.

Les mises à jour publiées sur GitHub arrivent toutes seules : l'application garde une copie des fichiers et la rafraîchit en arrière-plan quand Internet est disponible (la nouveauté paraît à l'ouverture suivante). Les fichiers qui gèrent ça : `manifest.webmanifest`, `sw.js`, `js/installation.js` et le dossier `icones/`.

> L'installation ne fonctionne que sur le site en ligne, pas en ouvrant `index.html` directement depuis un dossier.

### Envoyer un lien vers une composante précise

Chaque composante a sa propre adresse : il suffit d'ajouter `#` et son `id` à la fin du lien. Le bouton **Copier le lien** sous le modèle 3D le fait pour toi.

Exemples :

- `https://samuellap.github.io/composants-electroniques/#ne555`
- `https://samuellap.github.io/composants-electroniques/#2n3904`
- `https://samuellap.github.io/composants-electroniques/#r4700` (résistance de 4,7 kΩ)

---

## Essayer une modification sur son ordinateur

Télécharge le dépôt (**Code** → **Download ZIP**), décompresse-le et double-clique sur `index.html`. Pas besoin de serveur ni d'installation.

---

## Notes

- Les modèles 3D sont **simplifiés** : ils servent à reconnaître les parties, pas à mesurer. Les brochages suivent les fiches techniques courantes, mais certains varient selon le fabricant (ex. 2N2222A en TO-92) : on le rappelle aux élèves dans les fiches.
- La bibliothèque 3D est [three.js](https://threejs.org) (licence MIT, voir `vendor/LICENSE-three.txt`). Elle est copiée dans le dépôt pour que l'outil fonctionne même si le réseau de l'école bloque les sites externes.
