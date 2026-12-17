/* ==========================================================================
   installation.js — Rend l'outil installable comme une application
   (ordinateur, Chromebook, Android) et utilisable hors ligne.
   Ne fonctionne que sur un site Web (GitHub Pages), pas en ouvrant
   index.html directement à partir d'un dossier.
   ========================================================================== */
(() => {
  if (!("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return;
  navigator.serviceWorker.register("sw.js").catch((e) => console.warn("Mode hors ligne indisponible :", e));

  // Chrome et Edge proposent l'installation : on affiche notre propre bouton
  const bouton = document.getElementById("btnInstaller");
  if (!bouton) return;
  let demande = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    demande = e;
    bouton.hidden = false;
  });
  bouton.addEventListener("click", async () => {
    if (!demande) return;
    demande.prompt();
    await demande.userChoice;
    demande = null;
    bouton.hidden = true;
  });
  window.addEventListener("appinstalled", () => { bouton.hidden = true; });
})();
