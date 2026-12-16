/* ==========================================================================
   outils.js — Petites fonctions de calcul et de mise en forme
   Utilisées par js/composantes.js pour générer les fiches automatiquement
   (code de couleurs, unités, tolérances…).
   ========================================================================== */

const Outils = {};

/* Écrit un nombre à la québécoise : virgule décimale, au plus « dec » décimales.
   ex. Outils.nombre(4.70) → "4,7"   Outils.nombre(0.125, 3) → "0,125" */
Outils.nombre = function (x, dec = 2) {
  const arrondi = Math.round(x * 10 ** dec) / 10 ** dec;
  return String(arrondi).replace(".", ",");
};

/* Valeur de résistance lisible : 4700 → "4,7 kΩ" */
Outils.ohms = function (v) {
  if (v >= 1e6) return Outils.nombre(v / 1e6, 2) + " MΩ";
  if (v >= 1e3) return Outils.nombre(v / 1e3, 2) + " kΩ";
  return Outils.nombre(v, 2) + " Ω";
};

/* Courant lisible : 0.0123 A → "12,3 mA" */
Outils.amperes = function (i) {
  if (i >= 1) return Outils.nombre(i, 2) + " A";
  if (i >= 1e-3) return Outils.nombre(i * 1e3, 1) + " mA";
  return Outils.nombre(i * 1e6, 0) + " µA";
};

/* Puissance lisible : 0.0441 W → "44,1 mW" */
Outils.watts = function (p) {
  if (p >= 1) return Outils.nombre(p, 2) + " W";
  return Outils.nombre(p * 1e3, 1) + " mW";
};

/* Couleurs du code des résistances.
   Index = chiffre (0 à 9). « hex » = couleur utilisée dans le modèle 3D. */
Outils.COULEURS = [
  { nom: "noir",   hex: 0x1a1a1a },
  { nom: "brun",   hex: 0x6e3b1c },
  { nom: "rouge",  hex: 0xc8231b },
  { nom: "orange", hex: 0xea6c0e },
  { nom: "jaune",  hex: 0xf2c200 },
  { nom: "vert",   hex: 0x1e8b3c },
  { nom: "bleu",   hex: 0x2050c0 },
  { nom: "violet", hex: 0x7b3db2 },
  { nom: "gris",   hex: 0x8c8c8c },
  { nom: "blanc",  hex: 0xf5f5f5 }
];
Outils.OR = { nom: "or", hex: 0xc9a54b };
Outils.ARGENT = { nom: "argent", hex: 0xc2c6ca };

/* Calcule les 4 bandes d'une résistance à ±5 %.
   Retourne { chiffre1, chiffre2, exposant, bandes:[c1, c2, multiplicateur, tolérance] } */
Outils.codeCouleurs = function (valeur) {
  let exposant = Math.floor(Math.log10(valeur)) - 1;
  let deuxChiffres = Math.round(valeur / 10 ** exposant);
  if (deuxChiffres >= 100) { deuxChiffres /= 10; exposant++; }
  const chiffre1 = Math.floor(deuxChiffres / 10);
  const chiffre2 = deuxChiffres % 10;
  let multiplicateur;
  if (exposant === -1) multiplicateur = Outils.OR;
  else if (exposant === -2) multiplicateur = Outils.ARGENT;
  else multiplicateur = Outils.COULEURS[exposant];
  return {
    chiffre1, chiffre2, exposant,
    bandes: [Outils.COULEURS[chiffre1], Outils.COULEURS[chiffre2], multiplicateur, Outils.OR]
  };
};

/* Texte du multiplicateur : 2 → "× 100", -1 → "× 0,1" */
Outils.texteMultiplicateur = function (exposant) {
  if (exposant < 0) return "× " + Outils.nombre(10 ** exposant, 2);
  return "× " + (10 ** exposant).toLocaleString("fr-CA");
};

/* Série normalisée d'une valeur (E12 ou E24), sinon null */
Outils.E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
Outils.E24 = [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91];
Outils.serie = function (valeur) {
  const n = Math.round(valeur / 10 ** (Math.floor(Math.log10(valeur)) - 1));
  if (Outils.E12.includes(n)) return "E12";
  if (Outils.E24.includes(n)) return "E24";
  return null;
};

/* Enlève les accents et met en minuscules (pour la recherche) */
Outils.normaliser = function (texte) {
  return String(texte).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
};
