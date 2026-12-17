/* ==========================================================================
   composantes.js — LE CATALOGUE
   C'est ici qu'on ajoute, enlève ou modifie des composantes.

   Chaque composante est un objet { … } avec ces champs :
     id            identifiant unique, sans espace (sert aussi dans le lien #id)
     categorie     id d'une catégorie de la liste CATEGORIES ci-dessous
     groupe        sous-titre dans le catalogue (ex. "Bipolaires")
     nom           nom complet affiché en titre
     court         nom court affiché dans le catalogue
     resume        une ligne : valeurs principales
     boitier       type de boîtier (TO-92, DIP-8…)
     symbole       nom d'un symbole de js/symboles.js
     modele        { type: "…", … } : forme 3D (voir js/modeles3d.js)
     description   à quoi ça ressemble, comment ça marche
     caracteristiques  liste de paires ["Nom", "Valeur"]
     parties       les parties cliquables du modèle 3D :
                   { cle: { nom, repere, texte } }
                   La « cle » doit correspondre à une partie du modèle 3D.
     verification  comment vérifier au multimètre
     utilisation   où et comment on s'en sert
     labos         (facultatif) dans quels labos du cours on la retrouve.
                   Laisser "" : la section ne s'affiche pas.

   Astuce : pour ajouter une résistance, un condensateur ou une DEL,
   il suffit d'ajouter une ligne dans la liste correspondante plus bas.
   ========================================================================== */

/* ---------- Catégories (ordre d'affichage des puces du catalogue) ---------- */
const CATEGORIES = [
  { id: "resistances",   nom: "Résistances" },
  { id: "condensateurs", nom: "Condensateurs" },
  { id: "diodes",        nom: "Diodes et DEL" },
  { id: "transistors",   nom: "Transistors" },
  { id: "thyristors",    nom: "Thyristors" },
  { id: "regulateurs",   nom: "Régulateurs" },
  { id: "optos",         nom: "Optoélectronique" },
  { id: "ci",            nom: "Circuits intégrés" },
  { id: "electromeca",   nom: "Électromécanique" }
];

const COMPOSANTES = [];
const ajouter = (c) => COMPOSANTES.push(c);
const N = Outils.nombre;

/* ==========================================================================
   RÉSISTANCES FIXES ¼ W
   Pour ajouter une valeur : ajouter une ligne [valeur en ohms, "utilisation"].
   Laisser l'utilisation vide ("") pour un texte généré automatiquement.
   ========================================================================== */
const LISTE_RESISTANCES = [
  [10,    "Petite résistance série pour limiter un courant d'appel ou mesurer un courant (la tension à ses bornes divisée par 10 donne le courant)."],
  [47,    ""],
  [100,   "Limitation de courant de grille d'un MOSFET ou de gâchette; petite charge de test."],
  [220,   "Valeur classique pour une DEL sous 5 V (Arduino) : environ 13 mA avec une DEL rouge."],
  [330,   "DEL sous 5 V quand on veut moins de courant (environ 9 mA) ; souvent utilisée avec les afficheurs 7 segments."],
  [470,   "DEL sous 9 à 12 V à faible courant; limitation de la DEL d'un optocoupleur."],
  [560,   ""],
  [680,   ""],
  [1e3,   "La plus courante au labo : DEL sous 12 V, résistance de base, de gâchette ou de charge."],
  [1.5e3, ""],
  [2.2e3, "Résistance de base d'un 2N3904 commandé par une sortie de 5 V."],
  [3.3e3, ""],
  [4.7e3, "Résistance de rappel (pull-up) sur une entrée d'Arduino ou de CI logique; résistance de base."],
  [6.8e3, ""],
  [1e4,   "Diviseur de tension avec une LDR ou une thermistance; résistance de rappel (pull-down) d'un bouton."],
  [2.2e4, ""],
  [4.7e4, "Résistance de temporisation (Ra, Rb) d'un NE555."],
  [1e5,   "Temporisation du NE555 pour des délais plus longs; résistance de rétroaction d'un ampli-op."],
  [2.2e5, ""],
  [4.7e5, ""],
  [1e6,   "Décharge de la grille d'un MOSFET; temporisation de plusieurs secondes avec un NE555."]
];

LISTE_RESISTANCES.forEach(([valeur, usage]) => {
  const v = Outils.ohms(valeur);
  const code = Outils.codeCouleurs(valeur);
  const min = Outils.ohms(valeur * 0.95), max = Outils.ohms(valeur * 1.05);
  const i12 = 12 / valeur, p12 = 144 / valeur;
  const noms = code.bandes.map((b) => b.nom);
  ajouter({
    id: "r" + valeur,
    categorie: "resistances", groupe: "Fixes ¼ W",
    nom: "Résistance " + v, court: v,
    resume: "Carbone · ¼ W · ±5 %", boitier: "Axial",
    symbole: "resistance",
    modele: { type: "resistance", couleurs: code.bandes.map((b) => b.hex) },
    description: `Résistance fixe de ${v}. On lit sa valeur avec les quatre bandes de couleur : on tient la bande or à droite et on lit de gauche à droite.`,
    caracteristiques: [
      ["Valeur", v], ["Couleurs", noms.join(" · ")], ["Tolérance", "±5 %"],
      ["Lecture acceptable", min + " à " + max], ["Puissance max.", "0,25 W"],
      ["Série", Outils.serie(valeur) || "Hors série"]
    ],
    parties: {
      b1: { nom: "Bande 1 : " + noms[0], repere: "1er chiffre = " + code.chiffre1, texte: "La première bande donne le premier chiffre de la valeur." },
      b2: { nom: "Bande 2 : " + noms[1], repere: "2e chiffre = " + code.chiffre2, texte: `La deuxième bande donne le deuxième chiffre. Ensemble : ${code.chiffre1}${code.chiffre2}.` },
      b3: { nom: "Bande 3 : " + noms[2], repere: "Multiplicateur " + Outils.texteMultiplicateur(code.exposant), texte: `On multiplie ${code.chiffre1}${code.chiffre2} ${Outils.texteMultiplicateur(code.exposant)}, ce qui donne ${v}.` },
      b4: { nom: "Bande 4 : or", repere: "Tolérance ±5 %", texte: "La valeur réelle peut être jusqu'à 5 % plus haute ou plus basse que la valeur indiquée. Argent = ±10 %, brun = ±1 %." },
      corps: { nom: "Corps", repere: "Céramique + carbone", texte: "Un petit cylindre de céramique couvert d'une couche de carbone. La taille du corps donne une idée de la puissance qu'il peut dissiper." },
      fils: { nom: "Fils", repere: "Sans polarité", texte: "Les deux fils sont pareils : une résistance se branche dans un sens comme dans l'autre." }
    },
    verification: `Ohmmètre, circuit hors tension, au moins une patte sortie du circuit (sinon on mesure aussi ce qui est en parallèle). On doit lire entre ${min} et ${max}. Ne pas tenir les deux pointes avec les doigts : le corps humain fausse la lecture des grandes valeurs.`,
    utilisation: (usage ? usage + " " : "") + `Exemple de calcul sous 12 V : I = 12 ÷ ${N(valeur, 1)} = ${Outils.amperes(i12)} et P = V² ÷ R = ${Outils.watts(p12)}${p12 > 0.25 ? " : trop pour une ¼ W, il faut une résistance de puissance." : " : correct pour une ¼ W."}`,
    labos: ""
  });
});

/* ---------- Résistance de puissance ---------- */
ajouter({
  id: "r-ciment-10w", categorie: "resistances", groupe: "Puissance",
  nom: "Résistance de puissance 10 Ω 10 W", court: "10 Ω · 10 W",
  resume: "Bobinée · 10 W · ±5 %", boitier: "Céramique rectangulaire",
  symbole: "resistance",
  modele: { type: "resistanceCiment", texte: ["10W 10ΩJ"] },
  description: "Fil résistif enroulé sur un support, puis noyé dans un boîtier de céramique. La valeur et la puissance sont écrites en clair sur le boîtier.",
  caracteristiques: [["Valeur", "10 Ω"], ["Puissance", "10 W"], ["Tolérance (J)", "±5 %"], ["Technologie", "Bobinée"]],
  parties: {
    corps: { nom: "Boîtier céramique", repere: "Dissipe la chaleur", texte: "La céramique isole le fil et évacue la chaleur. En service, le boîtier peut devenir assez chaud pour brûler la peau." },
    marquage: { nom: "Marquage", repere: "10W 10ΩJ", texte: "Puissance, valeur et tolérance. La lettre J veut dire ±5 %, K = ±10 %." },
    fils: { nom: "Fils", repere: "Sans polarité", texte: "Fils plus gros que ceux d'une ¼ W pour supporter le courant." }
  },
  verification: "Ohmmètre, hors tension : 9,5 à 10,5 Ω. Penser à soustraire la résistance des cordons (mettre les pointes en contact pour la connaître).",
  utilisation: "Charge de test pour un bloc d'alimentation, ou résistance série quand le courant est élevé. Sous 9 V : I = 0,9 A et P = 8,1 W, presque sa limite.",
  labos: ""
});

/* ---------- Potentiomètres ---------- */
[[1e3, "B1K"], [1e4, "B10K"], [1e5, "B100K"]].forEach(([valeur, marque]) => {
  const v = Outils.ohms(valeur);
  ajouter({
    id: "pot" + valeur, categorie: "resistances", groupe: "Variables",
    nom: "Potentiomètre " + v, court: "Pot. " + v,
    resume: "Linéaire · " + marque, boitier: "Rotatif 16 mm",
    symbole: "potentiometre",
    modele: { type: "potentiometre", texte: marque },
    description: "Résistance variable à trois broches. En tournant l'axe, on déplace un curseur sur une piste de carbone. Le « B » du marquage veut dire variation linéaire (« A » = logarithmique, pour l'audio).",
    caracteristiques: [["Valeur totale", v], ["Variation", "Linéaire (B)"], ["Rotation", "≈ 300°"], ["Puissance", "0,2 W"]],
    parties: {
      axe: { nom: "Axe", repere: "Se tourne", texte: "On tourne l'axe pour déplacer le curseur sur la piste." },
      corps: { nom: "Boîtier", repere: "Piste de " + v, texte: "La piste résistive en forme de fer à cheval est cachée dans le boîtier." },
      p1: { nom: "Broche 1", repere: "Extrémité", texte: `Un bout de la piste. Entre 1 et 3, on a toujours ${v}.` },
      p2: { nom: "Broche 2 (milieu)", repere: "Curseur", texte: "Le curseur. C'est la broche « réglable » : sa tension varie quand on tourne l'axe." },
      p3: { nom: "Broche 3", repere: "Extrémité", texte: "L'autre bout de la piste. Inverser 1 et 3 inverse le sens de réglage." }
    },
    verification: `Ohmmètre entre 1 et 3 : ${v} fixe. Entre 2 et 1 : la valeur doit monter ou descendre en douceur en tournant, sans sauter à OL (sinon la piste est usée).`,
    utilisation: "Branché en diviseur de tension (1 au +, 3 à la masse, 2 vers l'entrée), il donne une tension réglable : consigne d'un comparateur, entrée analogique d'un Arduino, réglage d'un seuil.",
    labos: ""
  });
});

/* ---------- Capteurs résistifs ---------- */
ajouter({
  id: "ldr", categorie: "resistances", groupe: "Capteurs",
  nom: "Photorésistance (LDR)", court: "Photorésistance",
  resume: "Cellule au sulfure de cadmium", boitier: "Disque 5 mm",
  symbole: "ldr",
  modele: { type: "ldr" },
  description: "Sa résistance baisse quand elle reçoit plus de lumière. On s'en sert comme capteur de lumière simple et peu coûteux.",
  caracteristiques: [["Noirceur", "≈ 0,5 à 1 MΩ"], ["Lumière du local", "≈ 5 à 20 kΩ"], ["Plein soleil", "< 1 kΩ"], ["Polarité", "Aucune"]],
  parties: {
    cellule: { nom: "Surface sensible", repere: "Motif en serpentin", texte: "La piste orangée en zigzag est la couche sensible à la lumière. Plus elle est longue, plus la cellule est sensible." },
    pattes: { nom: "Pattes", repere: "Sans polarité", texte: "Les deux pattes sont interchangeables." }
  },
  verification: "Ohmmètre : cacher la cellule avec le doigt, puis l'éclairer avec une lampe de poche. La valeur doit changer beaucoup (au moins 10 fois).",
  utilisation: "Montée en diviseur de tension avec une résistance fixe de 10 kΩ : la tension au point milieu varie avec la lumière. On envoie ce point à un comparateur (LM358) ou à une entrée analogique (Arduino) pour allumer une lumière à la noirceur.",
  labos: ""
});
ajouter({
  id: "ctn10k", categorie: "resistances", groupe: "Capteurs",
  nom: "Thermistance CTN 10 kΩ", court: "Thermistance CTN",
  resume: "10 kΩ à 25 °C · B = 3950", boitier: "Goutte époxy",
  symbole: "ctn",
  modele: { type: "ctn" },
  description: "Résistance dont la valeur baisse quand la température monte (CTN = coefficient de température négatif). On l'appelle aussi NTC en anglais.",
  caracteristiques: [["R à 25 °C", "10 kΩ"], ["Coefficient B", "3950 K"], ["À 0 °C", "≈ 33 kΩ"], ["À 50 °C", "≈ 3,6 kΩ"], ["Polarité", "Aucune"]],
  parties: {
    tete: { nom: "Tête", repere: "Élément sensible", texte: "La petite goutte contient la pastille semi-conductrice. C'est elle qu'il faut mettre en contact avec ce qu'on veut mesurer." },
    pattes: { nom: "Pattes", repere: "Sans polarité", texte: "Interchangeables. Souvent isolées par un vernis : gratter le bout avant de souder." }
  },
  verification: "Ohmmètre à la température de la pièce (≈ 22 °C) : un peu plus de 10 kΩ. Serrer la tête entre les doigts : la valeur doit descendre lentement.",
  utilisation: "En diviseur de tension avec une 10 kΩ fixe : la tension au point milieu suit la température. Sert à déclencher un ventilateur ou une alarme de surchauffe avec un comparateur ou un Arduino.",
  labos: ""
});

/* ==========================================================================
   CONDENSATEURS
   ========================================================================== */
/* Électrolytiques : [capacité µF, tension V, diamètre mm, hauteur mm, utilisation] */
const LISTE_ELECTROLYTIQUES = [
  [1,    50, 5,   11, "Temporisation courte avec un NE555 (avec 100 kΩ : environ 0,1 s en monostable)."],
  [10,   50, 5,   11, "Condensateur de sortie d'un régulateur 78xx; temporisation du NE555."],
  [100,  25, 6.3, 11, "Temporisation de quelques secondes avec le NE555; petit filtrage."],
  [470,  25, 10,  16, "Filtrage après un pont redresseur pour une petite charge."],
  [1000, 25, 10,  20, "Filtrage principal d'un bloc d'alimentation de 12 V (environ 0,5 A)."],
  [2200, 35, 13,  25, "Filtrage d'une alimentation qui débite plus de courant : moins d'ondulation."]
];
LISTE_ELECTROLYTIQUES.forEach(([uf, volts, d, h, usage]) => {
  const c = uf + " µF";
  ajouter({
    id: "ce" + uf, categorie: "condensateurs", groupe: "Électrolytiques",
    nom: "Condensateur électrolytique " + c, court: c,
    resume: volts + " V · ±20 %", boitier: `Radial ${N(d, 1)} × ${h} mm`,
    symbole: "electrolytique",
    modele: { type: "electrolytique", diametre: d, hauteur: h, texte: [uf + "µF", volts + "V"] },
    description: "Condensateur polarisé de grande capacité. La borne négative est marquée par une bande de signes « − » sur le boîtier et par la patte la plus courte.",
    caracteristiques: [["Capacité", c], ["Tolérance", "±20 %"], ["Tension max.", volts + " V c.c."], ["Polarisé", "Oui"], ["Format", `Ø ${N(d, 1)} × ${h} mm`]],
    parties: {
      boitier: { nom: "Boîtier en aluminium", repere: c + " · " + volts + " V", texte: `Toujours choisir une tension max. plus haute que la tension du circuit (règle pratique : au moins 1,5 fois). Ici : ${volts} V max.` },
      bande: { nom: "Bande « − »", repere: "Côté négatif", texte: "La bande avec les signes moins est vis-à-vis de la patte négative." },
      event: { nom: "Évent", repere: "Rainures sur le dessus", texte: "Les rainures cèdent si le condensateur surchauffe (inversion de polarité, surtension) pour éviter qu'il éclate. Un évent bombé = condensateur à remplacer." },
      plus: { nom: "Patte +", repere: "Patte longue", texte: "Se branche du côté le plus positif du circuit." },
      moins: { nom: "Patte −", repere: "Patte courte", texte: "Se branche du côté le plus négatif (souvent la masse)." }
    },
    verification: `Décharger d'abord le condensateur (résistance de 1 kΩ entre les pattes quelques secondes). Multimètre en mode capacité (−|(−), pointe rouge sur le + : entre ${N(uf * 0.8, 1)} et ${N(uf * 1.2, 1)} µF.`,
    utilisation: usage + " Rappel : la constante de temps τ = R × C; le condensateur est presque chargé après 5 τ.",
    labos: ""
  });
});

/* Céramiques : [code, valeur en pF, utilisation] */
const LISTE_CERAMIQUES = [
  ["22",  22,     "Condensateurs de l'oscillateur à quartz d'un microcontrôleur (2 × 22 pF sur la carte Arduino)."],
  ["103", 10000,  "Découplage de la broche 5 du NE555 vers la masse : stabilise ses seuils."],
  ["104", 100000, "Découplage : un 100 nF près de la broche d'alimentation de chaque circuit intégré, et à l'entrée et la sortie des régulateurs."]
];
LISTE_CERAMIQUES.forEach(([code, pf, usage]) => {
  const texte = pf >= 1000 ? N(pf / 1000, 1) + " nF" : pf + " pF";
  const lecture = code.length === 3
    ? `${code.slice(0, 2)} suivi de ${code[2]} zéro${code[2] > 1 ? "s" : ""} = ${pf.toLocaleString("fr-CA")} pF = ${texte}`
    : `Deux chiffres seulement : la valeur est directement en pF, donc ${texte}`;
  ajouter({
    id: "cc" + code, categorie: "condensateurs", groupe: "Céramiques",
    nom: "Condensateur céramique " + texte, court: texte,
    resume: "Code " + code + " · 50 V", boitier: "Disque radial",
    symbole: "condensateur",
    modele: { type: "ceramique", code },
    description: "Petit condensateur non polarisé. Sa valeur est écrite avec un code : deux chiffres, puis le nombre de zéros à ajouter, en picofarads.",
    caracteristiques: [["Code", code], ["Capacité", texte], ["Tension max.", "50 V"], ["Polarisé", "Non"]],
    parties: {
      disque: { nom: "Disque", repere: "Céramique", texte: "Deux électrodes séparées par une mince couche de céramique, le tout enrobé de résine." },
      code: { nom: "Code « " + code + " »", repere: "En picofarads", texte: lecture + "." },
      pattes: { nom: "Pattes", repere: "Sans polarité", texte: "Se branche dans les deux sens." }
    },
    verification: `Mode capacité, hors circuit : environ ${texte}. Les petites valeurs (moins de 100 pF) sont difficiles à mesurer avec un multimètre ordinaire.`,
    utilisation: usage,
    labos: ""
  });
});

/* ==========================================================================
   DIODES
   ========================================================================== */
[["1N4001", 50, "Redressement à basse tension (transformateur 12 V ou 24 V)."],
 ["1N4007", 1000, "Même diode que la 1N4001, mais tient 1000 V en inverse. Au labo, on la garde souvent comme diode « à tout faire » : redressement et diode de roue libre."]
].forEach(([ref, vrrm, usage]) => {
  ajouter({
    id: ref.toLowerCase(), categorie: "diodes", groupe: "Redressement",
    nom: "Diode de redressement " + ref, court: ref,
    resume: vrrm + " V · 1 A", boitier: "DO-41",
    symbole: "diode",
    modele: { type: "diode", style: "noire" },
    description: "Diode au silicium. Elle laisse passer le courant de l'anode vers la cathode et le bloque dans l'autre sens. La bande grise est du côté de la cathode, comme la barre du symbole.",
    caracteristiques: [["Tension inverse max.", vrrm + " V"], ["Courant moyen", "1 A"], ["Chute directe", "≈ 0,7 V (1 V à 1 A)"], ["Pointe de courant", "30 A"]],
    parties: {
      anode: { nom: "Anode (A)", repere: "Côté sans bande", texte: "Le courant conventionnel entre par l'anode quand la diode conduit." },
      corps: { nom: "Corps", repere: "Jonction PN", texte: `Le numéro ${ref} est imprimé dessus. Toute la famille 1N4001 à 1N4007 a la même forme : seule la tension inverse change.` },
      bande: { nom: "Bande grise", repere: "Repère de cathode", texte: "La bande correspond à la barre du symbole." },
      cathode: { nom: "Cathode (K)", repere: "Côté bande", texte: "Le courant ressort par la cathode." }
    },
    verification: "Mode diode (▶|). Pointe rouge sur l'anode, noire sur la cathode : 0,5 à 0,7 V. Inversé : OL. Près de 0 V dans les deux sens = diode en court-circuit; OL dans les deux sens = diode ouverte.",
    utilisation: usage + " Diode de roue libre : en inverse aux bornes d'une bobine de relais ou d'un moteur, elle absorbe la surtension à la coupure.",
    labos: ""
  });
});
ajouter({
  id: "1n4148", categorie: "diodes", groupe: "Redressement",
  nom: "Diode de signal 1N4148", court: "1N4148",
  resume: "100 V · 200 mA · rapide", boitier: "DO-35 verre",
  symbole: "diode",
  modele: { type: "diode", style: "verre", couleurVerre: 0xd9a066 },
  description: "Petite diode rapide en boîtier de verre. Elle commute très vite mais supporte peu de courant : elle ne remplace pas une 1N4001 dans un bloc d'alimentation.",
  caracteristiques: [["Tension inverse max.", "100 V"], ["Courant continu", "200 mA"], ["Chute directe", "≈ 0,6 à 0,7 V"], ["Temps de recouvrement", "4 ns"]],
  parties: {
    anode: { nom: "Anode (A)", repere: "Côté sans bande", texte: "Entrée du courant." },
    corps: { nom: "Boîtier de verre", repere: "DO-35", texte: "Le verre laisse voir la puce. Fragile : ne pas plier les pattes trop près du corps." },
    bande: { nom: "Bande noire", repere: "Repère de cathode", texte: "Indique la cathode." },
    cathode: { nom: "Cathode (K)", repere: "Côté bande", texte: "Sortie du courant." }
  },
  verification: "Mode diode : 0,5 à 0,7 V dans le sens direct, OL en inverse.",
  utilisation: "Protection d'entrée, portes logiques à diodes, diode de roue libre sur un petit relais (bobine de moins de 100 mA).",
  labos: ""
});

/* Zener : [référence, Vz, courant de test IZT en mA] */
[["1N4733A", 5.1, 49], ["1N4742A", 12, 21]].forEach(([ref, vz, izt]) => {
  ajouter({
    id: ref.toLowerCase(), categorie: "diodes", groupe: "Zener",
    nom: "Diode zener " + ref, court: ref,
    resume: "Vz = " + N(vz, 1) + " V · 1 W", boitier: "DO-41 verre",
    symbole: "zener",
    modele: { type: "diode", style: "verre", couleurVerre: 0xe08a3c, grosse: true },
    description: "Diode faite pour travailler en inverse. Une fois sa tension zener atteinte, elle garde la tension presque constante à ses bornes : c'est un régulateur très simple.",
    caracteristiques: [["Tension zener", N(vz, 1) + " V ±5 %"], ["Puissance max.", "1 W"], ["Courant de test", izt + " mA"], ["Courant max.", "≈ " + Math.round(1000 / vz) + " mA"]],
    parties: {
      anode: { nom: "Anode (A)", repere: "Vers la masse", texte: "En régulation, l'anode va du côté négatif : la zener est branchée « à l'envers »." },
      corps: { nom: "Boîtier de verre", repere: ref, texte: "Le numéro est imprimé en petit sur le verre; une loupe aide." },
      bande: { nom: "Bande noire", repere: "Repère de cathode", texte: "Du côté positif en régulation." },
      cathode: { nom: "Cathode (K)", repere: "Vers le +", texte: "Reliée au point à réguler, après la résistance série." }
    },
    verification: `Mode diode : environ 0,7 V en direct et OL en inverse (le multimètre ne fournit pas ${N(vz, 1)} V). Pour vérifier Vz : alimenter en inverse à travers 1 kΩ avec une source plus haute que Vz et mesurer la tension aux bornes.`,
    utilisation: `Régulateur zener : résistance série Rs, puis zener en parallèle avec la charge. Rs = (Ve − Vz) ÷ (Iz + Icharge). Exemple sous 15 V, Iz = ${izt} mA, sans charge : Rs = (15 − ${N(vz, 1)}) ÷ ${izt} mA ≈ ${Math.round((15 - vz) / izt * 1000)} Ω.`,
    labos: ""
  });
});

/* DEL : [couleur, hex 3D, VF typique] */
[["rouge", 0xe02a20, 1.9], ["jaune", 0xf3c316, 2.1], ["verte", 0x2cbf45, 2.2], ["bleue", 0x2f6bff, 3.1]].forEach(([couleur, hex, vf]) => {
  const r5 = (5 - vf) / 0.015, r12 = (12 - vf) / 0.015;
  ajouter({
    id: "del-" + couleur, categorie: "diodes", groupe: "DEL",
    nom: "DEL " + couleur + " 5 mm", court: "DEL " + couleur,
    resume: "VF ≈ " + N(vf, 1) + " V · 20 mA max.", boitier: "5 mm (T-1¾)",
    symbole: "del",
    modele: { type: "del", couleur: hex },
    description: "Diode électroluminescente. Elle s'allume en direct, mais il faut TOUJOURS limiter son courant avec une résistance en série, sinon elle brûle en une fraction de seconde.",
    caracteristiques: [["Tension directe", "≈ " + N(vf, 1) + " V"], ["Courant conseillé", "10 à 15 mA"], ["Courant max.", "20 mA"], ["Tension inverse max.", "5 V"]],
    parties: {
      lentille: { nom: "Lentille", repere: "Époxy teinté", texte: "L'époxy protège la puce et diffuse la lumière." },
      puce: { nom: "Puce et cuvette", repere: "Côté cathode", texte: "La grosse pièce métallique à l'intérieur (la cuvette) porte la puce : elle est presque toujours du côté de la cathode." },
      meplat: { nom: "Méplat", repere: "Côté cathode", texte: "Le rebord de la DEL est plat du côté de la cathode. Pratique quand les pattes ont été coupées." },
      anode: { nom: "Anode (A)", repere: "Patte longue", texte: "Se branche vers le + (après la résistance)." },
      cathode: { nom: "Cathode (K)", repere: "Patte courte", texte: "Se branche vers la masse." }
    },
    verification: "Mode diode, rouge sur l'anode : la DEL s'allume faiblement et on lit environ " + N(vf, 1) + " V (certains multimètres affichent OL pour une DEL bleue, leur tension de test est trop basse). Inversé : OL.",
    utilisation: `R = (Vsource − VF) ÷ I. À 15 mA : sous 5 V, (5 − ${N(vf, 1)}) ÷ 0,015 = ${Math.round(r5)} Ω, on prend la valeur normalisée proche; sous 12 V, ${Math.round(r12)} Ω.`,
    labos: ""
  });
});

ajouter({
  id: "pont-redresseur", categorie: "diodes", groupe: "Autres",
  nom: "Pont redresseur", court: "Pont redresseur",
  resume: "4 diodes · 4 A · 600 V", boitier: "En ligne (GBU)",
  symbole: "pont",
  modele: { type: "pont" },
  description: "Quatre diodes déjà branchées en pont dans un seul boîtier. Il change le courant alternatif en courant continu pulsé, en utilisant les deux alternances.",
  caracteristiques: [["Courant moyen", "4 A"], ["Tension inverse", "600 V"], ["Chute de tension", "≈ 1,4 V (2 diodes)"], ["Fréquence de sortie", "120 Hz"]],
  parties: {
    corps: { nom: "Boîtier", repere: "Symboles moulés", texte: "Les signes + ~ ~ − sont moulés au-dessus de chaque broche." },
    plus: { nom: "Broche +", repere: "Sortie +", texte: "Va vers le + du condensateur de filtrage." },
    ca: { nom: "Broches ~", repere: "Entrées c.a.", texte: "Reçoivent le secondaire du transformateur. Le sens n'a pas d'importance." },
    moins: { nom: "Broche −", repere: "Sortie −", texte: "Devient la masse (0 V) du montage." }
  },
  verification: "Mode diode : noire sur +, rouge sur chaque ~ : ≈ 0,5 V. Rouge sur −, noire sur chaque ~ : ≈ 0,5 V. Entre les deux ~ : OL dans les deux sens. Une lecture près de 0 V = diode en court-circuit.",
  utilisation: "Bloc d'alimentation : transformateur → pont → condensateur → régulateur. Tension crête à la sortie ≈ (Vsecondaire efficace × 1,414) − 1,4 V. Ex. : 12 V c.a. donne environ 15,5 V c.c. à vide.",
  labos: ""
});

ajouter({
  id: "afficheur7", categorie: "diodes", groupe: "Autres",
  nom: "Afficheur 7 segments", court: "Afficheur 7 seg.",
  resume: "Cathode commune · rouge", boitier: "10 broches",
  symbole: "afficheur7",
  modele: { type: "afficheur7" },
  description: "Huit DEL dans un même boîtier : sept segments (a à g) et un point. En cathode commune, toutes les cathodes sont reliées à la masse et on allume un segment en mettant son anode au +, à travers une résistance.",
  caracteristiques: [["Type", "Cathode commune"], ["Broches communes", "3 et 8"], ["VF par segment", "≈ 2 V"], ["Courant par segment", "10 à 15 mA"]],
  parties: {
    boitier: { nom: "Boîtier", repere: "Point en bas à droite", texte: "Le point décimal est en bas à droite : il aide à placer l'afficheur dans le bon sens." },
    segments: { nom: "Segments a à g", repere: "7 DEL", texte: "a en haut, puis b, c, d, e, f dans le sens horaire, et g au centre." },
    point: { nom: "Point décimal (DP)", repere: "Broche 5", texte: "Une huitième DEL." },
    communs: { nom: "Broches communes", repere: "Broches 3 et 8", texte: "Reliées ensemble à l'intérieur. En cathode commune : à la masse. Un afficheur à anode commune se branche à l'inverse (commun au +)." },
    broches: { nom: "Broches des segments", repere: "1-2-4-5-6-7-9-10", texte: "Une broche par segment. Il faut une résistance par segment, pas une seule sur le commun (sinon la luminosité change selon le chiffre affiché)." }
  },
  verification: "Mode diode : pointe noire sur une broche commune (3 ou 8), rouge sur une broche de segment : le segment s'allume faiblement. Ça permet aussi de trouver le brochage d'un afficheur inconnu.",
  utilisation: "Commandé par un décodeur (CD4511), un CD4017 pour un chenillard, ou directement par les sorties d'un Arduino avec une résistance de 220 à 330 Ω par segment.",
  labos: ""
});

ajouter({
  id: "db3", categorie: "thyristors", groupe: "Déclenchement",
  nom: "Diac DB3", court: "Diac DB3",
  resume: "Retournement ≈ 32 V", boitier: "DO-35 verre",
  symbole: "diac",
  modele: { type: "diode", style: "diac" },
  description: "Diode de déclenchement bidirectionnelle. Elle reste bloquée tant que la tension à ses bornes ne dépasse pas environ 32 V, puis devient conductrice d'un coup, dans un sens comme dans l'autre.",
  caracteristiques: [["Tension de retournement", "28 à 36 V"], ["Polarité", "Aucune"], ["Courant de crête", "2 A"], ["Puissance", "150 mW"]],
  parties: {
    a1: { nom: "Borne A1", repere: "Interchangeable", texte: "Pas de bande : le diac n'a pas de sens." },
    corps: { nom: "Boîtier de verre", repere: "DO-35", texte: "Ressemble à une 1N4148, mais sans bande de cathode. Lire le marquage pour ne pas les mélanger." },
    a2: { nom: "Borne A2", repere: "Interchangeable", texte: "Identique à A1." }
  },
  verification: "Ohmmètre ou mode diode : OL dans les deux sens. C'est normal, le multimètre ne fournit pas les 32 V nécessaires.",
  utilisation: "Dans un gradateur : un réseau RC charge un condensateur; quand il atteint ≈ 32 V, le diac conduit et envoie une impulsion franche à la gâchette du triac.",
  labos: ""
});

/* ==========================================================================
   TRANSISTORS
   ========================================================================== */
const brochesTO92 = (e, b, c, pnp) => ({
  corps: { nom: "Boîtier TO-92", repere: "Face plate vers soi", texte: "On lit le brochage face plate (écriture) vers soi, pattes vers le bas, de gauche à droite." },
  p1: { nom: "Broche 1 : " + e, repere: "Gauche", texte: pnp ? "Pour un PNP, l'émetteur va vers le + : le courant entre par l'émetteur." : "Pour un NPN, l'émetteur va habituellement à la masse : le courant sort par là." },
  p2: { nom: "Broche 2 : " + b, repere: "Centre", texte: "Entrée de commande. Toujours mettre une résistance de base pour limiter le courant." },
  p3: { nom: "Broche 3 : " + c, repere: "Droite", texte: pnp ? "La charge se branche entre le collecteur et la masse." : "La charge se branche entre le + et le collecteur." }
});
ajouter({
  id: "2n3904", categorie: "transistors", groupe: "Bipolaires",
  nom: "Transistor NPN 2N3904", court: "2N3904",
  resume: "NPN · 40 V · 200 mA", boitier: "TO-92",
  symbole: "npn",
  modele: { type: "to92", texte: ["2N", "3904"] },
  description: "Transistor bipolaire NPN d'usage général. Un petit courant de base contrôle un courant de collecteur beaucoup plus grand. En commutation, il agit comme un interrupteur commandé.",
  caracteristiques: [["Type", "NPN"], ["VCE max.", "40 V"], ["IC max.", "200 mA"], ["Gain (hFE)", "100 à 300"], ["Puissance", "625 mW"], ["Brochage", "E · B · C"]],
  parties: brochesTO92("émetteur (E)", "base (B)", "collecteur (C)", false),
  verification: "Mode diode, pointe ROUGE sur la base : B→E et B→C ≈ 0,6 à 0,7 V. Pointe noire sur la base : OL. Entre C et E : OL dans les deux sens. Truc : B→E donne souvent quelques mV de plus que B→C.",
  utilisation: "Commande d'un relais, d'une DEL ou d'un petit buzzer à partir d'une sortie de 5 V. Pour saturer : IB ≈ IC ÷ 10. Ex. : relais de 40 mA → IB = 4 mA → RB = (5 − 0,7) ÷ 4 mA ≈ 1 kΩ. Diode de roue libre obligatoire sur une bobine.",
  labos: ""
});
ajouter({
  id: "2n2222a", categorie: "transistors", groupe: "Bipolaires",
  nom: "Transistor NPN 2N2222A", court: "2N2222A",
  resume: "NPN · 40 V · 600 mA", boitier: "TO-92",
  symbole: "npn",
  modele: { type: "to92", texte: ["2N", "2222A"] },
  description: "NPN semblable au 2N3904, mais il accepte environ trois fois plus de courant de collecteur. Attention : selon le fabricant, le brochage du TO-92 peut être E-B-C ou C-B-E.",
  caracteristiques: [["Type", "NPN"], ["VCE max.", "40 V"], ["IC max.", "600 mA"], ["Gain (hFE)", "100 à 300"], ["Puissance", "625 mW"], ["Brochage", "E · B · C (à confirmer)"]],
  parties: brochesTO92("émetteur (E)", "base (B)", "collecteur (C)", false),
  verification: "Mode diode, rouge sur la base : ≈ 0,6 à 0,7 V vers chacune des deux autres broches. Si le brochage est douteux : la jonction B-E donne la tension un peu plus haute.",
  utilisation: "Charges de 200 à 500 mA : petit moteur, relais plus gros, bande de DEL courte.",
  labos: ""
});
ajouter({
  id: "2n3906", categorie: "transistors", groupe: "Bipolaires",
  nom: "Transistor PNP 2N3906", court: "2N3906",
  resume: "PNP · −40 V · −200 mA", boitier: "TO-92",
  symbole: "pnp",
  modele: { type: "to92", texte: ["2N", "3906"] },
  description: "Le jumeau PNP du 2N3904. Il conduit quand sa base est environ 0,7 V PLUS BASSE que son émetteur. Les sens des courants et des tensions sont inversés par rapport au NPN.",
  caracteristiques: [["Type", "PNP"], ["VCE max.", "−40 V"], ["IC max.", "−200 mA"], ["Gain (hFE)", "100 à 300"], ["Puissance", "625 mW"], ["Brochage", "E · B · C"]],
  parties: brochesTO92("émetteur (E)", "base (B)", "collecteur (C)", true),
  verification: "Mode diode, pointe NOIRE sur la base : E→B et C→B ≈ 0,6 à 0,7 V. Pointe rouge sur la base : OL. C'est l'inverse du NPN.",
  utilisation: "Commutation « côté haut » : l'émetteur au +, la charge entre le collecteur et la masse. On le bloque en ramenant la base au + et on le fait conduire en tirant la base vers la masse par une résistance.",
  labos: ""
});
ajouter({
  id: "tip120", categorie: "transistors", groupe: "Bipolaires",
  nom: "Transistor Darlington TIP120", court: "TIP120",
  resume: "NPN Darlington · 60 V · 5 A", boitier: "TO-220",
  symbole: "darlington",
  modele: { type: "to220", texte: ["TIP120"] },
  description: "Deux transistors NPN montés en cascade dans le même boîtier (montage Darlington). Le gain est énorme (≈ 1000) : une sortie d'Arduino suffit à commander quelques ampères.",
  caracteristiques: [["Type", "NPN Darlington"], ["VCE max.", "60 V"], ["IC max.", "5 A"], ["Gain (hFE)", "≥ 1000"], ["VCE(sat)", "≈ 2 V"], ["Brochage", "B · C · E"]],
  parties: {
    corps: { nom: "Boîtier TO-220", repere: "Face marquée vers soi", texte: "Brochage lu face écrite vers soi, pattes vers le bas." },
    languette: { nom: "Languette métallique", repere: "Reliée au collecteur", texte: "Se visse sur un dissipateur. Elle est sous tension : l'isoler (mica + rondelle) si le dissipateur touche autre chose." },
    p1: { nom: "Broche 1 : base (B)", repere: "Gauche", texte: "Commande, à travers une résistance de 1 kΩ environ." },
    p2: { nom: "Broche 2 : collecteur (C)", repere: "Centre", texte: "Vers la charge. Même potentiel que la languette." },
    p3: { nom: "Broche 3 : émetteur (E)", repere: "Droite", texte: "Vers la masse." }
  },
  verification: "Mode diode, rouge sur la base : B→E ≈ 1,0 à 1,4 V (deux jonctions en série), B→C ≈ 0,6 V. Rouge sur l'émetteur, noire sur le collecteur : ≈ 0,5 V (diode de protection interne).",
  utilisation: "Commande d'un moteur c.c., d'une électrovanne ou d'une bande de DEL depuis un Arduino. Inconvénient : VCE(sat) d'environ 2 V, donc il chauffe : P ≈ 2 V × IC. À 1 A, 2 W : dissipateur nécessaire.",
  labos: ""
});
ajouter({
  id: "irfz44n", categorie: "transistors", groupe: "MOSFET",
  nom: "MOSFET canal N IRFZ44N", court: "IRFZ44N",
  resume: "Canal N · 55 V · 49 A", boitier: "TO-220",
  symbole: "mosfetN",
  modele: { type: "to220", texte: ["IRFZ44N"] },
  description: "Transistor à effet de champ commandé en TENSION : la grille ne consomme presque pas de courant. Il conduit entre drain et source quand la grille est assez haute par rapport à la source.",
  caracteristiques: [["Type", "MOSFET N"], ["VDS max.", "55 V"], ["ID max.", "49 A (sur dissipateur)"], ["VGS(th)", "2 à 4 V"], ["RDS(on)", "17,5 mΩ à 10 V"], ["Brochage", "G · D · S"]],
  parties: {
    corps: { nom: "Boîtier TO-220", repere: "Face marquée vers soi", texte: "Brochage lu face écrite vers soi, pattes vers le bas." },
    languette: { nom: "Languette métallique", repere: "Reliée au drain", texte: "Se visse sur un dissipateur. Sous tension (drain)." },
    p1: { nom: "Broche 1 : grille (G)", repere: "Gauche", texte: "Isolée du reste par une mince couche d'oxyde : sensible à l'électricité statique. Une résistance de 10 kΩ à 100 kΩ vers la source évite qu'elle reste « flottante »." },
    p2: { nom: "Broche 2 : drain (D)", repere: "Centre", texte: "Vers la charge." },
    p3: { nom: "Broche 3 : source (S)", repere: "Droite", texte: "Vers la masse pour un canal N." }
  },
  verification: "Mode diode, rouge sur la source, noire sur le drain : ≈ 0,5 V (diode interne). Grille vers les autres broches : OL. Si le MOSFET reste « allumé » après le test, toucher G et S ensemble avec le doigt pour décharger la grille.",
  utilisation: "Commutation de forts courants (moteur, chauffage, DEL de puissance). Il lui faut environ 10 V sur la grille pour conduire pleinement : avec un Arduino (5 V), il conduit mal et chauffe. Choisir alors un MOSFET « niveau logique » (ex. IRLZ44N).",
  labos: ""
});

/* ==========================================================================
   THYRISTORS
   ========================================================================== */
ajouter({
  id: "c106d", categorie: "thyristors", groupe: "SCR et triac",
  nom: "Thyristor SCR C106D", court: "SCR C106D",
  resume: "400 V · 4 A · gâchette sensible", boitier: "TO-225 (TO-126)",
  symbole: "scr",
  modele: { type: "to126", texte: ["C106D"] },
  description: "Redresseur commandé au silicium (SCR). Une petite impulsion sur la gâchette le fait conduire de l'anode vers la cathode. Ensuite, il reste conducteur même sans gâchette, jusqu'à ce que le courant tombe presque à zéro.",
  caracteristiques: [["Tension max.", "400 V"], ["Courant efficace", "4 A"], ["Courant de gâchette", "≤ 200 µA"], ["Courant de maintien", "≈ 3 mA"], ["Brochage", "K · A · G"]],
  parties: {
    corps: { nom: "Boîtier TO-225", repere: "Face marquée vers soi", texte: "Brochage lu face écrite vers soi, pattes vers le bas." },
    dos: { nom: "Dos métallique", repere: "Relié à l'anode", texte: "La plaque et le trou servent à fixer un dissipateur. Elle est au potentiel de l'anode." },
    p1: { nom: "Broche 1 : cathode (K)", repere: "Gauche", texte: "Sortie du courant principal; référence de la gâchette." },
    p2: { nom: "Broche 2 : anode (A)", repere: "Centre", texte: "Entrée du courant principal." },
    p3: { nom: "Broche 3 : gâchette (G)", repere: "Droite", texte: "Une impulsion positive par rapport à la cathode amorce le SCR." }
  },
  verification: "Mode diode : gâchette → cathode ≈ 0,5 à 0,7 V. Anode-cathode : OL dans les deux sens. Pour vraiment le tester, il faut un petit montage : source 12 V, lampe, bouton sur la gâchette.",
  utilisation: "En c.c., une fois amorcé, il reste allumé : il faut couper le circuit pour l'éteindre (circuit d'alarme à verrouillage). En c.a., il s'éteint à chaque passage à zéro et ne conduit que les alternances positives.",
  labos: ""
});
ajouter({
  id: "2n6073", categorie: "thyristors", groupe: "SCR et triac",
  nom: "Triac 2N6073A", court: "Triac 2N6073A",
  resume: "400 V · 4 A · gâchette sensible", boitier: "TO-225 (TO-126)",
  symbole: "triac",
  modele: { type: "to126", texte: ["2N6073A"] },
  description: "Interrupteur électronique pour le courant alternatif. Une fois amorcé par la gâchette, il conduit dans les deux sens jusqu'au prochain passage par zéro. La famille 2N6071 à 2N6075 ne change que par la tension max.",
  caracteristiques: [["Tension max.", "400 V"], ["Courant efficace", "4 A"], ["Courant de gâchette", "quelques mA"], ["Brochage", "MT1 · MT2 · G"], ["Famille", "2N6071 à 2N6075"]],
  parties: {
    corps: { nom: "Boîtier TO-225", repere: "Face marquée vers soi", texte: "Brochage lu face écrite vers soi, pattes vers le bas." },
    dos: { nom: "Dos métallique", repere: "Relié à MT2", texte: "Sert à la fixation d'un dissipateur. Au potentiel de MT2 : attention en c.a. 120 V." },
    p1: { nom: "Broche 1 : MT1", repere: "Borne principale 1", texte: "La référence de la gâchette : on mesure la tension de gâchette par rapport à MT1." },
    p2: { nom: "Broche 2 : MT2", repere: "Borne principale 2", texte: "Habituellement du côté de la charge." },
    p3: { nom: "Broche 3 : gâchette (G)", repere: "Commande", texte: "Un courant de quelques mA, positif ou négatif, amorce le triac." }
  },
  verification: "Ohmmètre : MT1-G : faible (quelques dizaines à centaines d'Ω). MT1-MT2 et MT2-G : OL dans les deux sens.",
  utilisation: "Gradateur de lumière (avec un diac et un réseau RC) ou relais statique avec un optocoupleur MOC3021. Le côté puissance est en 120 V c.a. : cadenassage et VAT avant toute intervention.",
  labos: ""
});

/* ==========================================================================
   RÉGULATEURS
   ========================================================================== */
[["7805", 5, 7], ["7812", 12, 14.5]].forEach(([ref, vs, vmin]) => {
  ajouter({
    id: "lm" + ref, categorie: "regulateurs", groupe: "Fixes",
    nom: "Régulateur " + ref + " (+" + vs + " V)", court: ref,
    resume: "+" + vs + " V · 1 A", boitier: "TO-220",
    symbole: "regulateur",
    modele: { type: "to220", texte: ["L" + ref + "CV"] },
    description: `Régulateur positif fixe de la famille 78xx : les deux derniers chiffres donnent la tension de sortie, ici ${vs} V. Il a des protections internes contre la surchauffe et les courts-circuits.`,
    caracteristiques: [["Sortie", "+" + vs + " V ±4 %"], ["Courant max.", "1 A (sur dissipateur)"], ["Entrée min.", N(vmin, 1) + " V"], ["Entrée max.", "35 V"], ["Brochage", "IN · GND · OUT"]],
    parties: {
      corps: { nom: "Boîtier TO-220", repere: "Face marquée vers soi", texte: "Brochage lu face écrite vers soi, pattes vers le bas." },
      languette: { nom: "Languette", repere: "Reliée à la masse", texte: "Reliée à la broche 2 (GND) : on peut la visser directement sur un châssis à la masse." },
      p1: { nom: "Broche 1 : entrée", repere: "IN", texte: `Tension non régulée, au moins ${N(vmin, 1)} V (environ 2 V de plus que la sortie).` },
      p2: { nom: "Broche 2 : masse", repere: "GND", texte: "Commun entre l'entrée et la sortie." },
      p3: { nom: "Broche 3 : sortie", repere: "OUT", texte: `+${vs} V régulés. Ajouter un 100 nF et un 10 µF près de la sortie.` }
    },
    verification: `Sous tension, voltmètre c.c. entre OUT et GND : ${N(vs * 0.96, 2)} à ${N(vs * 1.04, 2)} V. Si la sortie est basse, vérifier d'abord que l'entrée dépasse ${N(vmin, 1)} V.`,
    utilisation: `Dernier étage d'un bloc d'alimentation. Il chauffe : P = (Ve − Vs) × I. Ex. : entrée 16 V, 0,5 A → (16 − ${vs}) × 0,5 = ${N((16 - vs) * 0.5, 1)} W${(16 - vs) * 0.5 > 1.5 ? " : dissipateur obligatoire." : "."}`,
    labos: ""
  });
});
ajouter({
  id: "lm7905", categorie: "regulateurs", groupe: "Fixes",
  nom: "Régulateur négatif 7905 (−5 V)", court: "7905",
  resume: "−5 V · 1 A", boitier: "TO-220",
  symbole: "regulateur",
  modele: { type: "to220", texte: ["L7905CV"] },
  description: "Régulateur négatif fixe (famille 79xx). PIÈGE : son brochage n'est pas le même que celui d'un 78xx.",
  caracteristiques: [["Sortie", "−5 V ±4 %"], ["Courant max.", "1 A"], ["Entrée", "−7 à −35 V"], ["Brochage", "GND · IN · OUT"]],
  parties: {
    corps: { nom: "Boîtier TO-220", repere: "Face marquée vers soi", texte: "Même boîtier que le 7805 : bien lire le numéro avant de le souder." },
    languette: { nom: "Languette", repere: "Reliée à l'ENTRÉE", texte: "Contrairement au 78xx, la languette est à la tension d'entrée négative. Ne pas la visser sur un châssis à la masse sans isolant." },
    p1: { nom: "Broche 1 : masse", repere: "GND", texte: "Commun." },
    p2: { nom: "Broche 2 : entrée", repere: "IN", texte: "Tension négative non régulée." },
    p3: { nom: "Broche 3 : sortie", repere: "OUT", texte: "−5 V régulés." }
  },
  verification: "Sous tension, voltmètre entre OUT et GND (noire sur GND) : −4,8 à −5,2 V.",
  utilisation: "Alimentation symétrique ±5 V avec un 7805 : utile pour alimenter un ampli-op qui doit sortir des tensions négatives.",
  labos: ""
});
ajouter({
  id: "lm317", categorie: "regulateurs", groupe: "Ajustable",
  nom: "Régulateur ajustable LM317", court: "LM317",
  resume: "1,25 à 37 V · 1,5 A", boitier: "TO-220",
  symbole: "lm317",
  modele: { type: "to220", texte: ["LM317T"] },
  description: "Régulateur positif dont la sortie se règle avec deux résistances : Vs = 1,25 V × (1 + R2 ÷ R1). Il garde toujours 1,25 V entre sa sortie et sa broche ADJ.",
  caracteristiques: [["Sortie", "1,25 à 37 V"], ["Courant max.", "1,5 A"], ["Référence", "1,25 V (OUT − ADJ)"], ["Écart min. entrée-sortie", "≈ 3 V"], ["Brochage", "ADJ · OUT · IN"]],
  parties: {
    corps: { nom: "Boîtier TO-220", repere: "Face marquée vers soi", texte: "Brochage lu face écrite vers soi, pattes vers le bas." },
    languette: { nom: "Languette", repere: "Reliée à la SORTIE", texte: "Attention : la languette est à la tension de sortie." },
    p1: { nom: "Broche 1 : ajustement", repere: "ADJ", texte: "Reçoit le point milieu du diviseur R1-R2." },
    p2: { nom: "Broche 2 : sortie", repere: "OUT", texte: "R1 (souvent 240 Ω) se branche entre OUT et ADJ." },
    p3: { nom: "Broche 3 : entrée", repere: "IN", texte: "Au moins 3 V de plus que la sortie voulue." }
  },
  verification: "Sous tension : entre OUT et ADJ, toujours ≈ 1,25 V. Entre OUT et la masse, la tension doit suivre le potentiomètre R2.",
  utilisation: "Alimentation variable de labo : R1 = 240 Ω, R2 = potentiomètre de 5 kΩ. À fond : Vs = 1,25 × (1 + 5000 ÷ 240) ≈ 27 V (si l'entrée est assez haute). Calcul de R2 pour 9 V : R2 = R1 × (Vs ÷ 1,25 − 1) = 240 × 6,2 ≈ 1,5 kΩ.",
  labos: ""
});

/* ==========================================================================
   OPTOÉLECTRONIQUE
   ========================================================================== */
const brochesOpto = (sortie) => sortie === "transistor" ? {
  p4: { nom: "Broche 4", repere: "Émetteur", texte: "Émetteur du phototransistor, souvent à la masse." },
  p5: { nom: "Broche 5", repere: "Collecteur", texte: "Collecteur : avec une résistance de rappel vers le +, la tension tombe quand la DEL s'allume." },
  p6: { nom: "Broche 6", repere: "Base", texte: "Base du phototransistor. On la laisse habituellement non branchée." }
} : {
  p4: { nom: "Broche 4", repere: "Triac (MT)", texte: "Une borne du photo-triac. Va vers la gâchette du triac de puissance (par une résistance)." },
  p5: { nom: "Broche 5", repere: "Ne pas brancher", texte: "Reliée au substrat : la laisser libre." },
  p6: { nom: "Broche 6", repere: "Triac (MT)", texte: "L'autre borne du photo-triac. Va vers MT2 du triac de puissance (par une résistance)." }
};
[["4n25", "4N25", "Phototransistor", "transistor", "Isolation 2 500 V (eff.)"],
 ["4n35", "4N35", "Phototransistor", "transistor", "Isolation 5 000 V (eff.)"],
 ["moc3021", "MOC3021", "Photo-triac", "triac", "Triac 400 V · isolation 7 500 V crête"]
].forEach(([id, ref, sortie, typeSortie, isolation]) => {
  const triac = typeSortie === "triac";
  ajouter({
    id, categorie: "optos", groupe: "Optocoupleurs",
    nom: "Optocoupleur " + ref, court: ref,
    resume: "Sortie " + sortie.toLowerCase(), boitier: "DIP-6",
    symbole: triac ? "optoTriac" : "optoTransistor",
    modele: { type: "dip", broches: 6, texte: ref },
    description: `Une DEL infrarouge et un ${sortie.toLowerCase()} enfermés dans le même boîtier, face à face. La commande passe par la lumière : il n'y a AUCUN lien électrique entre l'entrée et la sortie (isolation galvanique).`,
    caracteristiques: triac
      ? [["Courant DEL pour amorcer", "≤ 15 mA"], ["VF de la DEL", "≈ 1,2 V"], ["Tension du triac", "400 V"], ["Isolation", "7 500 V crête"], ["Passage à zéro", "Non (aléatoire)"]]
      : [["Courant DEL", "10 à 20 mA"], ["VF de la DEL", "≈ 1,2 V"], ["VCE max.", "30 V"], ["Transfert (CTR)", "≥ " + (ref === "4N25" ? "20" : "100") + " %"], ["Isolation", isolation]],
    parties: Object.assign({
      corps: { nom: "Boîtier DIP-6", repere: "Point = broche 1", texte: "L'isolation entre les deux côtés est dans le boîtier. Vu de dessus, le point à gauche marque la broche 1; on compte en sens antihoraire." },
      encoche: { nom: "Repère", repere: "Broche 1", texte: "Le point ou l'encoche indique la broche 1." },
      p1: { nom: "Broche 1", repere: "Anode DEL", texte: "Entrée + de la DEL infrarouge, à travers une résistance." },
      p2: { nom: "Broche 2", repere: "Cathode DEL", texte: "Entrée − de la DEL." },
      p3: { nom: "Broche 3", repere: "Non branchée (NC)", texte: "Aucune connexion interne." }
    }, brochesOpto(typeSortie)),
    verification: triac
      ? "Mode diode entre 1 (rouge) et 2 (noire) : ≈ 1,0 à 1,2 V. Entre 4 et 6 : OL. Aucune continuité entre le côté DEL (1-2) et le côté triac (4-6)."
      : "Mode diode entre 1 (rouge) et 2 (noire) : ≈ 1,0 à 1,2 V. Pour tester le transistor : alimenter la DEL (5 V + 330 Ω) et mesurer la résistance C-E, qui doit chuter.",
    utilisation: triac
      ? "Commander une charge en 120 V c.a. à partir d'un Arduino : DEL alimentée par une sortie à travers ≈ 220 Ω, photo-triac qui amorce un triac de puissance. Le côté secteur doit être monté et vérifié selon les règles de sécurité : cadenassage, VAT, isolation du montage."
      : "Isoler un Arduino d'un circuit plus « sale » ou d'une autre masse : entrée d'un signal de 24 V d'automate, détection d'une tension, commande isolée d'un transistor.",
    labos: ""
  });
});
ajouter({
  id: "h21a1", categorie: "optos", groupe: "Capteurs optiques",
  nom: "Interrupteur optique à fente H21A1", court: "H21A1 (fourche)",
  resume: "DEL IR + phototransistor · fente 3 mm", boitier: "Fourche 4 broches",
  symbole: "optoTransistor",
  modele: { type: "fourche" },
  description: "Une DEL infrarouge et un phototransistor placés de chaque côté d'une fente. Quand un objet passe dans la fente, il coupe le faisceau et le transistor bloque.",
  caracteristiques: [["Largeur de fente", "≈ 3 mm"], ["Courant DEL", "≈ 20 mA"], ["VF de la DEL", "≈ 1,2 V"], ["Sortie", "Phototransistor NPN"], ["Famille", "H21A1, A2, A3"]],
  parties: {
    corps: { nom: "Boîtier en fourche", repere: "Plastique noir", texte: "Le plastique noir bloque la lumière ambiante. Les fenêtres face à face laissent passer l'infrarouge." },
    fente: { nom: "Fente", repere: "Zone de détection", texte: "Un disque troué ou une languette qui passe ici coupe le faisceau." },
    emetteur: { nom: "Côté émetteur", repere: "DEL infrarouge", texte: "Repéré par un « E » ou par l'anode marquée sur le boîtier (selon le fabricant)." },
    recepteur: { nom: "Côté récepteur", repere: "Phototransistor", texte: "Repéré par un « D » ou « S » (détecteur)." },
    pattesDel: { nom: "Pattes de la DEL", repere: "Anode · cathode", texte: "Alimenter avec une résistance série : (5 − 1,2) ÷ 20 mA ≈ 190 Ω, prendre 220 Ω." },
    pattesPhoto: { nom: "Pattes du phototransistor", repere: "Collecteur · émetteur", texte: "Résistance de rappel de 10 kΩ entre le collecteur et le +5 V; la sortie se prend au collecteur." }
  },
  verification: "Mode diode sur la DEL : ≈ 1,0 à 1,2 V dans un sens, OL dans l'autre. Sous tension : sortie basse quand la fente est libre, haute quand on y glisse une carte. Confirmer le brochage avec la fiche du fabricant.",
  utilisation: "Compter des tours (disque à fentes sur un moteur), détecter une position de fin de course sans contact, mesurer une vitesse avec un Arduino.",
  labos: ""
});
ajouter({
  id: "tcrt5000", categorie: "optos", groupe: "Capteurs optiques",
  nom: "Capteur réfléchissant TCRT5000", court: "TCRT5000",
  resume: "DEL IR + phototransistor · 1 à 25 mm", boitier: "4 broches",
  symbole: "optoTransistor",
  modele: { type: "tcrt5000" },
  description: "Une DEL infrarouge et un phototransistor côte à côte, tournés dans la même direction. Le transistor reçoit la lumière réfléchie par une surface proche : il « voit » la différence entre une surface pâle et une surface foncée.",
  caracteristiques: [["Distance utile", "≈ 1 à 25 mm (meilleure à 2,5 mm)"], ["Courant DEL", "≈ 20 mA"], ["VF de la DEL", "≈ 1,25 V"], ["Longueur d'onde", "950 nm"]],
  parties: {
    corps: { nom: "Boîtier", repere: "Deux fenêtres", texte: "Un séparateur entre les deux fenêtres empêche la lumière de passer directement de la DEL au transistor." },
    del: { nom: "DEL infrarouge", repere: "Lentille bleue", texte: "La lumière infrarouge est invisible à l'œil, mais la caméra d'un cellulaire la montre souvent en violet." },
    photo: { nom: "Phototransistor", repere: "Lentille noire", texte: "Le filtre noir laisse passer l'infrarouge et bloque une partie de la lumière visible." },
    pattesDel: { nom: "Pattes de la DEL", repere: "Anode · cathode", texte: "Résistance série d'environ 220 Ω sous 5 V." },
    pattesPhoto: { nom: "Pattes du phototransistor", repere: "Collecteur · émetteur", texte: "Résistance de rappel de 10 kΩ; la sortie au collecteur baisse quand une surface pâle réfléchit la lumière." }
  },
  verification: "Mode diode sur la DEL : ≈ 1,1 à 1,3 V. Sous tension, regarder la DEL avec la caméra d'un cellulaire pour voir si elle émet. Approcher un papier blanc : la tension au collecteur doit chuter.",
  utilisation: "Robot suiveur de ligne, détection de présence très proche, compte-tours avec un repère blanc sur un arbre noir. Souvent vendu monté sur un petit module avec un comparateur LM393.",
  labos: ""
});

/* ==========================================================================
   CIRCUITS INTÉGRÉS
   Pour un CI : modele.broches = nombre de broches, et une partie p1, p2… par broche.
   ========================================================================== */
/* Construit les parties d'un CI à partir d'une liste [nom court, explication] par broche */
function partiesCI(nb, liste, typeBoitier) {
  const parties = {
    corps: { nom: "Boîtier " + typeBoitier, repere: "Encoche à gauche", texte: "Vu de dessus, encoche à gauche : la broche 1 est en bas à gauche. On compte ensuite dans le sens antihoraire (vers la droite en bas, puis vers la gauche en haut)." },
    encoche: { nom: "Encoche et point", repere: "Repère de la broche 1", texte: "Le demi-cercle (encoche) et le petit point indiquent le côté de la broche 1." }
  };
  liste.forEach(([nom, texte], i) => {
    parties["p" + (i + 1)] = { nom: "Broche " + (i + 1), repere: nom, texte };
  });
  return parties;
}

ajouter({
  id: "ne555", categorie: "ci", groupe: "Minuterie",
  nom: "Minuterie NE555", court: "NE555",
  resume: "4,5 à 16 V · sortie 200 mA", boitier: "DIP-8",
  symbole: "ne555",
  modele: { type: "dip", broches: 8, texte: "NE555P" },
  description: "Le circuit intégré de temporisation le plus connu. En monostable, il donne une impulsion d'une durée précise. En astable, il oscille tout seul et produit une onde carrée (clignotant, horloge).",
  caracteristiques: [["Alimentation", "4,5 à 16 V"], ["Courant de sortie", "200 mA"], ["Monostable", "t = 1,1 × R × C"], ["Astable", "f = 1,44 ÷ ((Ra + 2Rb) × C)"], ["Seuils", "⅓ et ⅔ de Vcc"]],
  parties: partiesCI(8, [
    ["GND", "Masse."],
    ["TRIG (déclenchement)", "Quand elle descend sous ⅓ Vcc, la sortie monte."],
    ["OUT (sortie)", "Monte près de Vcc ou descend près de 0 V. Peut fournir 200 mA."],
    ["RESET", "Active basse : à la masse, la sortie est forcée à 0. La relier au + si on ne s'en sert pas."],
    ["CTRL (contrôle)", "Accès au seuil de ⅔ Vcc. Mettre un 10 nF (103) vers la masse."],
    ["THR (seuil)", "Quand elle dépasse ⅔ Vcc, la sortie retombe."],
    ["DIS (décharge)", "Transistor interne qui vide le condensateur de temporisation."],
    ["VCC", "Alimentation +4,5 à +16 V."]
  ], "DIP-8"),
  verification: "Sous tension (8 au +, 1 à la masse) : en astable lent, la sortie (3) alterne entre ≈ 0 V et ≈ Vcc − 1,5 V; une DEL sur la sortie doit clignoter. À l'oscilloscope : onde carrée sur 3, dents de scie entre ⅓ et ⅔ Vcc sur 2-6.",
  utilisation: "Astable : Ra = 1 kΩ, Rb = 47 kΩ, C = 10 µF → f = 1,44 ÷ (95 kΩ × 10 µF) ≈ 1,5 Hz (clignotant). Monostable : R = 100 kΩ, C = 100 µF → t = 1,1 × 100 kΩ × 100 µF = 11 s.",
  labos: ""
});
ajouter({
  id: "cd4017", categorie: "ci", groupe: "Logique",
  nom: "Compteur décimal CD4017", court: "CD4017",
  resume: "CMOS · 3 à 15 V · 10 sorties", boitier: "DIP-16",
  symbole: "cd4017",
  modele: { type: "dip", broches: 16, texte: "CD4017BE" },
  description: "Compteur de Johnson à 10 sorties. À chaque front montant sur l'entrée d'horloge, la sortie active (au niveau haut) avance d'une position : Q0, Q1, Q2… Q9, puis recommence.",
  caracteristiques: [["Alimentation", "3 à 15 V"], ["Sorties", "Q0 à Q9 (une à la fois)"], ["Courant par sortie", "≈ 5 à 10 mA"], ["Technologie", "CMOS"], ["Boîtier", "DIP-16"]],
  parties: partiesCI(16, [
    ["Q5", "Sortie 5."], ["Q1", "Sortie 1."], ["Q0", "Sortie 0 : active après un RESET."], ["Q2", "Sortie 2."],
    ["Q6", "Sortie 6."], ["Q7", "Sortie 7."], ["Q3", "Sortie 3."], ["VSS (masse)", "0 V."],
    ["Q8", "Sortie 8."], ["Q4", "Sortie 4."], ["Q9", "Sortie 9."],
    ["CO (retenue)", "Sortie de retenue : un front tous les 10 coups, pour enchaîner un 2e compteur."],
    ["CE (validation)", "Active basse : à la masse, le compteur avance. Au +, il gèle."],
    ["CLK (horloge)", "Le compteur avance à chaque front montant (souvent la sortie d'un NE555)."],
    ["RESET", "Au + : retour à Q0. Relier à une sortie Qn pour compter seulement jusqu'à n − 1."],
    ["VDD (+)", "Alimentation 3 à 15 V."]
  ], "DIP-16"),
  verification: "Sous tension, entrée CLK reliée à un NE555 lent et une DEL (avec résistance) par sortie : les DEL doivent s'allumer une à la fois, dans l'ordre. Une entrée CMOS ne doit jamais rester « dans le vide » : relier CE et RESET.",
  utilisation: "Chenillard de DEL (NE555 + CD4017), séquenceur de feux de circulation, diviseur de fréquence. Les sorties fournissent peu de courant : passer par un transistor pour une charge plus forte qu'une DEL.",
  labos: ""
});
ajouter({
  id: "lm741", categorie: "ci", groupe: "Amplificateurs opérationnels",
  nom: "Amplificateur opérationnel LM741", court: "LM741",
  resume: "1 ampli-op · ±5 à ±18 V", boitier: "DIP-8",
  symbole: "ampliOp",
  modele: { type: "dip", broches: 8, texte: "LM741CN" },
  description: "Amplificateur à très grand gain avec deux entrées. Sans rétroaction, c'est un comparateur : la sortie va vers le + si V+ > V−, vers le − sinon. Avec des résistances de rétroaction, il amplifie un signal de façon précise.",
  caracteristiques: [["Alimentation", "±5 à ±18 V"], ["Gain en boucle ouverte", "≈ 200 000"], ["Sortie max.", "≈ 1 à 2 V sous les rails"], ["Boîtier", "DIP-8"]],
  parties: partiesCI(8, [
    ["Offset null", "Réglage fin du décalage (rarement utilisé)."],
    ["Entrée − (inverseuse)", "Si elle est plus haute que l'entrée +, la sortie descend."],
    ["Entrée + (non inverseuse)", "Si elle est plus haute que l'entrée −, la sortie monte."],
    ["V− (alimentation −)", "−Vcc, ou la masse en alimentation simple."],
    ["Offset null", "Deuxième broche de réglage du décalage."],
    ["Sortie", "Résultat de la comparaison ou de l'amplification."],
    ["V+ (alimentation +)", "+Vcc."],
    ["NC", "Non branchée."]
  ], "DIP-8"),
  verification: "Sous tension : mesurer les entrées 2 et 3, puis la sortie 6. En comparateur, la sortie doit être proche de +V quand V3 > V2 et proche de −V (ou 0) dans l'autre cas.",
  utilisation: "Montage amplificateur non inverseur : gain = 1 + Rf ÷ Ri. Ex. : Rf = 100 kΩ, Ri = 10 kΩ → gain de 11. Le 741 a besoin d'une alimentation double pour bien fonctionner : en 5 V simple, préférer le LM358.",
  labos: ""
});
ajouter({
  id: "lm358", categorie: "ci", groupe: "Amplificateurs opérationnels",
  nom: "Double ampli-op LM358", court: "LM358",
  resume: "2 ampli-op · 3 à 32 V simple", boitier: "DIP-8",
  symbole: "ampliOp",
  modele: { type: "dip", broches: 8, texte: "LM358N" },
  description: "Deux amplificateurs opérationnels dans un boîtier. Il fonctionne en alimentation simple (une seule tension et la masse) et ses entrées acceptent des tensions jusqu'à 0 V : idéal avec un Arduino ou un capteur en 5 V.",
  caracteristiques: [["Alimentation simple", "3 à 32 V"], ["Alimentation double", "±1,5 à ±16 V"], ["Ampli-op", "2"], ["Entrées", "Jusqu'à 0 V"], ["Boîtier", "DIP-8"]],
  parties: partiesCI(8, [
    ["Sortie A", "Sortie du premier ampli-op."], ["Entrée − A", "Entrée inverseuse A."], ["Entrée + A", "Entrée non inverseuse A."],
    ["GND / V−", "Masse (ou −V en alimentation double)."], ["Entrée + B", "Entrée non inverseuse B."], ["Entrée − B", "Entrée inverseuse B."],
    ["Sortie B", "Sortie du deuxième ampli-op."], ["V+", "Alimentation +3 à +32 V."]
  ], "DIP-8"),
  verification: "Sous tension : vérifier 8 au + et 4 à la masse. Monté en comparateur, faire varier une entrée avec un potentiomètre et confirmer que la sortie bascule.",
  utilisation: "Comparateur de lumière ou de température (LDR ou CTN sur une entrée, potentiomètre de réglage sur l'autre), amplification du signal d'un capteur avant une entrée analogique.",
  labos: ""
});
ajouter({
  id: "lm324", categorie: "ci", groupe: "Amplificateurs opérationnels",
  nom: "Quadruple ampli-op LM324", court: "LM324",
  resume: "4 ampli-op · 3 à 32 V simple", boitier: "DIP-14",
  symbole: "ampliOp",
  modele: { type: "dip", broches: 14, texte: "LM324N" },
  description: "Quatre ampli-op du même type que le LM358 dans un boîtier de 14 broches. ATTENTION : ici l'alimentation + est à la broche 4 et la masse à la broche 11, pas dans les coins.",
  caracteristiques: [["Alimentation simple", "3 à 32 V"], ["Ampli-op", "4"], ["V+", "Broche 4"], ["GND", "Broche 11"], ["Boîtier", "DIP-14"]],
  parties: partiesCI(14, [
    ["Sortie 1", "Sortie de l'ampli 1."], ["Entrée − 1", "Inverseuse 1."], ["Entrée + 1", "Non inverseuse 1."],
    ["V+", "Alimentation +. Piège : pas dans le coin comme sur bien d'autres CI."],
    ["Entrée + 2", "Non inverseuse 2."], ["Entrée − 2", "Inverseuse 2."], ["Sortie 2", "Sortie de l'ampli 2."],
    ["Sortie 3", "Sortie de l'ampli 3."], ["Entrée − 3", "Inverseuse 3."], ["Entrée + 3", "Non inverseuse 3."],
    ["GND / V−", "Masse."], ["Entrée + 4", "Non inverseuse 4."], ["Entrée − 4", "Inverseuse 4."], ["Sortie 4", "Sortie de l'ampli 4."]
  ], "DIP-14"),
  verification: "Sous tension : 4 au +, 11 à la masse. Les ampli-op non utilisés : relier l'entrée + à la masse et la sortie à l'entrée − pour éviter qu'ils oscillent.",
  utilisation: "Bargraphe à 4 niveaux (4 comparateurs avec des seuils différents sur un diviseur de tension), filtres, détection de seuils multiples.",
  labos: ""
});

/* ==========================================================================
   ÉLECTROMÉCANIQUE ET CARTES
   ========================================================================== */
ajouter({
  id: "relais12v", categorie: "electromeca", groupe: "Commande",
  nom: "Relais 12 V c.c. (1 inverseur)", court: "Relais 12 V",
  resume: "Bobine 12 V · contact 10 A", boitier: "5 broches",
  symbole: "relais",
  modele: { type: "relais" },
  description: "Interrupteur actionné par un électroaimant. Quand la bobine est alimentée, le contact commun (COM) quitte la borne normalement fermée (NF) et touche la normalement ouverte (NO). Il isole le circuit de commande du circuit commandé.",
  caracteristiques: [["Bobine", "12 V c.c."], ["Résistance de bobine", "≈ 400 Ω"], ["Courant de bobine", "≈ 30 mA"], ["Contacts", "1 inverseur (COM, NO, NF)"], ["Pouvoir de coupure", "10 A à 250 V c.a. (selon modèle)"]],
  parties: {
    boitier: { nom: "Boîtier", repere: "Lire l'inscription", texte: "On y trouve la tension de bobine et le calibre des contacts. Ne jamais dépasser le calibre des contacts." },
    bobine: { nom: "Broches de bobine", repere: "2 broches", texte: "L'électroaimant. Pas de polarité (sauf diode interne). Mettre une diode de roue libre en inverse en parallèle." },
    com: { nom: "Commun (COM)", repere: "Contact mobile", texte: "La lame qui bascule. On y amène habituellement l'alimentation de la charge." },
    nf: { nom: "Normalement fermé (NF)", repere: "Fermé au repos", texte: "Relié au COM quand la bobine n'est PAS alimentée. (En anglais : NC.)" },
    no: { nom: "Normalement ouvert (NO)", repere: "Fermé si bobine alimentée", texte: "Relié au COM seulement quand la bobine est alimentée." }
  },
  verification: "Ohmmètre, hors tension : bobine ≈ 400 Ω. COM-NF ≈ 0 Ω et COM-NO = OL. Alimenter la bobine (12 V) : on entend un clic et les lectures s'inversent.",
  utilisation: "Commander une charge plus puissante (lampe, moteur, contacteur) à partir d'un transistor ou d'un Arduino. Le 2N3904 suffit pour une bobine de 30 mA. Ne jamais oublier la diode de roue libre.",
  labos: ""
});
ajouter({
  id: "bouton", categorie: "electromeca", groupe: "Commande",
  nom: "Bouton-poussoir tactile 6 × 6 mm", court: "Bouton-poussoir",
  resume: "Momentané · normalement ouvert", boitier: "4 broches",
  symbole: "bouton",
  modele: { type: "bouton" },
  description: "Petit bouton momentané pour plaque d'essai. Il ferme le circuit seulement pendant qu'on appuie. Ses 4 broches sont reliées deux par deux à l'intérieur.",
  caracteristiques: [["Type", "Momentané NO"], ["Calibre", "50 mA · 12 V c.c."], ["Broches", "4 (2 paires)"], ["Rebond", "≈ 1 à 10 ms"]],
  parties: {
    poussoir: { nom: "Poussoir", repere: "Appuyer = fermer", texte: "En appuyant, on relie les deux paires de broches." },
    corps: { nom: "Corps", repere: "Lame métallique", texte: "Un petit dôme métallique fait le contact à l'intérieur." },
    paireA: { nom: "Paire A", repere: "Toujours reliées", texte: "Ces deux broches sont reliées en permanence. Piège fréquent : brancher le bouton sur une seule paire, il semble alors toujours « appuyé »." },
    paireB: { nom: "Paire B", repere: "Toujours reliées", texte: "L'autre paire. Le contact se fait entre la paire A et la paire B." }
  },
  verification: "Ohmmètre ou continuité : trouver les deux broches qui sonnent tout le temps (même paire). Entre deux paires différentes : OL au repos, ≈ 0 Ω en appuyant.",
  utilisation: "Entrée d'Arduino avec résistance de rappel (10 kΩ ou INPUT_PULLUP), déclenchement d'un NE555 monostable, gâchette d'un SCR. Le contact rebondit : prévoir un anti-rebond (délai dans le programme ou condensateur).",
  labos: ""
});
ajouter({
  id: "transfo", categorie: "electromeca", groupe: "Alimentation",
  nom: "Transformateur 120 V / 24 V à prise médiane", court: "Transformateur",
  resume: "120 V → 2 × 12 V · 1 A", boitier: "Montage châssis",
  symbole: "transformateur",
  modele: { type: "transfo" },
  description: "Deux bobines sur un même noyau de fer feuilleté. Il abaisse la tension du secteur et isole galvaniquement le montage du 120 V. La prise médiane donne deux moitiés de 12 V.",
  caracteristiques: [["Primaire", "120 V c.a. · 60 Hz"], ["Secondaire", "24 V c.a. (2 × 12 V)"], ["Courant", "1 A"], ["Rapport", "5 : 1"], ["Puissance", "24 VA"]],
  parties: {
    noyau: { nom: "Noyau feuilleté", repere: "Tôles d'acier", texte: "Les tôles minces isolées entre elles réduisent les pertes par courants de Foucault." },
    bobinage: { nom: "Bobinages", repere: "Sous l'isolant", texte: "Le primaire et le secondaire sont enroulés l'un sur l'autre, séparés par un isolant : c'est là que se fait l'isolation galvanique." },
    primaire: { nom: "Fils du primaire", repere: "Noirs · 120 V", texte: "Se branchent au secteur, toujours avec un fusible. Danger : 120 V. Brancher hors tension seulement." },
    secondaire: { nom: "Fils du secondaire", repere: "Jaunes · 24 V", texte: "Les deux extrémités de l'enroulement de 24 V." },
    prise: { nom: "Prise médiane", repere: "Noir · centre", texte: "Le milieu de l'enroulement : entre la prise et chaque fil jaune, on a 12 V. Sert au redressement double alternance avec 2 diodes ou à une alimentation symétrique." }
  },
  verification: "Hors tension, ohmmètre : primaire ≈ quelques dizaines d'Ω, secondaire quelques Ω. Primaire-secondaire et bobinages-noyau : OL (isolation). Sous tension (montage protégé) : voltmètre c.a. sur le secondaire ≈ 24 à 27 V à vide.",
  utilisation: "Entrée d'un bloc d'alimentation : transformateur → pont → condensateur → régulateur. Crête au secondaire complet : 24 × 1,414 ≈ 34 V; sur une moitié : ≈ 17 V. Toute intervention côté primaire : cadenassage et VAT.",
  labos: ""
});
ajouter({
  id: "fusible", categorie: "electromeca", groupe: "Alimentation",
  nom: "Fusible verre 5 × 20 mm, 1 A", court: "Fusible 1 A",
  resume: "1 A · 250 V · action rapide", boitier: "Cartouche 5 × 20 mm",
  symbole: "fusible",
  modele: { type: "fusible" },
  description: "Un fil calibré dans un tube de verre. Si le courant dépasse le calibre trop longtemps, le fil fond et ouvre le circuit. C'est une protection contre les courts-circuits et les surcharges.",
  caracteristiques: [["Calibre", "1 A"], ["Tension max.", "250 V"], ["Type", "Action rapide (F)"], ["Dimensions", "5 × 20 mm"]],
  parties: {
    tube: { nom: "Tube de verre", repere: "Permet de voir le fil", texte: "Un fil fondu ou un verre noirci indique que le fusible a sauté. Un verre noirci = gros court-circuit : chercher la cause avant de remplacer." },
    element: { nom: "Élément fusible", repere: "Fil calibré", texte: "Fond quand le courant dépasse son calibre." },
    embouts: { nom: "Embouts", repere: "Marquage gravé", texte: "Le calibre et le type (F = rapide, T = temporisé) sont gravés sur un embout." }
  },
  verification: "Hors circuit, continuité : ≈ 0 Ω = bon; OL = sauté. Ne pas se fier seulement à l'œil.",
  utilisation: "Au primaire du transformateur d'un bloc d'alimentation. Toujours remplacer par le même calibre et le même type : un fusible plus gros ne protège plus le montage.",
  labos: ""
});
ajouter({
  id: "moteurcc", categorie: "electromeca", groupe: "Charges",
  nom: "Moteur 12 V c.c. à balais", court: "Moteur 12 V c.c.",
  resume: "12 V · ≈ 200 mA à vide", boitier: "Carcasse ronde",
  symbole: "moteur",
  modele: { type: "moteur" },
  description: "Petit moteur à courant continu. Le sens de rotation change quand on inverse la polarité; la vitesse dépend de la tension (ou du rapport cyclique en MLI).",
  caracteristiques: [["Tension", "12 V c.c."], ["Courant à vide", "≈ 200 mA"], ["Courant de démarrage", "Plusieurs fois plus"], ["Inversion", "En inversant + et −"]],
  parties: {
    carcasse: { nom: "Carcasse", repere: "Aimants permanents", texte: "Les aimants sont collés à l'intérieur de la carcasse." },
    arbre: { nom: "Arbre", repere: "Sortie mécanique", texte: "Tourne avec le rotor." },
    flasque: { nom: "Flasque arrière", repere: "Balais", texte: "Les balais frottent sur le collecteur du rotor : ils s'usent et produisent des parasites. Un 100 nF entre les bornes réduit ces parasites." },
    bornes: { nom: "Bornes", repere: "Point rouge = +", texte: "Le point rouge indique la borne à mettre au + pour le sens horaire (vu de l'arbre)." }
  },
  verification: "Ohmmètre entre les bornes : quelques ohms à quelques dizaines d'ohms. Tourner l'arbre à la main : la lecture varie un peu (balais). OL = bobinage ou balais ouverts.",
  utilisation: "Commandé par un TIP120 ou un MOSFET (avec diode de roue libre), ou par un pont en H pour changer le sens. La vitesse se règle en MLI avec un NE555 ou un Arduino (analogWrite).",
  labos: ""
});
ajouter({
  id: "piezo", categorie: "electromeca", groupe: "Charges",
  nom: "Avertisseur piézoélectrique", court: "Buzzer piézo",
  resume: "3 à 24 V · ≈ 85 dB", boitier: "Rond Ø 12 mm",
  symbole: "piezo",
  modele: { type: "piezo" },
  description: "Pastille de céramique qui se déforme quand on lui applique une tension. Un modèle « actif » a son oscillateur intégré et sonne avec une simple tension continue; un modèle « passif » a besoin d'une onde carrée.",
  caracteristiques: [["Tension", "3 à 24 V c.c. (actif)"], ["Courant", "≈ 10 à 30 mA"], ["Fréquence", "≈ 2 à 4 kHz"], ["Polarité", "Oui (modèle actif)"]],
  parties: {
    boitier: { nom: "Boîtier", repere: "Trou de son", texte: "Le trou laisse sortir le son. Une étiquette « REMOVE SEAL » doit être enlevée après la soudure." },
    plus: { nom: "Patte +", repere: "Patte longue", texte: "Marquée « + » sur le dessus." },
    moins: { nom: "Patte −", repere: "Patte courte", texte: "Vers la masse ou le collecteur du transistor de commande." }
  },
  verification: "Actif : l'alimenter brièvement avec 5 V (respecter la polarité), il doit sonner. Passif : un ohmmètre donne OL; on le teste avec un signal carré (tone() sur Arduino).",
  utilisation: "Alarme sonore, signal de fin de temporisation (sortie d'un NE555), retour sonore d'un bouton avec Arduino.",
  labos: ""
});
ajouter({
  id: "arduino-uno", categorie: "electromeca", groupe: "Cartes",
  nom: "Carte Arduino Uno R3", court: "Arduino Uno",
  resume: "ATmega328P · 5 V · 16 MHz", boitier: "Carte 69 × 53 mm",
  symbole: "arduino",
  modele: { type: "arduino" },
  description: "Carte à microcontrôleur programmable par USB. Elle lit des entrées (boutons, capteurs) et commande des sorties (DEL, transistors, servomoteurs) selon le programme qu'on y téléverse.",
  caracteristiques: [["Microcontrôleur", "ATmega328P"], ["Tension logique", "5 V"], ["E/S numériques", "14 (dont 6 MLI)"], ["Entrées analogiques", "6 (A0 à A5)"], ["Courant par broche", "20 mA conseillé, 40 mA max."], ["Alimentation jack", "7 à 12 V"]],
  parties: {
    carte: { nom: "Circuit imprimé", repere: "Carte Uno", texte: "Toutes les broches sont identifiées sur la sérigraphie blanche." },
    usb: { nom: "Prise USB-B", repere: "Programmation + 5 V", texte: "Sert à téléverser le programme, au moniteur série, et alimente la carte en 5 V (500 mA max.)." },
    jack: { nom: "Prise d'alimentation", repere: "7 à 12 V c.c.", texte: "Centre positif. Passe par le régulateur 5 V de la carte." },
    numeriques: { nom: "Broches numériques 0 à 13", repere: "E/S · ~ = MLI", texte: "Entrées ou sorties 0 V / 5 V. Les broches marquées ~ (3, 5, 6, 9, 10, 11) peuvent faire de la MLI. Éviter 0 et 1 : elles servent à la communication USB." },
    analogiques: { nom: "Entrées analogiques A0 à A5", repere: "0 à 5 V → 0 à 1023", texte: "Lisent une tension de 0 à 5 V avec analogRead() (10 bits)." },
    alim: { nom: "Broches d'alimentation", repere: "5V · 3.3V · GND · VIN", texte: "Pour alimenter de petits capteurs. Ne PAS alimenter un moteur ou un relais directement par la broche 5V." },
    micro: { nom: "Microcontrôleur ATmega328P", repere: "Le « cerveau »", texte: "Exécute le programme. Version DIP-28 sur support : on peut le remplacer s'il est endommagé." },
    reset: { nom: "Bouton RESET", repere: "Redémarrage", texte: "Redémarre le programme depuis le début." },
    del13: { nom: "DEL « L »", repere: "Broche 13", texte: "DEL intégrée reliée à la broche 13 : parfaite pour un premier test (programme Blink)." }
  },
  verification: "Brancher l'USB : la DEL ON s'allume. Voltmètre entre 5V et GND : 4,8 à 5,2 V. Téléverser l'exemple Blink : la DEL L doit clignoter.",
  utilisation: "Une sortie fournit au plus 20 mA : assez pour une DEL avec 220 Ω, pas pour un relais ou un moteur (passer par un transistor, un MOSFET ou un optocoupleur). Toutes les masses doivent être communes, sauf quand on isole volontairement avec un optocoupleur.",
  labos: ""
});

/* ==========================================================================
   LIENS VERS LES FICHES TECHNIQUES DU COURS (js/fiches.js)
   « id de la composante »: ["id de la fiche", "début du sous-titre où aller (facultatif)"]
   Une composante absente de cette liste a quand même une fiche : elle est
   alors construite automatiquement à partir des informations ci-dessus.
   ========================================================================== */
const LIENS_FICHES = {
  "1n4001": ["diodes-de-redressement"],
  "1n4007": ["diodes-de-redressement"],
  "1n4733a": ["diodes-zener"],
  "1n4742a": ["diodes-zener"],
  "lm7805": ["regulateurs-de-tension-positifs-fixes"],
  "lm7812": ["regulateurs-de-tension-positifs-fixes"],
  "lm7905": ["regulateurs-de-tension-negatifs-fixes"],
  "lm317": ["regulateur-de-tension-variable"],
  "2n3904": ["transistors-bipolaires-bjt", "2N3904"],
  "2n3906": ["transistors-bipolaires-bjt", "2N3904"],
  "2n2222a": ["transistors-bipolaires-bjt", "2N2222A"],
  "del-rouge": ["del"], "del-jaune": ["del"], "del-verte": ["del"], "del-bleue": ["del"],
  "afficheur7": ["afficheurs-7-segments-a-del"],
  "4n25": ["opto-coupleurs", "9.1"],
  "4n35": ["opto-coupleurs", "9.2"],
  "moc3021": ["opto-coupleurs", "9.3"],
  "h21a1": ["opto-coupleurs", "9.4"],
  "ne555": ["timer-555-ne555-lm555"],
  "c106d": ["scr"],
  "2n6073": ["triac"],
  "lm741": ["amplificateurs-operationnels-ampli-op", "LM741"],
  "lm358": ["amplificateurs-operationnels-ampli-op", "LM358"],
  "lm324": ["amplificateurs-operationnels-ampli-op", "LM358"]
};
