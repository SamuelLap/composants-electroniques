/* ==========================================================================
   sw.js — « Service worker » : permet d'installer l'outil comme une
   application et de l'utiliser SANS Internet.

   Fonctionnement : chaque fichier est servi tout de suite depuis la copie
   gardée sur l'appareil, puis mis à jour en arrière-plan quand Internet est
   disponible. Une modification publiée sur GitHub apparaît donc chez l'élève
   à sa deuxième ouverture de l'outil.

   Si on ajoute un nouveau fichier à l'outil, on peut l'ajouter à la liste
   FICHIERS ci-dessous (pour qu'il soit disponible hors ligne dès
   l'installation). Ce n'est pas obligatoire : il sera gardé dès sa
   première utilisation.
   ========================================================================== */

const CACHE = "explorateur-composantes-v1";
const FICHIERS = [
  "./", "./index.html", "./fiche.html", "./manifest.webmanifest",
  "./css/style.css", "./css/fiche.css",
  "./js/config.js", "./js/outils.js", "./js/symboles.js", "./js/composantes.js",
  "./js/fiches.js", "./js/modeles3d.js", "./js/visionneuse.js", "./js/app.js",
  "./js/fiche.js", "./js/installation.js", "./vendor/three.min.js",
  "./icones/icone-192.png", "./icones/icone-512.png"
];

// Installation : on garde une copie de tous les fichiers
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

// Activation : on efface les anciennes copies (si CACHE a changé de nom)
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((noms) => Promise.all(noms.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Chaque demande : copie locale tout de suite, mise à jour en arrière-plan
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const copie = await cache.match(req, { ignoreSearch: true });
      const reseau = fetch(req)
        .then((rep) => { if (rep.ok) cache.put(req, rep.clone()); return rep; })
        .catch(() => copie);
      return copie || reseau;
    })
  );
});
