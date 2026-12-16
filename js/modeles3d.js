/* ==========================================================================
   modeles3d.js — Formes 3D des composantes (avec three.js)
   Chaque entrée de MODELES dessine une famille de composantes avec des
   formes simples (boîtes, cylindres…). Le 2e argument de « k.maille »
   (ou de k.boite, k.cylindre…) est le nom de la PARTIE : c'est ce qui
   rend la pièce cliquable et la relie à la fiche (champ « parties »).

   Unités : 1 unité ≈ 5 mm. Axe Y = haut, axe Z = vers l'élève.
   Chaque fonction peut retourner { inclinaison } : angle de départ
   (en radians) pour mieux voir le modèle.
   ========================================================================== */

/* Boîte à outils 3D, créée pour chaque modèle par la visionneuse.
   groupe : l'objet THREE.Group qui reçoit les pièces
   cliquables : la liste où on ajoute les pièces qui ont une partie */
function creerOutils3D(groupe, cliquables) {
  const k = {};

  k.materiau = (couleur, options = {}) =>
    new THREE.MeshStandardMaterial(Object.assign({ color: couleur, roughness: 0.5, metalness: 0.05 }, options));
  k.metal = () => k.materiau(0xd4d8dc, { metalness: 0.6, roughness: 0.3 });
  k.etain = () => k.materiau(0xdfe3e6, { metalness: 0.55, roughness: 0.35 });

  /* Ajoute une pièce au modèle. traversable = coque transparente
     qu'on peut « traverser » au clic pour atteindre ce qu'il y a dedans. */
  k.maille = (geometrie, materiau, partie, traversable = false) => {
    const m = new THREE.Mesh(geometrie, materiau);
    groupe.add(m);
    if (partie) {
      m.userData.partie = partie;
      m.userData.traversable = traversable;
      m.userData.emissifDepart = materiau.emissive ? materiau.emissive.getHex() : 0;
      m.userData.intensiteDepart = materiau.emissiveIntensity || 0;
      cliquables.push(m);
    }
    return m;
  };

  /* Tourne une géométrie pour que son axe soit horizontal (axe X) */
  k.horizontal = (g) => g.rotateZ(-Math.PI / 2);
  /* Tourne une géométrie pour que son axe pointe vers l'élève (axe Z) */
  k.versAvant = (g) => g.rotateX(Math.PI / 2);

  k.boite = (l, h, p, couleur, partie, options) =>
    k.maille(new THREE.BoxGeometry(l, h, p), k.materiau(couleur, options), partie);

  k.cylindre = (r, h, couleur, partie, options, segments = 40) =>
    k.maille(new THREE.CylinderGeometry(r, r, h, segments), k.materiau(couleur, options), partie);

  /* Patte horizontale centrée en x */
  k.patteH = (x, longueur, partie, r = 0.045) => {
    const m = k.maille(k.horizontal(new THREE.CylinderGeometry(r, r, longueur, 12)), k.etain(), partie);
    m.position.x = x;
    return m;
  };
  /* Patte verticale ronde qui descend à partir de yHaut */
  k.patteV = (x, yHaut, longueur, partie, r = 0.04, z = 0) => {
    const m = k.maille(new THREE.CylinderGeometry(r, r, longueur, 12), k.etain(), partie);
    m.position.set(x, yHaut - longueur / 2, z);
    return m;
  };
  /* Patte plate (CI, transistors) qui descend à partir de yHaut */
  k.patteP = (x, yHaut, longueur, partie, l = 0.07, p = 0.03, z = 0) => {
    const m = k.maille(new THREE.BoxGeometry(l, longueur, p), k.etain(), partie);
    m.position.set(x, yHaut - longueur / 2, z);
    return m;
  };

  /* Texture dessinée sur un canevas 2D */
  k.texture = (dessin, l = 512, h = 256) => {
    const c = document.createElement("canvas");
    c.width = l; c.height = h;
    dessin(c.getContext("2d"), l, h);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    if ("colorSpace" in t) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  /* Texture de texte centré (une ou plusieurs lignes) */
  k.textureTexte = (lignes, fond, encre, l = 512, h = 256, taille = 80) =>
    k.texture((g, L, H) => {
      g.fillStyle = fond; g.fillRect(0, 0, L, H);
      g.fillStyle = encre; g.textAlign = "center"; g.textBaseline = "middle";
      g.font = `bold ${taille}px Arial, sans-serif`;
      const interligne = taille * 1.15, y0 = H / 2 - (lignes.length - 1) * interligne / 2;
      lignes.forEach((ligne, i) => g.fillText(ligne, L / 2, y0 + i * interligne));
    }, l, h);
  /* Petite plaque plane qui porte une texture (marquage) */
  k.plaque = (l, h, texture, partie) =>
    k.maille(new THREE.PlaneGeometry(l, h), k.materiau(0xffffff, { map: texture, roughness: 0.6 }), partie);

  /* Fil souple qui passe par une liste de points [x, y, z] */
  k.fil = (points, r, couleur, partie) =>
    k.maille(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 48, r, 10),
      k.materiau(couleur, { roughness: 0.6 }), partie);

  return k;
}

const MODELES = {

  /* ----- Résistance ¼ W : corps en « os », 4 bandes ----- */
  resistance(k, p) {
    const profil = [[0, -0.9], [0.27, -0.9], [0.37, -0.8], [0.38, -0.52], [0.31, -0.42], [0.3, 0.42], [0.31, 0.52], [0.38, 0.8], [0.37, 0.9], [0.27, 0.9], [0, 0.9]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    k.maille(k.horizontal(new THREE.LatheGeometry(profil, 48)), k.materiau(0xdcc8a0, { roughness: 0.65 }), "corps");
    const bande = (x, r, couleur, partie) => {
      const metallique = couleur === Outils.OR.hex || couleur === Outils.ARGENT.hex;
      const m = k.maille(k.horizontal(new THREE.CylinderGeometry(r, r, 0.14, 48)),
        k.materiau(couleur, { roughness: 0.45, metalness: metallique ? 0.6 : 0.05 }), partie);
      m.position.x = x;
    };
    bande(-0.62, 0.385, p.couleurs[0], "b1");
    bande(-0.3, 0.315, p.couleurs[1], "b2");
    bande(-0.02, 0.315, p.couleurs[2], "b3");
    bande(0.62, 0.385, p.couleurs[3], "b4");
    k.patteH(-1.95, 2.1, "fils");
    k.patteH(1.95, 2.1, "fils");
    return { inclinaison: 0.3 };
  },

  /* ----- Résistance de puissance dans un boîtier de céramique ----- */
  resistanceCiment(k, p) {
    k.boite(2.4, 0.8, 0.8, 0xeeeae0, "corps", { roughness: 0.95 });
    k.plaque(2.0, 0.45, k.textureTexte(p.texte, "#eeeae0", "#2a2f33", 768, 170, 90), "marquage").position.z = 0.402;
    k.patteH(-2.1, 1.8, "fils", 0.06);
    k.patteH(2.1, 1.8, "fils", 0.06);
    return { inclinaison: 0.25 };
  },

  /* ----- Potentiomètre rotatif ----- */
  potentiometre(k, p) {
    k.maille(k.versAvant(new THREE.CylinderGeometry(0.65, 0.65, 0.38, 48)), k.materiau(0x3b4148, { roughness: 0.6 }), "corps");
    const couvercle = k.maille(k.versAvant(new THREE.CylinderGeometry(0.66, 0.66, 0.06, 48)), k.metal(), "corps");
    couvercle.position.z = 0.2;
    k.maille(k.versAvant(new THREE.CylinderGeometry(0.22, 0.22, 0.3, 32)), k.metal(), "axe").position.z = 0.38;
    k.maille(k.versAvant(new THREE.CylinderGeometry(0.14, 0.14, 0.8, 24)), k.materiau(0xc9ced3, { metalness: 0.5 }), "axe").position.z = 0.9;
    k.boite(0.04, 0.28, 0.08, 0x555b62, "axe").position.z = 1.27;
    const etiquette = k.plaque(0.55, 0.2, k.textureTexte([p.texte], "#d4d8dc", "#20252a", 384, 140, 90), "corps");
    etiquette.position.set(0, -0.38, 0.235);
    k.boite(1.05, 0.12, 0.3, 0x2a3138, "corps").position.y = -0.62;
    [["p1", -0.32], ["p2", 0], ["p3", 0.32]].forEach(([partie, x]) => k.patteP(x, -0.66, 0.9, partie, 0.1, 0.03));
    return { inclinaison: 0.15 };
  },

  /* ----- Photorésistance ----- */
  ldr(k) {
    k.maille(k.versAvant(new THREE.CylinderGeometry(0.36, 0.36, 0.14, 48)), k.materiau(0xece4cf, { roughness: 0.8 }), "cellule");
    const serpentin = k.texture((g, L, H) => {
      g.fillStyle = "#dcd2b4"; g.fillRect(0, 0, L, H);
      g.strokeStyle = "#c45a1c"; g.lineWidth = 16; g.beginPath();
      for (let i = 0; i < 9; i++) {
        const y = 40 + i * (H - 80) / 8;
        g.moveTo(i % 2 ? L - 60 : 60, y); g.lineTo(i % 2 ? 60 : L - 60, y);
        if (i < 8) g.lineTo(i % 2 ? 60 : L - 60, y + (H - 80) / 8);
      }
      g.stroke();
    }, 512, 512);
    k.maille(new THREE.CircleGeometry(0.31, 48), k.materiau(0xffffff, { map: serpentin }), "cellule").position.z = 0.071;
    [-0.12, 0.12].forEach((x) => k.patteV(x, -0.3, 1.9, "pattes", 0.035));
    return { inclinaison: 0 };
  },

  /* ----- Thermistance CTN (goutte d'époxy) ----- */
  ctn(k) {
    const tete = k.maille(new THREE.SphereGeometry(0.3, 32, 24), k.materiau(0x1f3f8a, { roughness: 0.35 }), "tete");
    tete.scale.set(1, 1.3, 0.7);
    [-0.1, 0.1].forEach((x) => k.patteV(x, -0.25, 2.1, "pattes", 0.03));
    return { inclinaison: 0 };
  },

  /* ----- Condensateur électrolytique ----- */
  electrolytique(k, p) {
    const r = p.diametre * 0.06, h = p.hauteur * 0.06 + 0.2;
    // Texture du manchon : texte au centre, déplacé vers l'avant par l'offset
    const circonference = 2 * Math.PI * r;
    const L = 1024, H = Math.max(128, Math.round(L * h / circonference));
    const manchon = k.texture((g, W, Ht) => {
      g.fillStyle = "#16365f"; g.fillRect(0, 0, W, Ht);
      g.fillStyle = "#eef2f7"; g.textAlign = "center"; g.textBaseline = "middle";
      const taille = Math.min(Ht / (p.texte.length + 1.5), W / 16);
      g.font = `bold ${taille}px Arial, sans-serif`;
      p.texte.forEach((t, i) => g.fillText(t, W * 0.5, Ht / 2 + (i - (p.texte.length - 1) / 2) * taille * 1.2));
    }, L, H);
    manchon.wrapS = THREE.RepeatWrapping;
    manchon.offset.x = 0.5;
    k.maille(new THREE.CylinderGeometry(r, r, h, 48), k.materiau(0xffffff, { map: manchon, roughness: 0.4 }), "boitier").position.y = h / 2;
    // Bande « − » du côté droit (+X)
    const bandeTex = k.texture((g, W, Ht) => {
      g.fillStyle = "#c9d0d8"; g.fillRect(0, 0, W, Ht);
      g.fillStyle = "#16365f";
      for (let y = Ht * 0.08; y < Ht * 0.92; y += Ht * 0.12) g.fillRect(W * 0.3, y, W * 0.4, Ht * 0.03);
    }, 128, 512);
    k.maille(new THREE.CylinderGeometry(r * 1.01, r * 1.01, h * 0.97, 24, 1, true, Math.PI / 2 - 0.45, 0.9),
      k.materiau(0xffffff, { map: bandeTex, side: THREE.DoubleSide }), "bande").position.y = h / 2;
    // Évent sur le dessus
    k.maille(new THREE.CylinderGeometry(r * 0.96, r * 0.96, 0.02, 48), k.metal(), "event").position.y = h + 0.006;
    [0, Math.PI / 2].forEach((angle) => {
      const rainure = k.boite(r * 1.3, 0.02, 0.035, 0x7d838a, "event");
      rainure.position.y = h + 0.017; rainure.rotation.y = angle;
    });
    k.cylindre(r * 0.94, 0.05, 0x222222, "boitier").position.y = -0.01;
    const ecart = r > 0.45 ? 0.25 : 0.13;
    k.patteV(-ecart, 0, 1.8, "plus", 0.04);
    k.patteV(ecart, 0, 1.35, "moins", 0.04);
    return { inclinaison: 0.05 };
  },

  /* ----- Condensateur céramique (disque) ----- */
  ceramique(k, p) {
    const disque = k.maille(k.versAvant(new THREE.CylinderGeometry(0.6, 0.6, 0.22, 48)), k.materiau(0xd08a3a, { roughness: 0.7 }), "disque");
    disque.position.y = 1.1;
    const texte = k.maille(new THREE.CircleGeometry(0.45, 40),
      k.materiau(0xffffff, { map: k.textureTexte([p.code], "#d08a3a", "#2c1606", 256, 256, 120), roughness: 0.7 }), "code");
    texte.position.set(0, 1.1, 0.111);
    [-0.2, 0.2].forEach((x) => k.patteV(x, 0.6, 2.2, "pattes"));
    return { inclinaison: 0 };
  },

  /* ----- Diodes axiales : noire (1N400x), verre (1N4148, zener), diac ----- */
  diode(k, p) {
    if (p.style === "noire") {
      k.maille(k.horizontal(new THREE.CylinderGeometry(0.48, 0.48, 1.6, 40)), k.materiau(0x1d1e20, { roughness: 0.6 }), "corps");
      const bande = k.maille(k.horizontal(new THREE.CylinderGeometry(0.487, 0.487, 0.26, 40)), k.materiau(0xc8ccd0, { roughness: 0.35 }), "bande");
      bande.position.x = 0.56;
      k.patteH(-1.9, 2.2, "anode");
      k.patteH(1.9, 2.2, "cathode");
      return { inclinaison: 0.3 };
    }
    const grosse = !!p.grosse;
    const r = grosse ? 0.34 : 0.24, long = grosse ? 1.0 : 0.7;
    const verre = k.materiau(p.couleurVerre || 0xe6a050, { transparent: true, opacity: 0.6, roughness: 0.08 });
    k.maille(k.horizontal(new THREE.CapsuleGeometry(r, long, 8, 32)), verre, "corps");
    k.boite(r * 0.45, r * 0.45, r * 0.45, 0x1a1a1a, "corps");
    k.maille(k.horizontal(new THREE.CylinderGeometry(0.05, 0.05, long + r, 12)), k.metal(), "corps");
    const aRetour = { inclinaison: 0.3 };
    if (p.style === "diac") {
      k.patteH(-1.5, 2, "a1", 0.04);
      k.patteH(1.5, 2, "a2", 0.04);
      return aRetour;
    }
    const bande = k.maille(k.horizontal(new THREE.CylinderGeometry(r * 1.02, r * 1.02, 0.18, 40)), k.materiau(0x141414, { roughness: 0.4 }), "bande");
    bande.position.x = long / 2 - 0.05;
    k.patteH(-(long / 2 + r + 0.95), 2, "anode", 0.04);
    k.patteH(long / 2 + r + 0.95, 2, "cathode", 0.04);
    return aRetour;
  },

  /* ----- DEL 5 mm ----- */
  del(k, p) {
    // Collerette avec un méplat (côté cathode, à droite)
    const forme = new THREE.Shape(), a = 0.5;
    forme.absarc(0, 0, 0.6, a, Math.PI * 2 - a, false);
    forme.closePath();
    const collerette = k.maille(new THREE.ExtrudeGeometry(forme, { depth: 0.12, bevelEnabled: false, curveSegments: 48 }).rotateX(-Math.PI / 2),
      k.materiau(p.couleur, { transparent: true, opacity: 0.85, roughness: 0.25 }), "meplat");
    collerette.position.y = 0;
    // Dôme
    const profil = [new THREE.Vector2(0, 0.12), new THREE.Vector2(0.5, 0.12), new THREE.Vector2(0.5, 0.9)];
    for (let i = 1; i <= 14; i++) {
      const t = (i / 14) * Math.PI / 2;
      profil.push(new THREE.Vector2(0.5 * Math.cos(t), 0.9 + 0.5 * Math.sin(t)));
    }
    k.maille(new THREE.LatheGeometry(profil, 48), k.materiau(p.couleur, {
      transparent: true, opacity: 0.4, roughness: 0.1, emissive: p.couleur, emissiveIntensity: 0.2,
      depthWrite: false, side: THREE.DoubleSide
    }), "lentille", true);
    // Intérieur : poteau d'anode et cuvette de cathode
    k.boite(0.08, 0.6, 0.05, 0xdfe3e6, "anode", { metalness: 0.5 }).position.set(-0.24, 0.42, 0);
    k.boite(0.3, 0.52, 0.06, 0xdfe3e6, "puce", { metalness: 0.5 }).position.set(0.18, 0.38, 0);
    k.boite(0.12, 0.05, 0.12, 0x222222, "puce").position.set(0.14, 0.67, 0);
    k.patteV(-0.25, 0.05, 2.5, "anode");
    k.patteV(0.25, 0.05, 2.0, "cathode");
    return { inclinaison: 0 };
  },

  /* ----- Pont redresseur en ligne ----- */
  pont(k) {
    k.boite(1.6, 1.0, 0.38, 0x202124, "corps", { roughness: 0.6 });
    const marquage = k.texture((g, L, H) => {
      g.fillStyle = "#202124"; g.fillRect(0, 0, L, H);
      g.fillStyle = "#cfd3d7"; g.textAlign = "center"; g.textBaseline = "middle";
      g.font = "bold 60px Arial"; g.fillText("GBU4J", L / 2, H * 0.3);
      g.font = "bold 100px Arial";
      ["+", "~", "~", "−"].forEach((s, i) => g.fillText(s, L * (0.2 + i * 0.2), H * 0.72));
    }, 512, 320);
    k.plaque(1.5, 0.94, marquage, "corps").position.z = 0.191;
    [["plus", -0.48], ["ca", -0.16], ["ca", 0.16], ["moins", 0.48]].forEach(([partie, x]) => k.patteP(x, -0.5, 1.5, partie, 0.1, 0.05));
    return { inclinaison: 0 };
  },

  /* ----- Afficheur 7 segments ----- */
  afficheur7(k) {
    k.boite(1.1, 1.5, 0.4, 0x2c2c2e, "boitier", { roughness: 0.7 });
    k.boite(1.0, 1.4, 0.01, 0x111113, "boitier").position.z = 0.2;
    const allume = { emissive: 0xff2010, emissiveIntensity: 0.9, roughness: 0.3 };
    const segment = (x, y, l, h) => k.boite(l, h, 0.03, 0xff3020, "segments", allume).position.set(x, y, 0.215);
    const L = 0.42, E = 0.08;
    segment(0, 0.52, L, E); segment(0, 0, L, E); segment(0, -0.52, L, E);
    segment(-0.26, 0.26, E, L); segment(0.26, 0.26, E, L); segment(-0.26, -0.26, E, L); segment(0.26, -0.26, E, L);
    k.maille(k.versAvant(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 20)), k.materiau(0xff3020, allume), "point").position.set(0.42, -0.56, 0.215);
    // Broches à l'arrière : rangée du bas = 1 à 5 (gauche à droite), rangée du haut = 10 à 6
    for (let i = 0; i < 5; i++) {
      const x = -0.4 + i * 0.2;
      [[-0.6, i + 1], [0.6, 10 - i]].forEach(([y, numero]) => {
        const partie = (numero === 3 || numero === 8) ? "communs" : numero === 5 ? "point" : "broches";
        k.maille(k.versAvant(new THREE.CylinderGeometry(0.03, 0.03, 0.8, 10)), k.etain(), partie).position.set(x, y, -0.6);
      });
    }
    return { inclinaison: 0.05 };
  },

  /* ----- Transistor TO-92 (face plate vers l'élève) ----- */
  to92(k, p) {
    const r = 0.46, h = 0.92;
    k.maille(new THREE.CylinderGeometry(r, r, h, 40, 1, false, Math.PI / 2, Math.PI), k.materiau(0x1d1e20, { roughness: 0.6 }), "corps").position.y = h / 2;
    k.plaque(2 * r, h, k.textureTexte(p.texte, "#1d1e20", "#c2c6ca", 256, 256, 68), "corps").position.set(0, h / 2, 0.002);
    [["p1", -0.25], ["p2", 0], ["p3", 0.25]].forEach(([partie, x]) => k.patteP(x, 0, 2.1, partie));
    return { inclinaison: 0 };
  },

  /* ----- Boîtier TO-220 (régulateurs, TIP120, MOSFET) ----- */
  to220(k, p) {
    const L = 1.0, H = 0.9, P = 0.45;
    k.boite(L, H, P, 0x1d1e20, "corps", { roughness: 0.6 });
    const taille = p.texte[0].length > 7 ? 70 : 86;
    k.plaque(L * 0.92, H * 0.36, k.textureTexte(p.texte, "#1d1e20", "#c2c6ca", 512, 170, taille), "corps").position.set(0, 0.08, P / 2 + 0.002);
    const languette = k.boite(L, 1.55, 0.12, 0xcfd3d7, "languette", { metalness: 0.6, roughness: 0.28 });
    languette.position.set(0, 0.32, -P / 2 - 0.06);
    k.maille(k.versAvant(new THREE.CylinderGeometry(0.17, 0.17, 0.14, 32)), k.materiau(0x3a3f44), "languette").position.set(0, 0.8, -P / 2 - 0.06);
    [["p1", -0.254], ["p2", 0], ["p3", 0.254]].forEach(([partie, x]) => {
      k.boite(0.12, 0.25, 0.05, 0xdfe3e6, partie, { metalness: 0.55, roughness: 0.35 }).position.set(x, -H / 2 - 0.12, 0);
      k.patteP(x, -H / 2 - 0.24, 1.5, partie, 0.07, 0.04);
    });
    return { inclinaison: 0 };
  },

  /* ----- Boîtier TO-225 / TO-126 (SCR C106, triac 2N607x) ----- */
  to126(k, p) {
    k.boite(0.8, 1.1, 0.3, 0x1d1e20, "corps", { roughness: 0.6 });
    k.boite(0.8, 1.1, 0.04, 0xbfc4c9, "dos", { metalness: 0.6, roughness: 0.3 }).position.z = -0.17;
    k.maille(k.versAvant(new THREE.CylinderGeometry(0.13, 0.13, 0.38, 24)), k.materiau(0x3a3f44), "dos").position.set(0, 0.3, -0.02);
    k.plaque(0.72, 0.26, k.textureTexte(p.texte, "#1d1e20", "#c2c6ca", 384, 130, p.texte[0].length > 6 ? 66 : 80), "corps").position.set(0, -0.18, 0.152);
    [["p1", -0.23], ["p2", 0], ["p3", 0.23]].forEach(([partie, x]) => k.patteP(x, -0.55, 1.5, partie, 0.07, 0.035));
    return { inclinaison: 0 };
  },

  /* ----- Circuit intégré DIP (6, 8, 14, 16 broches…) ----- */
  dip(k, p) {
    const n = p.broches, moitie = n / 2, pas = 0.3;
    const L = moitie * pas + 0.15, largeur = 0.76, H = 0.32;
    k.boite(L, H, largeur, 0x1e1f21, "corps", { roughness: 0.55 });
    const dessus = k.plaque(L * 0.86, largeur * 0.62, k.textureTexte([p.texte], "#1e1f21", "#c8ccd0", 640, 220, p.texte.length > 7 ? 92 : 108), "corps");
    dessus.position.set(0.06, H / 2 + 0.002, 0);
    dessus.rotation.x = -Math.PI / 2;
    // Encoche (demi-cercle) à gauche et point de la broche 1
    const encoche = k.maille(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 24, 1, false, 0, Math.PI), k.materiau(0x0b0b0c), "encoche");
    encoche.position.set(-L / 2, H / 2 + 0.003, 0);
    const point = k.maille(new THREE.CircleGeometry(0.05, 20), k.materiau(0x0b0b0c), "encoche");
    point.rotation.x = -Math.PI / 2;
    point.position.set(-L / 2 + 0.2, H / 2 + 0.004, 0.22);
    // Broches : 1 à n/2 à l'avant (gauche → droite), puis n/2+1 à n à l'arrière (droite → gauche)
    for (let i = 0; i < moitie; i++) {
      const x = -L / 2 + 0.075 + pas / 2 + i * pas;
      const broche = (numero, cote) => {
        const partie = "p" + numero;
        const epaule = k.boite(0.11, 0.05, 0.13, 0xdfe3e6, partie, { metalness: 0.55 });
        epaule.position.set(x, -0.02, cote * (largeur / 2 + 0.05));
        const jambe = k.boite(0.06, 0.5, 0.03, 0xdfe3e6, partie, { metalness: 0.55 });
        jambe.position.set(x, -0.29, cote * (largeur / 2 + 0.1));
      };
      broche(i + 1, 1);
      broche(n - i, -1);
    }
    return { inclinaison: 0.6 };
  },

  /* ----- Relais 12 V ----- */
  relais(k) {
    k.boite(1.7, 1.35, 1.3, 0x2f6fb8, "boitier", { roughness: 0.45 });
    const etiquette = k.texture((g, L, H) => {
      g.fillStyle = "#2f6fb8"; g.fillRect(0, 0, L, H);
      g.fillStyle = "#ffffff"; g.textAlign = "center";
      g.font = "bold 58px Arial"; g.fillText("RELAIS", L / 2, 80);
      g.font = "bold 44px Arial"; g.fillText("12 V c.c.", L / 2, 150);
      g.font = "36px Arial"; g.fillText("10 A 250 V c.a.", L / 2, 215); g.fillText("10 A 30 V c.c.", L / 2, 265);
      g.font = "bold 32px Arial"; g.fillText("COM · NO · NF", L / 2, 330);
    }, 512, 380);
    k.plaque(1.5, 1.1, etiquette, "boitier").position.z = 0.652;
    const broche = (x, z, partie) => k.patteP(x, -0.675, 0.45, partie, 0.13, 0.04, z);
    broche(-0.65, 0, "com");
    broche(-0.4, 0.42, "bobine"); broche(-0.4, -0.42, "bobine");
    broche(0.65, 0.42, "nf"); broche(0.65, -0.42, "no");
    return { inclinaison: 0.3 };
  },

  /* ----- Bouton-poussoir tactile ----- */
  bouton(k) {
    k.boite(1, 0.4, 1, 0x1e1f21, "corps", { roughness: 0.6 });
    k.boite(1.02, 0.04, 1.02, 0xcfd3d7, "corps", { metalness: 0.6, roughness: 0.3 }).position.y = 0.22;
    k.cylindre(0.28, 0.36, 0x2b2b2b, "poussoir", { roughness: 0.5 }).position.y = 0.42;
    // Chaque paire = les deux pattes face à face (gauche-droite) : reliées à l'intérieur
    [[0.34, "paireA"], [-0.34, "paireB"]].forEach(([z, partie]) => [-1, 1].forEach((cote) => {
      k.boite(0.18, 0.04, 0.12, 0xdfe3e6, partie, { metalness: 0.55 }).position.set(cote * 0.58, -0.16, z);
      k.boite(0.04, 0.6, 0.12, 0xdfe3e6, partie, { metalness: 0.55 }).position.set(cote * 0.66, -0.44, z);
    }));
    return { inclinaison: 0.55 };
  },

  /* ----- Transformateur à prise médiane ----- */
  transfo(k) {
    const toles = k.texture((g, L, H) => {
      g.fillStyle = "#6d737a"; g.fillRect(0, 0, L, H);
      g.fillStyle = "#585e64";
      for (let x = 0; x < L; x += 10) g.fillRect(x, 0, 4, H);
    }, 256, 256);
    const noyau = k.materiau(0xffffff, { map: toles, metalness: 0.4, roughness: 0.5 });
    // Cadre du noyau (E + I) vu de face
    [[0, 0.6, 2.0, 0.36], [0, -0.6, 2.0, 0.36], [-0.83, 0, 0.34, 0.84], [0.83, 0, 0.34, 0.84]].forEach(([x, y, l, h]) => {
      k.maille(new THREE.BoxGeometry(l, h, 0.9), noyau, "noyau").position.set(x, y, 0);
    });
    // Bobinages dans les fenêtres
    const ruban = k.materiau(0xe8c14e, { roughness: 0.7 });
    k.maille(new THREE.BoxGeometry(1.2, 0.84, 1.35), ruban, "bobinage");
    // Équerres de fixation
    const acier = k.materiau(0xb8bdc2, { metalness: 0.5, roughness: 0.35 });
    [-1, 1].forEach((cote) => k.maille(new THREE.BoxGeometry(0.5, 0.06, 1.1), acier, "noyau").position.set(cote * 1.25, -0.75, 0));
    // Fils : primaire à gauche, secondaire à droite
    k.fil([[-0.4, 0.2, 0.68], [-0.8, 0.35, 1.1], [-1.5, 0.4, 1.4]], 0.04, 0x161616, "primaire");
    k.fil([[-0.4, -0.05, 0.68], [-0.85, 0.05, 1.15], [-1.55, 0.05, 1.45]], 0.04, 0x161616, "primaire");
    k.fil([[0.35, 0.2, 0.68], [0.8, 0.35, 1.1], [1.5, 0.45, 1.4]], 0.04, 0xf0c800, "secondaire");
    k.fil([[0.35, 0.02, 0.68], [0.8, 0.08, 1.15], [1.55, 0.1, 1.45]], 0.04, 0x161616, "prise");
    k.fil([[0.35, -0.16, 0.68], [0.8, -0.2, 1.1], [1.5, -0.25, 1.4]], 0.04, 0xf0c800, "secondaire");
    return { inclinaison: 0.2 };
  },

  /* ----- Fusible de verre 5 × 20 ----- */
  fusible(k) {
    k.maille(k.horizontal(new THREE.CylinderGeometry(0.3, 0.3, 1.5, 40, 1, true)),
      k.materiau(0xe2f0f6, { transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false, side: THREE.DoubleSide }), "tube", true);
    [-0.9, 0.9].forEach((x) => {
      k.maille(k.horizontal(new THREE.CylinderGeometry(0.33, 0.33, 0.38, 40)), k.metal(), "embouts").position.x = x;
    });
    k.maille(k.horizontal(new THREE.CylinderGeometry(0.025, 0.025, 1.45, 8)), k.materiau(0xc0803a, { metalness: 0.5, roughness: 0.3 }), "element");
    return { inclinaison: 0.3 };
  },

  /* ----- Moteur c.c. ----- */
  moteur(k) {
    k.maille(k.horizontal(new THREE.CylinderGeometry(0.65, 0.65, 1.6, 48)), k.materiau(0xc5cacf, { metalness: 0.6, roughness: 0.3 }), "carcasse");
    k.maille(k.horizontal(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 32)), k.materiau(0xc5cacf, { metalness: 0.6, roughness: 0.3 }), "carcasse").position.x = 0.87;
    k.maille(k.horizontal(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 16)), k.materiau(0xe6e9ec, { metalness: 0.7, roughness: 0.2 }), "arbre").position.x = 1.35;
    k.maille(k.horizontal(new THREE.CylinderGeometry(0.62, 0.62, 0.14, 48)), k.materiau(0xf1ede2, { roughness: 0.6 }), "flasque").position.x = -0.87;
    [0.3, -0.3].forEach((y) => k.boite(0.32, 0.13, 0.03, 0xd9b65c, "bornes", { metalness: 0.6 }).position.set(-1.08, y, 0));
    const point = k.maille(new THREE.CircleGeometry(0.06, 20), k.materiau(0xd2231b), "bornes");
    point.position.set(-0.945, 0.46, 0);
    point.rotation.y = -Math.PI / 2;
    return { inclinaison: 0.3 };
  },

  /* ----- Avertisseur piézo ----- */
  piezo(k) {
    k.cylindre(0.6, 0.5, 0x1c1c1e, "boitier", { roughness: 0.6 }).position.y = 0.25;
    k.cylindre(0.1, 0.02, 0x000000, "boitier").position.y = 0.505;
    const plus = k.plaque(0.24, 0.24, k.textureTexte(["+"], "#1c1c1e", "#dadde0", 128, 128, 110), "plus");
    plus.rotation.x = -Math.PI / 2;
    plus.position.set(-0.34, 0.502, 0);
    k.patteV(-0.25, 0, 1.6, "plus", 0.035);
    k.patteV(0.25, 0, 1.25, "moins", 0.035);
    return { inclinaison: 0.35 };
  },

  /* ----- Interrupteur optique à fente (fourche) ----- */
  fourche(k) {
    const noir = 0x1b1c1e;
    k.boite(2.0, 0.4, 0.6, noir, "corps", { roughness: 0.7 }).position.y = -0.2;
    k.boite(0.6, 1.1, 0.6, noir, "emetteur", { roughness: 0.7 }).position.set(-0.7, 0.55, 0);
    k.boite(0.6, 1.1, 0.6, noir, "recepteur", { roughness: 0.7 }).position.set(0.7, 0.55, 0);
    k.maille(new THREE.BoxGeometry(0.78, 1.0, 0.56), k.materiau(0xffa040, { transparent: true, opacity: 0.15, depthWrite: false }), "fente").position.set(0, 0.55, 0);
    // Petites fenêtres face à face
    [[-0.399, "emetteur"], [0.399, "recepteur"]].forEach(([x, partie]) => {
      const f = k.maille(new THREE.PlaneGeometry(0.16, 0.16), k.materiau(0x3b2a5a, { side: THREE.DoubleSide }), partie);
      f.position.set(x, 0.75, 0);
      f.rotation.y = Math.PI / 2;
    });
    const repere = (x, lettre, partie) => {
      const t = k.plaque(0.3, 0.3, k.textureTexte([lettre], "#1b1c1e", "#d0d4d8", 128, 128, 100), partie);
      t.position.set(x, 0.85, 0.301);
    };
    repere(-0.7, "E", "emetteur");
    repere(0.7, "D", "recepteur");
    [[-0.85, "pattesDel"], [-0.55, "pattesDel"], [0.55, "pattesPhoto"], [0.85, "pattesPhoto"]].forEach(([x, partie]) => k.patteP(x, -0.4, 1.3, partie, 0.07, 0.04));
    return { inclinaison: 0.15 };
  },

  /* ----- Capteur réfléchissant TCRT5000 ----- */
  tcrt5000(k) {
    k.boite(1.0, 0.55, 0.5, 0x1b1c1e, "corps", { roughness: 0.7 });
    k.boite(0.06, 0.2, 0.5, 0x111111, "corps").position.y = 0.36;
    k.cylindre(0.2, 0.3, 0x3a7bd5, "del", { transparent: true, opacity: 0.85, roughness: 0.15 }).position.set(-0.25, 0.4, 0);
    k.cylindre(0.2, 0.3, 0x0d0d0f, "photo", { roughness: 0.15 }).position.set(0.25, 0.4, 0);
    [[-0.38, "pattesDel"], [-0.13, "pattesDel"], [0.13, "pattesPhoto"], [0.38, "pattesPhoto"]].forEach(([x, partie]) => k.patteP(x, -0.27, 1.4, partie, 0.06, 0.04));
    return { inclinaison: -0.25 };
  },

  /* ----- Carte Arduino Uno (vue de dessus) ----- */
  arduino(k) {
    const sarcelle = 0x0e8790;
    k.boite(2.76, 0.06, 2.12, sarcelle, "carte", { roughness: 0.55 });
    const logo = k.plaque(0.9, 0.36, k.textureTexte(["UNO"], "#0e8790", "#ffffff", 256, 100, 80), "carte");
    logo.rotation.x = -Math.PI / 2;
    logo.position.set(-0.15, 0.032, 0.1);
    // Prise USB-B et prise d'alimentation, côté gauche
    k.boite(0.64, 0.44, 0.48, 0xc6cbd0, "usb", { metalness: 0.6, roughness: 0.3 }).position.set(-1.25, 0.25, -0.45);
    k.boite(0.56, 0.44, 0.36, 0x151515, "jack", { roughness: 0.6 }).position.set(-1.2, 0.25, 0.68);
    // Connecteurs femelles (noirs) : numériques en haut, alimentation et analogiques en bas
    const connecteur = (x0, nb, z, partie) => {
      const c = k.boite(nb * 0.1, 0.34, 0.1, 0x161616, partie, { roughness: 0.6 });
      c.position.set(x0 + nb * 0.05, 0.2, z);
      for (let i = 0; i < nb; i++) k.boite(0.04, 0.01, 0.04, 0x000000, partie).position.set(x0 + 0.05 + i * 0.1, 0.375, z);
    };
    connecteur(-0.35, 10, -0.98, "numeriques");
    connecteur(0.7, 8, -0.98, "numeriques");
    connecteur(-0.25, 8, 0.98, "alim");
    connecteur(0.65, 6, 0.98, "analogiques");
    // Microcontrôleur DIP-28 sur support
    k.boite(1.45, 0.06, 0.36, 0x2a2a2a, "micro").position.set(0.55, 0.06, 0.52);
    k.boite(1.4, 0.14, 0.3, 0x1e1f21, "micro", { roughness: 0.55 }).position.set(0.55, 0.16, 0.52);
    // Bouton RESET et DEL « L »
    k.boite(0.24, 0.1, 0.24, 0xc6cbd0, "reset", { metalness: 0.5 }).position.set(-0.75, 0.08, -0.82);
    k.cylindre(0.07, 0.08, 0xc0392b, "reset").position.set(-0.75, 0.17, -0.82);
    k.boite(0.1, 0.05, 0.06, 0xffc000, "del13", { emissive: 0xffa000, emissiveIntensity: 0.7 }).position.set(-0.05, 0.055, -0.62);
    return { inclinaison: 0.75 };
  }
};
