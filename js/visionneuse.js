/* ==========================================================================
   visionneuse.js — La scène 3D : caméra, éclairage, rotation à la souris
   ou au doigt, zoom, et détection de la partie cliquée.
   On n'a normalement pas besoin de modifier ce fichier.
   ========================================================================== */

const Visionneuse = (() => {
  let scene, camera, rendu, pivot, modele = null, canvas, conteneur;
  let cliquables = [];
  let rayon = 2, inclinaisonDepart = 0, zoom = 1;
  let partieActive = null;
  let rotationAuto = true;
  let surClic = () => {}, surSurvol = () => {};
  const COULEUR_SURBRILLANCE = 0xf59e0b;

  /* ---------- Démarrage ---------- */
  function init(elementCanvas, elementConteneur) {
    canvas = elementCanvas;
    conteneur = elementConteneur;
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(35, 1, 0.05, 200);
    rendu = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    rendu.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    rendu.toneMapping = THREE.ACESFilmicToneMapping;

    // Éclairage : ciel + lumière principale + contre-jour
    scene.add(new THREE.HemisphereLight(0xffffff, 0x7f8f8a, 0.9));
    const principale = new THREE.DirectionalLight(0xffffff, 1.2);
    principale.position.set(3, 6, 7);
    scene.add(principale);
    const contre = new THREE.DirectionalLight(0xdff3ff, 0.5);
    contre.position.set(-6, 2, -5);
    scene.add(contre);

    pivot = new THREE.Group();
    scene.add(pivot);

    new ResizeObserver(ajusterTaille).observe(conteneur);
    brancherControles();
    boucle();
  }

  /* ---------- Charger une composante ---------- */
  function charger(composante) {
    if (modele) {
      pivot.remove(modele);
      modele.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
      });
    }
    cliquables = [];
    partieActive = null;
    modele = new THREE.Group();
    pivot.add(modele);

    const fabrique = MODELES[composante.modele.type];
    if (!fabrique) { console.warn("Modèle 3D introuvable :", composante.modele.type); return; }
    const reglages = fabrique(creerOutils3D(modele, cliquables), composante.modele, composante) || {};

    // Centrer le modèle et mesurer sa taille pour placer la caméra
    modele.updateMatrixWorld(true);
    const boite = new THREE.Box3().setFromObject(modele);
    modele.position.sub(boite.getCenter(new THREE.Vector3()));
    rayon = boite.getSize(new THREE.Vector3()).length() / 2;
    inclinaisonDepart = reglages.inclinaison || 0;
    recentrer();
  }

  /* ---------- Caméra ---------- */
  function ajusterTaille() {
    const l = conteneur.clientWidth, h = conteneur.clientHeight;
    if (!l || !h) return;
    rendu.setSize(l, h, false);
    camera.aspect = l / h;
    camera.updateProjectionMatrix();
    placerCamera();
  }
  function placerCamera() {
    const demiV = THREE.MathUtils.degToRad(camera.fov) / 2;
    const demiH = Math.atan(Math.tan(demiV) * camera.aspect);
    const distance = (rayon / Math.sin(Math.min(demiV, demiH))) * 0.95 * zoom;
    camera.position.set(0, distance * 0.25, distance);
    camera.lookAt(0, 0, 0);
  }
  function recentrer() {
    zoom = 1;
    pivot.rotation.set(inclinaisonDepart, -0.35, 0);
    ajusterTaille();
  }

  /* ---------- Souris, doigts et clavier ---------- */
  function brancherControles() {
    const pointeurs = new Map();
    let depart = null, deplace = false, ecartPince = 0;

    canvas.addEventListener("pointerdown", (e) => {
      canvas.setPointerCapture(e.pointerId);
      pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointeurs.size === 1) { depart = { x: e.clientX, y: e.clientY }; deplace = false; }
      if (pointeurs.size === 2) ecartPince = distancePointeurs(pointeurs);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!pointeurs.has(e.pointerId)) {
        // Simple survol à la souris : afficher le nom de la partie
        if (e.pointerType === "mouse") {
          const partie = partieSous(e);
          canvas.classList.toggle("sur-partie", !!partie);
          surSurvol(partie, e);
        }
        return;
      }
      const avant = pointeurs.get(e.pointerId);
      pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointeurs.size === 1) {
        const dx = e.clientX - avant.x, dy = e.clientY - avant.y;
        if (depart && Math.hypot(e.clientX - depart.x, e.clientY - depart.y) > 5) deplace = true;
        tourner(dx * 0.01, dy * 0.01);
      } else if (pointeurs.size === 2) {
        const ecart = distancePointeurs(pointeurs);
        if (ecartPince > 0) changerZoom(ecartPince / ecart);
        ecartPince = ecart;
        deplace = true;
      }
      surSurvol(null, e);
    });

    const fin = (e) => {
      if (!pointeurs.has(e.pointerId)) return;
      pointeurs.delete(e.pointerId);
      if (pointeurs.size === 0 && !deplace && e.type === "pointerup") surClic(partieSous(e));
      if (pointeurs.size === 0) depart = null;
    };
    canvas.addEventListener("pointerup", fin);
    canvas.addEventListener("pointercancel", fin);
    canvas.addEventListener("pointerleave", () => surSurvol(null));

    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      changerZoom(1 + Math.sign(e.deltaY) * 0.1);
    }, { passive: false });

    // Flèches pour tourner, + et − pour zoomer (accessibilité clavier)
    canvas.addEventListener("keydown", (e) => {
      const pas = 0.15;
      const actions = {
        ArrowLeft: () => tourner(-pas, 0), ArrowRight: () => tourner(pas, 0),
        ArrowUp: () => tourner(0, -pas), ArrowDown: () => tourner(0, pas),
        "+": () => changerZoom(0.9), "=": () => changerZoom(0.9), "-": () => changerZoom(1.1)
      };
      if (actions[e.key]) { e.preventDefault(); actions[e.key](); }
    });
  }
  function distancePointeurs(pointeurs) {
    const [a, b] = [...pointeurs.values()];
    return Math.hypot(a.x - b.x, a.y - b.y) || 1;
  }
  function tourner(dx, dy) {
    pivot.rotation.y += dx;
    pivot.rotation.x = Math.max(-1.4, Math.min(1.4, pivot.rotation.x + dy));
  }
  function changerZoom(facteur) {
    zoom = Math.max(0.35, Math.min(2.5, zoom * facteur));
    placerCamera();
  }

  /* Trouve la partie sous le pointeur. On « traverse » les coques
     transparentes (lentille de DEL, tube de fusible) s'il y a quelque
     chose derrière. */
  const lanceur = new THREE.Raycaster();
  function partieSous(e) {
    if (!e || !modele) return null;
    const r = canvas.getBoundingClientRect();
    const point = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    lanceur.setFromCamera(point, camera);
    const touches = lanceur.intersectObjects(cliquables, false);
    if (!touches.length) return null;
    const solide = touches.find((t) => !t.object.userData.traversable);
    return (solide || touches[0]).object.userData.partie;
  }

  /* ---------- Surbrillance ---------- */
  function surligner(partie) {
    partieActive = partie || null;
    cliquables.forEach((m) => {
      if (m.userData.partie !== partieActive) {
        m.material.emissive.setHex(m.userData.emissifDepart);
        m.material.emissiveIntensity = m.userData.intensiteDepart;
      }
    });
  }

  /* ---------- Boucle d'affichage ---------- */
  function boucle(temps = 0) {
    requestAnimationFrame(boucle);
    if (rotationAuto && !partieActive && modele) pivot.rotation.y += 0.005;
    if (partieActive) {
      const pulsation = 0.45 + 0.25 * Math.sin(temps / 220);
      cliquables.forEach((m) => {
        if (m.userData.partie === partieActive) {
          m.material.emissive.setHex(COULEUR_SURBRILLANCE);
          m.material.emissiveIntensity = pulsation;
        }
      });
    }
    rendu.render(scene, camera);
  }

  return {
    init, charger, recentrer, surligner,
    definirRotationAuto: (oui) => { rotationAuto = oui; },
    surClic: (fn) => { surClic = fn; },
    surSurvol: (fn) => { surSurvol = fn; }
  };
})();
