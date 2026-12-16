/* ==========================================================================
   config.js — Réglages généraux de l'outil
   C'est le seul fichier à modifier pour changer le titre, le sous-titre
   ou la composante affichée à l'ouverture.
   ========================================================================== */

window.CONFIG = {
  // Titre affiché dans l'en-tête et dans l'onglet du navigateur
  titre: "Explorateur de composantes",

  // Ligne sous le titre (programme, cours, compétence…)
  sousTitre: "Électronique · DEP 5295 Électricité et DEP 5388 Électromécanique",

  // Texte du pied de page (laisser "" pour ne rien afficher)
  piedDePage: "Outil pédagogique. Modèles 3D simplifiés : toujours confirmer avec la fiche technique du fabricant.",

  // Identifiant (id) de la composante montrée à la première visite.
  // La liste des id est dans js/composantes.js.
  composanteDeDepart: "r4700",

  // Rotation automatique du modèle à l'ouverture (true = oui, false = non)
  rotationAuto: true
};
