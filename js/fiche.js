/* ==========================================================================
   fiche.js — Page « fiche seule » (fiche.html), facile à imprimer.

   Adresses possibles :
     fiche.html?id=ne555                 fiche de la composante NE555
     fiche.html?fiche=opto-coupleurs     une fiche du cours (js/fiches.js)
     fiche.html                          liste de toutes les fiches

   Si la composante est reliée à une fiche du cours (LIENS_FICHES dans
   js/composantes.js), on affiche cette fiche. Sinon, on construit une fiche
   à partir des informations de l'explorateur.
   ========================================================================== */

(() => {
  const page = document.getElementById("page");
  const params = new URLSearchParams(location.search);
  const echapper = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const trouverFiche = (id) => FICHES_TECHNIQUES.fiches.find((f) => f.id === id);
  const sansNumero = (titre) => titre.replace(/^\s*\d+[.)]?\s*/, "");

  document.getElementById("pied").textContent =
    (FICHES_TECHNIQUES.miseAJour ? `Fiches techniques du cours, mise à jour : ${FICHES_TECHNIQUES.miseAJour}. ` : "") +
    "Les résumés ne remplacent pas la fiche officielle du fabricant.";

  /* ---------- En-tête commun : nom, résumé et symbole de la composante ---------- */
  function entete(c) {
    return `<header class="entete-fiche">
      <div>
        <p class="surtitre">Fiche technique</p>
        <h1>${echapper(c.nom)}</h1>
        <p class="sous">${echapper(c.resume)} · ${echapper(c.boitier)}</p>
      </div>
      <div class="symbole">${SYMBOLES[c.symbole] || ""}</div>
    </header>`;
  }

  /* ---------- Fiche du cours (contenu tiré du document Word) ---------- */
  function ficheDuCours(fiche, composante, sousTitre) {
    document.title = sansNumero(fiche.titre) + " — Fiche technique";
    page.innerHTML = (composante ? entete(composante) : `<header class="entete-fiche"><div><p class="surtitre">Fiche technique</p><h1>${echapper(sansNumero(fiche.titre))}</h1></div></header>`) +
      `<article class="contenu">${composante ? `<h2 class="titre-famille">${echapper(fiche.titre)}</h2>` : ""}${fiche.contenu}</article>`;
    // Fiche de famille (ex. opto-coupleurs) : on garde seulement la description
    // générale et la sous-section de la composante (ex. « 9.3 » pour le MOC3021).
    if (sousTitre && composante) garderSousSection(fiche, sousTitre);
  }

  function garderSousSection(fiche, sousTitre) {
    const article = page.querySelector(".contenu");
    // Découper le contenu en blocs qui commencent chacun par un titre h2
    const blocs = [];
    [...article.children].forEach((el) => {
      if (el.tagName === "H2" && !el.classList.contains("titre-famille")) blocs.push([el]);
      else if (blocs.length) blocs[blocs.length - 1].push(el);
    });
    const texte = (el) => el.textContent.replace(/\s+/g, " ");
    const cible = blocs.find((b) => b.some((el) => /^H[23]$/.test(el.tagName) && texte(el).includes(sousTitre)));
    if (!cible) return;
    const garder = new Set([cible]);
    if (blocs[0] !== cible && /description/i.test(texte(blocs[0][0]))) garder.add(blocs[0]);
    blocs.forEach((b) => { if (!garder.has(b)) b.forEach((el) => el.remove()); });
    article.insertAdjacentHTML("beforeend",
      `<p class="voir-tout"><a href="fiche.html?fiche=${encodeURIComponent(fiche.id)}">Voir toute la fiche « ${echapper(sansNumero(fiche.titre))} »</a></p>`);
  }

  /* ---------- Fiche construite à partir de l'explorateur ---------- */
  function ficheAutomatique(c) {
    document.title = c.nom + " — Fiche technique";
    const lignes = (paires) => paires.map(([a, b]) => `<tr><th>${echapper(a)}</th><td>${echapper(b)}</td></tr>`).join("");
    const parties = Object.values(c.parties).map((p) =>
      `<tr><th>${echapper(p.nom)}</th><td><strong>${echapper(p.repere)}</strong><br>${echapper(p.texte)}</td></tr>`).join("");
    page.innerHTML = entete(c) + `<article class="contenu">
      <h2>Description</h2><p>${echapper(c.description)}</p>
      <h2>Caractéristiques principales</h2><table class="deux-colonnes"><tbody>${lignes(c.caracteristiques)}</tbody></table>
      <h2>Identification et brochage</h2><table class="deux-colonnes"><tbody>${parties}</tbody></table>
      <h2>Vérifier au multimètre</h2><div class="encadre">${echapper(c.verification)}</div>
      <h2>Utilisation</h2><p>${echapper(c.utilisation)}</p>
      ${c.labos ? `<h2>Dans nos labos</h2><p>${echapper(c.labos)}</p>` : ""}
    </article>`;
  }

  /* ---------- Liste de toutes les fiches ---------- */
  function liste() {
    document.title = "Fiches techniques";
    const duCours = FICHES_TECHNIQUES.fiches.map((f) =>
      `<li><a href="fiche.html?fiche=${encodeURIComponent(f.id)}">${echapper(f.titre)}</a></li>`).join("");
    const parCategorie = CATEGORIES.map((cat) => {
      const items = COMPOSANTES.filter((c) => c.categorie === cat.id);
      if (!items.length) return "";
      return `<h3>${echapper(cat.nom)}</h3><ul class="colonnes">${items.map((c) =>
        `<li><a href="fiche.html?id=${encodeURIComponent(c.id)}">${echapper(c.nom)}</a></li>`).join("")}</ul>`;
    }).join("");
    page.innerHTML = `<header class="entete-fiche"><div><p class="surtitre">${echapper(CONFIG.titre)}</p><h1>Fiches techniques</h1></div></header>
      <article class="contenu"><h2>Fiches du cours</h2><ol class="colonnes">${duCours}</ol>
      <h2>Par composante</h2>${parCategorie}</article>`;
  }

  /* ---------- Choix de la page à afficher ---------- */
  const idComposante = params.get("id");
  const idFiche = params.get("fiche");
  const composante = idComposante && COMPOSANTES.find((c) => c.id === idComposante);

  if (composante) {
    document.getElementById("retour").href = "index.html#" + composante.id;
    const lien = LIENS_FICHES[composante.id];
    const fiche = lien && trouverFiche(lien[0]);
    if (fiche) ficheDuCours(fiche, composante, lien[1]);
    else ficheAutomatique(composante);
  } else if (idFiche && trouverFiche(idFiche)) {
    ficheDuCours(trouverFiche(idFiche), null, null);
  } else {
    liste();
  }

  // Les liens vers les fiches des fabricants s'ouvrent dans un nouvel onglet
  page.querySelectorAll(".contenu a[href^='http']").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
})();
