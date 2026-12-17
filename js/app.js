/* ==========================================================================
   app.js — L'interface : catalogue, onglets, fiche, mode défi.
   On n'a normalement pas besoin de modifier ce fichier pour ajouter
   des composantes (voir js/composantes.js).
   ========================================================================== */

(() => {
  const $ = (id) => document.getElementById(id);
  const CLE_MEMOIRE = "explorateur-composantes:derniere";

  let courante = null;          // composante affichée
  let categorieActive = "tout"; // puce choisie dans le catalogue
  let partieChoisie = null;     // partie surlignée
  const defi = { actif: false, cible: null, bons: 0, total: 0, serie: 0, meilleure: 0, bloque: false };

  /* Groupes affichés en grille compacte (valeurs courtes) */
  const GROUPES_COMPACTS = ["Fixes ¼ W", "Électrolytiques", "Céramiques"];

  /* ---------- Textes de config.js ---------- */
  document.title = CONFIG.titre;
  $("titre").textContent = CONFIG.titre;
  $("sousTitre").textContent = CONFIG.sousTitre;
  $("pied").textContent = CONFIG.piedDePage || "";
  $("compte").textContent = COMPOSANTES.length + " composantes";

  /* Petite protection : échapper le texte avant de l'insérer en HTML */
  const echapper = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ==========================================================================
     CATALOGUE
     ========================================================================== */
  function afficherPuces() {
    const puces = [{ id: "tout", nom: "Tout" }, ...CATEGORIES];
    $("categories").innerHTML = puces.map((c) =>
      `<button class="puce" role="tab" data-categorie="${c.id}" aria-selected="${c.id === categorieActive}">${echapper(c.nom)}</button>`
    ).join("");
  }

  function afficherListe() {
    const recherche = Outils.normaliser($("recherche").value);
    // Avec une recherche, on cherche dans tout le catalogue
    const correspond = (c) => !recherche ||
      Outils.normaliser([c.nom, c.court, c.resume, c.boitier, c.groupe].join(" ")).includes(recherche);
    const visibles = COMPOSANTES.filter((c) =>
      (recherche || categorieActive === "tout" || c.categorie === categorieActive) && correspond(c));

    if (!visibles.length) {
      $("liste").innerHTML = `<p class="vide-liste">Aucune composante ne correspond à « ${echapper($("recherche").value)} ».</p>`;
      return;
    }

    let html = "";
    CATEGORIES.forEach((cat) => {
      const dansCat = visibles.filter((c) => c.categorie === cat.id);
      if (!dansCat.length) return;
      const groupes = [...new Set(dansCat.map((c) => c.groupe))];
      groupes.forEach((groupe) => {
        const items = dansCat.filter((c) => c.groupe === groupe);
        const titre = categorieActive === "tout" || recherche ? `${cat.nom} · ${groupe}` : groupe;
        const compact = GROUPES_COMPACTS.includes(groupe);
        html += `<h3 class="groupe-titre">${echapper(titre)}</h3><div class="items${compact ? " grille" : ""}">`;
        html += items.map((c) => compact
          ? `<button class="item" data-id="${c.id}" title="${echapper(c.nom)}" aria-current="${courante && c.id === courante.id}">${echapper(c.court)}</button>`
          : `<button class="item" data-id="${c.id}" aria-current="${courante && c.id === courante.id}"><b>${echapper(c.court)}</b><small>${echapper(c.resume)}</small></button>`
        ).join("");
        html += "</div>";
      });
    });
    $("liste").innerHTML = html;
  }

  /* ==========================================================================
     FICHE DE LA COMPOSANTE
     ========================================================================== */
  function choisir(id, { garderDefi = false } = {}) {
    const c = COMPOSANTES.find((x) => x.id === id);
    if (!c) return;
    courante = c;
    partieChoisie = null;
    Visionneuse.charger(c);

    $("nomComposante").textContent = c.nom;
    $("resumeComposante").textContent = c.resume;
    $("boitierComposante").textContent = c.boitier;
    $("description").textContent = c.description;
    $("caracteristiques").innerHTML = c.caracteristiques
      .map(([nom, valeur]) => `<div><dt>${echapper(nom)}</dt><dd>${echapper(valeur)}</dd></div>`).join("");
    $("symbole").innerHTML = SYMBOLES[c.symbole] || "<p class='note'>Symbole à venir.</p>";
    $("verification").textContent = c.verification;
    $("utilisation").textContent = c.utilisation;
    $("blocLabos").hidden = !c.labos;
    $("labos").textContent = c.labos || "";

    $("parties").innerHTML = Object.entries(c.parties).map(([cle, p]) =>
      `<li data-partie="${cle}" tabindex="0"><b>${echapper(p.nom)}</b><span class="repere">${echapper(p.repere)}</span><p>${echapper(p.texte)}</p></li>`
    ).join("");
    afficherPartie(null);

    // Marquer l'item actif dans le catalogue et mémoriser le choix
    document.querySelectorAll("#liste .item").forEach((b) => b.setAttribute("aria-current", b.dataset.id === c.id));
    history.replaceState(null, "", "#" + c.id);
    $("lienFiche").href = "fiche.html?id=" + encodeURIComponent(c.id);
    try { localStorage.setItem(CLE_MEMOIRE, c.id); } catch (_) { /* navigation privée */ }

    if (defi.actif && !garderDefi) nouvelleQuestion();
  }

  /* Affiche la fiche d'une partie (sous la visionneuse) et la surligne */
  function afficherPartie(cle) {
    partieChoisie = cle && courante.parties[cle] ? cle : null;
    Visionneuse.surligner(partieChoisie);
    document.querySelectorAll("#parties li").forEach((li) => li.setAttribute("aria-current", li.dataset.partie === partieChoisie));
    const zone = $("partieChoisie");
    if (!partieChoisie) {
      zone.innerHTML = `<p class="vide">Clique une partie du modèle (ou dans l'onglet « Anatomie ») pour savoir à quoi elle sert.</p>`;
      return;
    }
    const p = courante.parties[partieChoisie];
    zone.innerHTML = `<h3>${echapper(p.nom)}</h3><span class="repere">${echapper(p.repere)}</span><p>${echapper(p.texte)}</p>`;
  }

  /* ==========================================================================
     ONGLETS
     ========================================================================== */
  function ouvrirOnglet(nom) {
    document.querySelectorAll(".onglet").forEach((o) => o.setAttribute("aria-selected", o.dataset.onglet === nom));
    document.querySelectorAll(".contenu-onglet").forEach((s) => { s.hidden = s.dataset.contenu !== nom; });
  }

  /* ==========================================================================
     MODE DÉFI : trouver la partie demandée sur le modèle
     ========================================================================== */
  function basculerDefi() {
    defi.actif = !defi.actif;
    Object.assign(defi, { cible: null, bons: 0, total: 0, serie: 0, bloque: false });
    $("btnDefi").setAttribute("aria-pressed", defi.actif);
    $("btnDefi").textContent = defi.actif ? "Quitter le défi" : "🎯 Mode défi";
    $("defiBandeau").hidden = !defi.actif;
    $("caseMelange").hidden = !defi.actif;
    $("partieChoisie").hidden = defi.actif;
    $("aideScene").textContent = defi.actif
      ? "Défi : clique sur le modèle la partie demandée"
      : "Glisser : tourner · Molette ou pincer : zoom · Clic : identifier";
    // Pendant le défi, on cache l'onglet Anatomie (ce serait tricher!)
    document.querySelector('[data-onglet="anatomie"]').disabled = defi.actif;
    if (defi.actif) { ouvrirOnglet("fiche"); nouvelleQuestion(); } else afficherPartie(null);
  }

  function nouvelleQuestion() {
    const cles = Object.keys(courante.parties);
    // Une partie différente de la précédente, quand c'est possible
    const choix = cles.length > 1 ? cles.filter((c) => c !== defi.cible) : cles;
    defi.cible = choix[Math.floor(Math.random() * choix.length)];
    defi.bloque = false;
    Visionneuse.surligner(null);
    const bandeau = $("defiBandeau");
    bandeau.className = "defi-bandeau";
    $("defiQuestion").innerHTML = `Trouve : <span class="cible">${echapper(courante.parties[defi.cible].nom)}</span>`;
    majScore();
  }

  function repondre(cle) {
    if (defi.bloque || !cle) return;
    defi.bloque = true;
    defi.total++;
    const bon = cle === defi.cible;
    if (bon) { defi.bons++; defi.serie++; defi.meilleure = Math.max(defi.meilleure, defi.serie); } else defi.serie = 0;
    Visionneuse.surligner(defi.cible); // on montre toujours la bonne réponse
    $("defiBandeau").className = "defi-bandeau " + (bon ? "bon" : "mauvais");
    $("defiQuestion").textContent = bon
      ? "Bravo!"
      : `Non, ça c'est « ${courante.parties[cle].nom} ». La bonne réponse clignote.`;
    majScore();
    setTimeout(() => {
      if (!defi.actif) return;
      if ($("defiMelange").checked) {
        const autre = COMPOSANTES[Math.floor(Math.random() * COMPOSANTES.length)];
        choisir(autre.id, { garderDefi: true });
      }
      nouvelleQuestion();
    }, bon ? 1100 : 2200);
  }

  function majScore() {
    $("defiScore").textContent = `${defi.bons} / ${defi.total} · série ${defi.serie} (record ${defi.meilleure})`;
  }

  /* ==========================================================================
     ÉVÉNEMENTS
     ========================================================================== */
  $("categories").addEventListener("click", (e) => {
    const b = e.target.closest(".puce");
    if (!b) return;
    categorieActive = b.dataset.categorie;
    afficherPuces();
    afficherListe();
  });
  $("recherche").addEventListener("input", afficherListe);
  $("liste").addEventListener("click", (e) => {
    const b = e.target.closest(".item");
    if (b) choisir(b.dataset.id);
  });

  document.querySelector(".onglets").addEventListener("click", (e) => {
    const o = e.target.closest(".onglet");
    if (o && !o.disabled) ouvrirOnglet(o.dataset.onglet);
  });

  $("parties").addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (li) afficherPartie(li.dataset.partie === partieChoisie ? null : li.dataset.partie);
  });
  $("parties").addEventListener("keydown", (e) => {
    const li = e.target.closest("li");
    if (li && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); afficherPartie(li.dataset.partie); }
  });

  $("btnRecentrer").addEventListener("click", () => Visionneuse.recentrer());
  $("btnRotation").addEventListener("click", () => {
    const actif = $("btnRotation").getAttribute("aria-pressed") !== "true";
    $("btnRotation").setAttribute("aria-pressed", actif);
    Visionneuse.definirRotationAuto(actif);
  });
  $("btnLien").addEventListener("click", async () => {
    const lien = location.href.split("#")[0] + "#" + courante.id;
    try {
      await navigator.clipboard.writeText(lien);
      $("btnLien").textContent = "Lien copié ✓";
    } catch (_) {
      window.prompt("Copie ce lien :", lien);
    }
    setTimeout(() => { $("btnLien").textContent = "Copier le lien"; }, 1800);
  });
  $("btnDefi").addEventListener("click", basculerDefi);

  /* Ouvrir une composante si l'adresse change (#id) */
  window.addEventListener("hashchange", () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && (!courante || id !== courante.id)) choisir(id);
  });

  /* ==========================================================================
     DÉMARRAGE
     ========================================================================== */
  afficherPuces();
  afficherListe();

  if (typeof THREE === "undefined") {
    $("scene").innerHTML = `<p class="message-erreur">La bibliothèque 3D (vendor/three.min.js) n'a pas pu être chargée.</p>`;
    return;
  }

  Visionneuse.init($("canvas3d"), $("scene"));
  const reduireMouvement = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rotation = CONFIG.rotationAuto && !reduireMouvement;
  Visionneuse.definirRotationAuto(rotation);
  $("btnRotation").setAttribute("aria-pressed", rotation);

  Visionneuse.surClic((cle) => {
    if (defi.actif) repondre(cle);
    else afficherPartie(cle === partieChoisie ? null : cle);
  });
  Visionneuse.surSurvol((cle, e) => {
    const bulle = $("infobulle");
    if (!cle || defi.actif || !e) { bulle.hidden = true; return; }
    const r = $("scene").getBoundingClientRect();
    bulle.textContent = courante.parties[cle] ? courante.parties[cle].nom : cle;
    bulle.style.left = (e.clientX - r.left) + "px";
    bulle.style.top = (e.clientY - r.top) + "px";
    bulle.hidden = false;
  });

  // Ordre de priorité : lien (#id) → dernière composante vue → config.js
  let depart = decodeURIComponent(location.hash.slice(1));
  if (!COMPOSANTES.some((c) => c.id === depart)) {
    try { depart = localStorage.getItem(CLE_MEMOIRE); } catch (_) { depart = null; }
  }
  if (!COMPOSANTES.some((c) => c.id === depart)) depart = CONFIG.composanteDeDepart;
  if (!COMPOSANTES.some((c) => c.id === depart)) depart = COMPOSANTES[0].id;
  choisir(depart);
})();
