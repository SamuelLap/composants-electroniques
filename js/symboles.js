/* ==========================================================================
   symboles.js — Symboles schématiques dessinés en SVG
   Chaque symbole est un petit dessin vectoriel. Dans js/composantes.js,
   le champ « symbole » d'une composante doit correspondre à un nom ci-dessous.
   Pour ajouter un symbole : copier une entrée existante et changer le dessin.
   ========================================================================== */

/* Enveloppe commune : trait de la couleur du texte, coins arrondis. */
function svgSymbole(largeur, hauteur, contenu) {
  return `<svg viewBox="0 0 ${largeur} ${hauteur}" fill="none" stroke="currentColor" stroke-width="2.2"
    stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Symbole schématique">${contenu}</svg>`;
}
/* Petit texte dans un symbole (broches, lettres) */
function txt(x, y, texte, taille = 9, ancre = "middle") {
  return `<text x="${x}" y="${y}" font-size="${taille}" text-anchor="${ancre}" fill="currentColor" stroke="none"
    font-family="ui-monospace, Consolas, monospace">${texte}</text>`;
}
/* Triangle de diode pointant vers la droite, de x1 à x2, centré en y */
function triangle(x1, x2, y, demi = 11) {
  return `<path d="M${x1} ${y - demi}L${x2} ${y}L${x1} ${y + demi}Z" fill="currentColor"/>`;
}
/* Deux flèches (lumière). sens = 1 : vers l'extérieur, -1 : vers l'intérieur */
function fleches(x, y, sens = 1) {
  const f = (dx) => {
    const a = sens > 0 ? [x + dx, y] : [x + dx + 9, y - 9];
    const b = sens > 0 ? [x + dx + 9, y - 9] : [x + dx, y];
    return `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}"/><path d="M${b[0] - 4 * sens} ${b[1]}L${b[0]} ${b[1]}L${b[0]} ${b[1] + 4 * sens}"/>`;
  };
  return f(0) + f(8);
}
/* Ligne en zigzag (résistance nord-américaine) entre x1 et x2 */
function zigzag(x1, x2, y, amplitude = 8, dents = 6) {
  const pas = (x2 - x1) / dents;
  let d = `M${x1} ${y}`;
  for (let i = 0; i < dents; i++) {
    d += `L${x1 + pas * (i + 0.25)} ${y - amplitude}L${x1 + pas * (i + 0.75)} ${y + amplitude}`;
  }
  return `<path d="${d}L${x2} ${y}"/>`;
}

const SYMBOLES = {
  resistance: svgSymbole(100, 40, `<path d="M4 20H26M74 20H96"/>${zigzag(26, 74, 20)}`),

  potentiometre: svgSymbole(100, 50, `<path d="M4 30H26M74 30H96"/>${zigzag(26, 74, 30)}
    <path d="M50 4V18"/><path d="M45 13L50 20L55 13Z" fill="currentColor"/>`),

  ldr: svgSymbole(100, 50, `<path d="M4 32H26M74 32H96"/>${zigzag(26, 74, 32)}${fleches(30, 12, -1)}`),

  ctn: svgSymbole(100, 50, `<path d="M4 28H26M74 28H96"/>${zigzag(26, 74, 28)}
    <path d="M24 44L36 44L70 10"/>${txt(84, 12, "−t°", 10)}`),

  condensateur: svgSymbole(100, 44, `<path d="M4 22H45M55 22H96M45 6V38M55 6V38"/>`),

  electrolytique: svgSymbole(100, 44, `<path d="M4 22H45M57 22H96M45 6V38"/>
    <path d="M60 6Q52 22 60 38"/>${txt(34, 12, "+", 12)}`),

  diode: svgSymbole(100, 40, `<path d="M4 20H38M62 20H96M62 8V32"/>${triangle(38, 62, 20)}
    ${txt(20, 12, "A", 9)}${txt(80, 12, "K", 9)}`),

  zener: svgSymbole(100, 40, `<path d="M4 20H38M62 20H96M56 34L62 32V8L68 6"/>${triangle(38, 62, 20)}`),

  del: svgSymbole(100, 50, `<path d="M4 30H38M62 30H96M62 18V42"/>${triangle(38, 62, 30)}${fleches(56, 14, 1)}`),

  diac: svgSymbole(100, 50, `<path d="M4 25H38M62 25H96M38 6V44M62 6V44"/>
    <path d="M38 8L62 16L38 24Z" fill="currentColor"/><path d="M62 26L38 34L62 42Z" fill="currentColor"/>`),

  pont: svgSymbole(100, 80, `<path d="M50 6L84 40L50 74L16 40Z"/>
    <path d="M28 22l6 -2l-2 6z M62 20l6 2l-2 -6z M30 60l-2 -6l6 2z M66 54l2 6l-6 -2z" fill="currentColor"/>
    ${txt(8, 44, "~", 12)}${txt(92, 44, "~", 12)}${txt(50, 4, "+", 10)}${txt(50, 80, "−", 10)}`),

  afficheur7: svgSymbole(80, 80, `<rect x="16" y="4" width="48" height="72" rx="4"/>
    <path d="M28 14H52M26 16V36M54 16V36M28 39H52M26 42V62M54 42V62M28 65H52" stroke-width="4"/>
    <circle cx="60" cy="68" r="2" fill="currentColor"/>`),

  npn: svgSymbole(80, 80, `<circle cx="44" cy="40" r="26"/><path d="M4 40H32M32 24V56M32 32L54 16V4M32 48L54 64V76"/>
    <path d="M54 64L44 63L49 56Z" fill="currentColor"/>${txt(10, 34, "B")}${txt(66, 10, "C")}${txt(66, 76, "E")}`),

  pnp: svgSymbole(80, 80, `<circle cx="44" cy="40" r="26"/><path d="M4 40H32M32 24V56M32 32L54 16V4M32 48L54 64V76"/>
    <path d="M33 48L43 49L38 56Z" fill="currentColor"/>${txt(10, 34, "B")}${txt(66, 10, "E")}${txt(66, 76, "C")}`),

  darlington: svgSymbole(90, 80, `<rect x="22" y="8" width="56" height="64" rx="6" stroke-dasharray="4 3"/>
    <path d="M4 40H30M30 30V50M30 34L44 26M30 46L44 54V40H50M50 32V48M50 36L66 26V4M50 44L66 54V76M44 26H66"/>
    <path d="M66 54L58 53L62 47Z M44 54L37 52L41 47Z" fill="currentColor"/>${txt(10, 34, "B")}${txt(78, 10, "C")}${txt(78, 76, "E")}`),

  mosfetN: svgSymbole(80, 80, `<circle cx="44" cy="40" r="26"/>
    <path d="M4 52H28V28M34 24V32M34 36V44M34 48V56M34 28H56V4M34 52H56V76M34 40H56V52"/>
    <path d="M35 40L44 36V44Z" fill="currentColor"/>${txt(10, 48, "G")}${txt(66, 10, "D")}${txt(66, 76, "S")}`),

  scr: svgSymbole(100, 60, `<path d="M4 24H38M62 24H96M62 12V36M62 36L76 52"/>${triangle(38, 62, 24)}
    ${txt(86, 56, "G")}${txt(20, 16, "A")}${txt(80, 16, "K")}`),

  triac: svgSymbole(100, 64, `<path d="M4 26H38M62 26H96M38 6V46M62 6V46M62 46L76 60"/>
    <path d="M38 8L62 17L38 26Z" fill="currentColor"/><path d="M62 26L38 35L62 44Z" fill="currentColor"/>
    ${txt(86, 62, "G")}${txt(18, 18, "MT2")}${txt(82, 18, "MT1")}`),

  regulateur: svgSymbole(100, 60, `<rect x="30" y="8" width="40" height="30" rx="3"/><path d="M4 20H30M70 20H96M50 38V56"/>
    ${txt(38, 24, "IN", 8)}${txt(61, 24, "OUT", 8)}${txt(50, 35, "GND", 8)}`),

  lm317: svgSymbole(100, 60, `<rect x="30" y="8" width="40" height="30" rx="3"/><path d="M4 20H30M70 20H96M50 38V56"/>
    ${txt(38, 24, "IN", 8)}${txt(61, 24, "OUT", 8)}${txt(50, 35, "ADJ", 8)}`),

  ampliOp: svgSymbole(100, 70, `<path d="M28 6V64L80 35Z"/><path d="M4 20H28M4 50H28M80 35H96"/>
    ${txt(36, 24, "−", 14)}${txt(36, 54, "+", 14)}`),

  ne555: svgSymbole(100, 80, `<rect x="28" y="6" width="44" height="68" rx="3"/>${txt(50, 44, "555", 13)}
    <path d="M12 18H28M12 34H28M12 50H28M12 66H28M72 18H88M72 34H88M72 50H88M72 66H88"/>`),

  cd4017: svgSymbole(100, 90, `<rect x="28" y="4" width="44" height="82" rx="3"/>${txt(50, 30, "4017", 11)}
    ${txt(50, 46, "CLK", 8)}${txt(50, 58, "Q0…Q9", 8)}
    <path d="M12 16H28M12 28H28M12 40H28M12 52H28M12 64H28M12 76H28M72 16H88M72 28H88M72 40H88M72 52H88M72 64H88M72 76H88"/>`),

  optoTransistor: svgSymbole(100, 70, `<rect x="4" y="4" width="92" height="62" rx="4" stroke-dasharray="5 4"/>
    <path d="M24 16V54M14 28H34"/><path d="M14 28L24 44L34 28Z" fill="currentColor"/><path d="M14 44H34"/>
    ${fleches(40, 40, 1)}<path d="M64 24V46M64 30L80 18V10M64 40L80 52V60"/><path d="M80 52L72 51L76 45Z" fill="currentColor"/>`),

  optoTriac: svgSymbole(100, 70, `<rect x="4" y="4" width="92" height="62" rx="4" stroke-dasharray="5 4"/>
    <path d="M24 16V54M14 28H34"/><path d="M14 28L24 44L34 28Z" fill="currentColor"/><path d="M14 44H34"/>
    ${fleches(40, 40, 1)}<path d="M66 12V58M66 22H86M66 48H86"/>
    <path d="M66 22L76 34L86 22Z" fill="currentColor"/><path d="M66 48L76 36L86 48Z" fill="currentColor"/>`),

  relais: svgSymbole(100, 70, `<rect x="6" y="20" width="24" height="30"/><path d="M18 4V20M18 50V66"/>
    <path d="M30 35H48" stroke-dasharray="3 4"/><path d="M52 50L84 30"/><circle cx="50" cy="51" r="2.5"/>
    <path d="M88 20V62"/>${txt(92, 16, "NF", 8, "end")}${txt(92, 70, "NO", 8, "end")}`),

  bouton: svgSymbole(100, 50, `<path d="M4 40H28M72 40H96"/><circle cx="30" cy="40" r="3"/><circle cx="70" cy="40" r="3"/>
    <path d="M24 28H76M50 28V8M42 8H58"/>`),

  transformateur: svgSymbole(100, 70, `<path d="M4 8H22M4 62H22"/>
    <path d="M22 8a7 7 0 0 1 0 13.5a7 7 0 0 1 0 13.5a7 7 0 0 1 0 13.5a7 7 0 0 1 0 13.5"/>
    <path d="M44 4V66M50 4V66"/>
    <path d="M72 8a7 7 0 0 0 0 13.5a7 7 0 0 0 0 13.5a7 7 0 0 0 0 13.5a7 7 0 0 0 0 13.5"/>
    <path d="M72 8H96M72 35H96M72 62H96"/>`),

  fusible: svgSymbole(100, 40, `<path d="M4 20H96"/><rect x="28" y="11" width="44" height="18" rx="2"/>`),

  moteur: svgSymbole(100, 60, `<path d="M4 30H30M70 30H96"/><circle cx="50" cy="30" r="20"/>${txt(50, 36, "M", 16)}`),

  piezo: svgSymbole(100, 60, `<path d="M4 30H38M62 30H96M38 12V48M62 12V48"/><rect x="44" y="18" width="12" height="24"/>`),

  arduino: svgSymbole(100, 70, `<rect x="10" y="6" width="80" height="58" rx="5"/>${txt(50, 32, "UNO", 13)}${txt(50, 48, "ATmega328P", 8)}
    <path d="M22 6V0M32 6V0M42 6V0M52 6V0M62 6V0M72 6V0M30 64V70M40 64V70M60 64V70M70 64V70"/>`)
};
