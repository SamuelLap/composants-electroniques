/* ==========================================================================
   fiches.js — FICHES TECHNIQUES DU COURS
   Généré à partir du document Word avec outils/convertir_fiches.py.
   On peut corriger un texte directement ici (c'est du HTML), mais la façon
   la plus simple est de mettre à jour le Word, puis de relancer le script.
   Chaque fiche : id (utilisé dans le champ « fiche » de js/composantes.js),
   titre et contenu (HTML).
   ========================================================================== */

const FICHES_TECHNIQUES = {
  miseAJour: "avril 2026",
  fiches: [
    {
      id: "diodes-de-redressement",
      titre: `1. Diodes de redressement`,
      contenu: `
<h2>Description</h2>
<p>Une
diode de redressement est un composant semi-conducteur à jonction PN qui
laisse passer le courant dans un seul sens (de l'anode vers la cathode).
Elle est utilisée pour convertir le courant alternatif en courant
continu, pour protéger les circuits contre les inversions de polarité et
pour le redressement dans les alimentations.</p>
<h2>Symbole et brochage</h2>
<div class="encadre"><p><strong>Anode (A)</strong> 
<strong>Cathode (K)</strong></p>
<p><em>La cathode est identifiée par la bande argentée/blanche sur le
boîtier.</em></p></div>
<h2>Paramètres principaux</h2>
<p><strong>VRRM (TIC) :</strong> Tension inverse de crête répétitive
maximale.</p>
<p><strong>IO (IMAX) :</strong> Courant direct moyen maximum.</p>
<p><strong>IFSM :</strong> Courant de pointe non-répétitif.</p>
<p><strong>VF :</strong> Tension directe (typiquement 0,7 à 1,1 V au
courant nominal).</p>
<h2>Famille 1N400x — 1,0 A (boîtier DO-41)</h2>
<p>Série de diodes de redressement à usage général, très répandues en
pédagogie et dans les alimentations basse puissance.</p>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>VRRM</strong></th>
<th><strong>IO</strong></th>
<th><strong>IFSM</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>1N4001</td>
<td>50 V</td>
<td>1,0 A</td>
<td>30 A</td>
</tr>
<tr>
<td>1N4002</td>
<td>100 V</td>
<td>1,0 A</td>
<td>30 A</td>
</tr>
<tr>
<td>1N4003</td>
<td>200 V</td>
<td>1,0 A</td>
<td>30 A</td>
</tr>
<tr>
<td>1N4004</td>
<td>400 V</td>
<td>1,0 A</td>
<td>30 A</td>
</tr>
<tr>
<td>1N4005</td>
<td>600 V</td>
<td>1,0 A</td>
<td>30 A</td>
</tr>
<tr>
<td>1N4006</td>
<td>800 V</td>
<td>1,0 A</td>
<td>30 A</td>
</tr>
<tr>
<td>1N4007</td>
<td>1000 V</td>
<td>1,0 A</td>
<td>30 A</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet officielle onsemi (1N4001-1N4007) :</strong> <a href="https://www.onsemi.com/download/data-sheet/pdf/1n4001-d.pdf" rel="noopener" target="_blank">1N4001-D.PDF
(onsemi, rév. 17, 2021)</a></p>
<p><strong>Source fabricant :</strong> <a href="https://www.onsemi.com/products/discrete-power-modules/rectifiers/1n4001" rel="noopener" target="_blank">onsemi.com
— page produit 1N4001</a></p>
<h2>Famille 1N540x — 3,0 A (boîtier DO-201AD)</h2>
<p>Série de diodes de redressement pour courants plus élevés, utilisées
dans les alimentations de puissance moyenne.</p>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>VRRM</strong></th>
<th><strong>IO</strong></th>
<th><strong>IFSM</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>1N5400</td>
<td>50 V</td>
<td>3,0 A</td>
<td>200 A</td>
</tr>
<tr>
<td>1N5401</td>
<td>100 V</td>
<td>3,0 A</td>
<td>200 A</td>
</tr>
<tr>
<td>1N5402</td>
<td>200 V</td>
<td>3,0 A</td>
<td>200 A</td>
</tr>
<tr>
<td>1N5404</td>
<td>400 V</td>
<td>3,0 A</td>
<td>200 A</td>
</tr>
<tr>
<td>1N5406</td>
<td>600 V</td>
<td>3,0 A</td>
<td>200 A</td>
</tr>
<tr>
<td>1N5407</td>
<td>800 V</td>
<td>3,0 A</td>
<td>200 A</td>
</tr>
<tr>
<td>1N5408</td>
<td>1000 V</td>
<td>3,0 A</td>
<td>200 A</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet officielle onsemi (1N5400-1N5408) :</strong> <a href="https://www.onsemi.com/pdf/datasheet/1n5400-d.pdf" rel="noopener" target="_blank">1N5400-D.PDF
(onsemi)</a></p>
<p><strong>Source fabricant :</strong> <a href="https://www.onsemi.com/products/discrete-power-modules/rectifiers/1n5408" rel="noopener" target="_blank">onsemi.com
— page produit 1N5408</a></p>
`
    },
    {
      id: "diodes-zener",
      titre: `2. Diodes Zener`,
      contenu: `
<h2>Description</h2>
<p>La diode Zener est conçue pour fonctionner en polarisation inverse
dans sa zone de claquage contrôlé. Elle maintient une tension
pratiquement constante (VZ) à ses bornes, ce qui en fait un excellent
composant de référence de tension et de régulation pour des faibles
courants.</p>
<p>Applications
typiques : référence de tension, protection contre les surtensions,
régulation simple, écrêtage, limiteur de tension.</p>
<h2>Symbole et brochage</h2>
<div class="encadre"><p><strong>Anode (A)</strong> 
<strong>Cathode (K)</strong></p>
<p><em>(la cathode porte la bande repère)</em></p>
<p><strong>En utilisation Zener : polarisation INVERSE (courant de K
vers A)</strong></p></div>
<h2>Famille 1N4728A – 1N4764A (PZ = 1 W, boîtier DO-41)</h2>
<p>Série standard de diodes Zener 1 W couvrant des tensions de 3,3 V à
100 V. Les références ci-dessous sont les plus couramment utilisées en
enseignement.</p>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>VZ nominal</strong></th>
<th><strong>IZT (test)</strong></th>
<th><strong>ZZT max</strong></th>
<th><strong>IR max</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>1N4728A</td>
<td>3,3 V</td>
<td>76 mA</td>
<td>10 Ω</td>
<td>100 µA</td>
</tr>
<tr>
<td>1N4729A</td>
<td>3,6 V</td>
<td>69 mA</td>
<td>10 Ω</td>
<td>100 µA</td>
</tr>
<tr>
<td>1N4730A</td>
<td>3,9 V</td>
<td>64 mA</td>
<td>9 Ω</td>
<td>50 µA</td>
</tr>
<tr>
<td>1N4731A</td>
<td>4,3 V</td>
<td>58 mA</td>
<td>9 Ω</td>
<td>10 µA</td>
</tr>
<tr>
<td>1N4736A</td>
<td>6,8 V</td>
<td>37 mA</td>
<td>3,5 Ω</td>
<td>10 µA</td>
</tr>
<tr>
<td>1N4737A</td>
<td>7,5 V</td>
<td>34 mA</td>
<td>4 Ω</td>
<td>10 µA</td>
</tr>
<tr>
<td>1N4738A</td>
<td>8,2 V</td>
<td>31 mA</td>
<td>4,5 Ω</td>
<td>10 µA</td>
</tr>
<tr>
<td>1N4739A</td>
<td>9,1 V</td>
<td>28 mA</td>
<td>5 Ω</td>
<td>10 µA</td>
</tr>
<tr>
<td>1N4740A</td>
<td>10 V</td>
<td>25 mA</td>
<td>7 Ω</td>
<td>10 µA</td>
</tr>
<tr>
<td>1N4741A</td>
<td>11 V</td>
<td>23 mA</td>
<td>8 Ω</td>
<td>5 µA</td>
</tr>
<tr>
<td>1N4742A</td>
<td>12 V</td>
<td>21 mA</td>
<td>9 Ω</td>
<td>5 µA</td>
</tr>
<tr>
<td>1N4744A</td>
<td>15 V</td>
<td>17 mA</td>
<td>14 Ω</td>
<td>5 µA</td>
</tr>
<tr>
<td>1N4749A</td>
<td>24 V</td>
<td>10,5 mA</td>
<td>25 Ω</td>
<td>5 µA</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet officielle onsemi :</strong> <a href="https://www.onsemi.com/download/data-sheet/pdf/1n4736at-d.pdf" rel="noopener" target="_blank">1N4736AT-D.PDF
(onsemi)</a></p>
<p><strong>Datasheet Microchip/Microsemi (qualité militaire) :</strong>
<a href="https://ww1.microchip.com/downloads/aemDocuments/documents/HRDS/ProductDocuments/DataSheets/1N4728AG_1N4764AG_e3.pdf" rel="noopener" target="_blank">1N4728AG_1N4764AG
(Microchip)</a></p>
<p><strong>Cours en français sur les Zener :</strong> <a href="https://www.positron-libre.com/electronique/composant/diode/diode-zener.php" rel="noopener" target="_blank">Positron-libre
– Diode Zener</a></p>
`
    },
    {
      id: "regulateurs-de-tension-positifs-fixes",
      titre: `3. Régulateurs de tension positifs fixes — série 78xx`,
      contenu: `
<h2>Description</h2>
<p>Les régulateurs linéaires de la série 78xx sont des circuits intégrés
à trois bornes fournissant une tension de sortie positive fixe et
régulée. Le « xx » indique la tension de sortie (ex. : 7805 = +5 V, 7812
= +12 V). Ils intègrent une limitation de courant, une protection
thermique et une protection de l'aire de sécurité de sortie (SOA).</p>
<p>Applications : alimentations de cartes électroniques, régulation
locale de tension, alimentation de microcontrôleurs et de circuits
logiques TTL/CMOS.</p>
<h2>Symbole et brochage (boîtier TO-220)</h2>
<div class="encadre"><p><em>Vue de face (métal au
dos)</em></p>
<p><strong>Broche 1 : ENTRÉE (VI)</strong></p>
<p><strong>Broche 2 : MASSE (GND)</strong></p>
<p><strong>Broche 3 : SORTIE (VO)</strong></p>
<p><em>La languette métallique est reliée à la MASSE (broche
2).</em></p></div>
<h2>Caractéristiques principales</h2>
<table>
<thead>
<tr>
<th><strong>Courant de sortie</strong></th>
<th>Jusqu'à 1,0 A (boîtier TO-220, avec dissipateur)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Chute de tension minimale (dropout)</strong></td>
<td>≈ 2 à 2,5 V (VI doit être &gt; VO + 2,5 V)</td>
</tr>
<tr>
<td><strong>Tension d'entrée max.</strong></td>
<td>35 V (7805 à 7818) ; 40 V (7824)</td>
</tr>
<tr>
<td><strong>Protection intégrée</strong></td>
<td>Court-circuit, surcharge thermique.</td>
</tr>
<tr>
<td><strong>Condensateurs typiques</strong></td>
<td>CI = 0,33 µF à l'entrée ; CO = 0,1 µF à la sortie</td>
</tr>
</tbody>
</table>
<h2>Variantes de la famille</h2>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>VO nominal</strong></th>
<th><strong>VI min recommandé</strong></th>
<th><strong>VI max</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>7805</td>
<td>+5 V</td>
<td>7,5 V</td>
<td>35 V</td>
</tr>
<tr>
<td>7806</td>
<td>+6 V</td>
<td>8,5 V</td>
<td>35 V</td>
</tr>
<tr>
<td>7809</td>
<td>+9 V</td>
<td>11,5 V</td>
<td>35 V</td>
</tr>
<tr>
<td>7810</td>
<td>+10 V</td>
<td>12,5 V</td>
<td>35 V</td>
</tr>
<tr>
<td>7812</td>
<td>+12 V</td>
<td>14,5 V</td>
<td>35 V</td>
</tr>
<tr>
<td>7815</td>
<td>+15 V</td>
<td>17,5 V</td>
<td>35 V</td>
</tr>
<tr>
<td>7818</td>
<td>+18 V</td>
<td>21 V</td>
<td>35 V</td>
</tr>
<tr>
<td>7824</td>
<td>+24 V</td>
<td>27 V</td>
<td>40 V</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet officielle Fairchild/onsemi (LM78xx) :</strong> <a href="https://www.mouser.com/datasheet/2/149/LM7812-461970.pdf" rel="noopener" target="_blank">LM7812
datasheet (Fairchild/onsemi, rev. 1.3.1)</a></p>
<p><strong>Cours en français sur le 7805 :</strong> <a href="https://www.sonelec-musique.com/electronique_theorie_alim_reg_lineaire_78xx.html" rel="noopener" target="_blank">Sonelec-Musique
– Régulateurs 78xx</a></p>
`
    },
    {
      id: "regulateurs-de-tension-negatifs-fixes",
      titre: `4. Régulateurs de tension négatifs fixes — série 79xx (MC7900)`,
      contenu: `
<h2>Description</h2>
<p>Les régulateurs linéaires de la série MC7900 (ou 79xx) sont les
compléments négatifs de la série 78xx. Ils fournissent une tension de
sortie négative fixe et régulée à partir d'une tension d'entrée négative
plus grande en valeur absolue. Utilisés en paire avec les 78xx, ils
permettent de réaliser des alimentations symétriques (±Vcc) pour les
amplificateurs opérationnels et circuits analogiques.</p>
<p>Applications : alimentation symétrique pour ampli-op, circuits audio,
équipements de mesure, systèmes analogiques nécessitant une référence
négative.</p>
<h2>Symbole et brochage (boîtier TO-220)</h2>
<div class="encadre"><p><strong>ATTENTION : le
brochage diffère du 78xx !</strong></p>
<p><strong>Broche 1 : MASSE (GND)</strong></p>
<p><strong>Broche 2 : ENTRÉE (VI, négative)</strong></p>
<p><strong>Broche 3 : SORTIE (VO, négative)</strong></p>
<p><em>La languette métallique est reliée à l'ENTRÉE (broche 2) — danger
si mise à la masse !</em></p></div>
<h2>Caractéristiques principales</h2>
<table>
<thead>
<tr>
<th><strong>Courant de sortie</strong></th>
<th>Jusqu'à 1,0 A (avec dissipateur adéquat)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Tensions disponibles</strong></td>
<td>−5 V, −6 V, −8 V, −9 V, −12 V, −15 V, −18 V, −24 V</td>
</tr>
<tr>
<td><strong>Tension d'entrée max.</strong></td>
<td>−35 V (MC7905 à MC7918) ; −40 V (MC7924)</td>
</tr>
<tr>
<td><strong>Chute de tension minimale</strong></td>
<td>≈ 2 V (|VI| doit être ≥ |VO| + 2 V)</td>
</tr>
<tr>
<td><strong>Protection intégrée</strong></td>
<td>Court-circuit, surcharge thermique, SOA</td>
</tr>
<tr>
<td><strong>Condensateurs typiques</strong></td>
<td>CI = 1 µF tantale ou 2,2 µF alu ; CO = 1 µF</td>
</tr>
</tbody>
</table>
<h2>Variantes courantes</h2>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>VO nominal</strong></th>
<th><strong>VI min recommandé</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>7905 / MC7905</td>
<td>−5 V</td>
<td>−7,5 V</td>
</tr>
<tr>
<td>7906 / MC7906</td>
<td>−6 V</td>
<td>−8,5 V</td>
</tr>
<tr>
<td>7909 / MC7909</td>
<td>−9 V</td>
<td>−11,5 V</td>
</tr>
<tr>
<td>7912 / MC7912</td>
<td>−12 V</td>
<td>−14,5 V</td>
</tr>
<tr>
<td>7915 / MC7915</td>
<td>−15 V</td>
<td>−17,5 V</td>
</tr>
<tr>
<td>7918 / MC7918</td>
<td>−18 V</td>
<td>−21 V</td>
</tr>
<tr>
<td>7924 / MC7924</td>
<td>−24 V</td>
<td>−27 V</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet officielle onsemi (MC7900) :</strong> <a href="https://www.onsemi.com/pdf/datasheet/mc7900-d.pdf" rel="noopener" target="_blank">MC7900-D.PDF
(onsemi, rév. 21, 2021)</a></p>
`
    },
    {
      id: "regulateur-de-tension-variable",
      titre: `5. Régulateur de tension variable — LM317`,
      contenu: `
<h2>Description</h2>
<p>Le LM317 est un régulateur linéaire ajustable à trois bornes, à
sortie positive, capable de fournir plus de 1,5 A sur une plage de
tension de 1,25 V à 37 V. Il maintient une tension de référence interne
de 1,25 V entre ses bornes OUT et ADJ. Deux résistances externes (R1 et
R2) suffisent à régler la tension de sortie.</p>
<p>Applications : alimentations ajustables de laboratoire, régulateurs
de courant, chargeurs de batterie, sources de tension programmables.</p>
<h2>Symbole et brochage (boîtier TO-220)</h2>
<div class="encadre"><p><strong>Broche 1 : ADJUST
(ajustement)</strong></p>
<p><strong>Broche 2 : OUTPUT (sortie VO)</strong></p>
<p><strong>Broche 3 : INPUT (entrée VI)</strong></p>
<p><em>La languette métallique est reliée à la SORTIE (broche
2).</em></p></div>
<h2>Formule de réglage</h2>
<div class="encadre"><p><strong>VO = 1,25 V × ( 1 + R2 / R1 ) + IADJ × R2</strong></p>
<p><em>Avec R1 typiquement 240 Ω (valeur recommandée par le
fabricant)</em></p>
<p><em>IADJ ≈ 50 à 100 µA (négligeable dans la plupart des
cas)</em></p></div>
<h2>Caractéristiques principales</h2>
<table>
<thead>
<tr>
<th><strong>Plage de tension de sortie</strong></th>
<th>1,25 V à 37 V (ajustable)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Courant de sortie max.</strong></td>
<td>1,5 A (avec dissipateur)</td>
</tr>
<tr>
<td><strong>Tension de référence (VREF)</strong></td>
<td>1,25 V typique (entre OUT et ADJ)</td>
</tr>
<tr>
<td><strong>Régulation de charge (typ.)</strong></td>
<td>0,1 %</td>
</tr>
<tr>
<td><strong>Courant ajustement IADJ</strong></td>
<td>50 µA typ. (100 µA max)</td>
</tr>
<tr>
<td><strong>Tension différentielle (VI−VO)</strong></td>
<td>3 V min. / 40 V max.</td>
</tr>
<tr>
<td><strong>Protection intégrée</strong></td>
<td>Court-circuit, surcharge thermique.</td>
</tr>
<tr>
<td><strong>Plage de température</strong></td>
<td>0 à +125 °C (LM317T), −40 à +125 °C (LM317BT)</td>
</tr>
</tbody>
</table>
<h2>Variantes</h2>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>Boîtier</strong></th>
<th><strong>Courant max.</strong></th>
<th><strong>Note</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>LM317T</td>
<td>TO-220</td>
<td>1,5 A</td>
<td>Version courante, commerciale (0 à 125 °C)</td>
</tr>
<tr>
<td>LM317BT</td>
<td>TO-220</td>
<td>1,5 A</td>
<td>Plage industrielle (−40 à 125 °C)</td>
</tr>
<tr>
<td>LM337</td>
<td>TO-220</td>
<td>1,5 A</td>
<td>Complément régulateur variable négatif)</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet officielle onsemi (LM317) :</strong> <a href="https://www.onsemi.com/download/data-sheet/pdf/lm317-d.pdf" rel="noopener" target="_blank">lm317-d.pdf
(onsemi)</a></p>
<p><strong>Cours en français :</strong> <a href="https://www.sonelec-musique.com/electronique_theorie_alim_reg_lm317.html" rel="noopener" target="_blank">Sonelec-Musique
– LM317</a></p>
`
    },
    {
      id: "transistors-bipolaires-bjt",
      titre: `6. Transistors bipolaires (BJT)`,
      contenu: `
<h2>Description</h2>
<p>Le transistor bipolaire à jonction (BJT, « Bipolar Junction
Transistor ») est un composant actif à trois bornes (base B, collecteur
C, émetteur E) utilisé comme amplificateur de signal ou comme
interrupteur commandé. Il existe en deux polarités : NPN et PNP. Le
courant collecteur IC est approximativement proportionnel au courant de
base IB, avec un gain hFE (ou β) typiquement entre 50 et 300.</p>
<p>Applications : amplification analogique,
commutation de charges, commande de relais et de moteurs, interfaçage
avec microcontrôleur, étages de sortie audio.</p>
<h2>Symboles et brochage</h2>
<div class="encadre"><p><strong>NPN : flèche de l'émetteur SORTANTE</strong></p>
<p><strong>PNP : flèche de l'émetteur ENTRANTE</strong></p>
<p>Brochage TO-92 (vue face plate) : 1-Émetteur / 2-Base /
3-Collecteur</p>
<p>Brochage TO-220 (vue face) : 1-Base / 2-Collecteur / 3-Émetteur</p>
<p><em>⚠️ Le brochage varie selon le boîtier ET le fabricant — toujours
vérifier dans la datasheet.</em></p></div>
<h2>2N3904
(NPN) / 2N3906 (PNP) — petit signal, TO-92</h2>
<p>Paire complémentaire de transistors petit signal à usage général.
Très utilisés en pédagogie, montages de commutation basse puissance et
étages d'amplification. Le 2N3904 a atteint la révision 3 de sa
datasheet onsemi en octobre 2024.</p>
<table>
<thead>
<tr>
<th><strong>Paramètre</strong></th>
<th><strong>2N3904 (NPN)</strong></th>
<th><strong>2N3906 (PNP)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>VCEO (max.)</td>
<td>40 V</td>
<td>−40 V</td>
</tr>
<tr>
<td>VCBO (max.)</td>
<td>60 V</td>
<td>−40 V</td>
</tr>
<tr>
<td>VEBO (max.)</td>
<td>6 V</td>
<td>−5 V</td>
</tr>
<tr>
<td>IC continu (max.)</td>
<td>200 mA</td>
<td>−200 mA</td>
</tr>
<tr>
<td>Puissance totale PD (TA=25 °C)</td>
<td>625 mW</td>
<td>625 mW</td>
</tr>
<tr>
<td>hFE (IC = 10 mA)</td>
<td>100 à 300</td>
<td>100 à 300</td>
</tr>
<tr>
<td>fT (fréquence de transition)</td>
<td>300 MHz</td>
<td>250 MHz</td>
</tr>
<tr>
<td>VCE(sat) (IC = 10 mA)</td>
<td>0,2 V max.</td>
<td>−0,25 V max.</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet 2N3904 (onsemi, rév. 3, oct. 2024) :</strong> <a href="https://www.onsemi.com/download/data-sheet/pdf/2n3904-d.pdf" rel="noopener" target="_blank">2n3904-d.pdf</a></p>
<p><strong>Datasheet 2N3906 (onsemi) :</strong> <a href="https://www.onsemi.com/pdf/datasheet/2n3906-d.pdf" rel="noopener" target="_blank">2n3906-d.pdf</a></p>
<h2>2N2222A /
PN2222A (NPN) — usage général, petite puissance</h2>
<p>Transistor NPN très classique, capable de supporter un courant plus
élevé que le 2N3904. Particulièrement utile pour les commutations de
relais et les étages de puissance intermédiaire. Complément PNP :
2N2907A.</p>
<table>
<thead>
<tr>
<th><strong>Type</strong></th>
<th>NPN petit signal</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>VCEO (max.)</strong></td>
<td>40 V (PN2222A) / 75 V (2N2222A)</td>
</tr>
<tr>
<td><strong>VCBO (max.)</strong></td>
<td>75 V</td>
</tr>
<tr>
<td><strong>IC continu (max.)</strong></td>
<td>800 mA (2N2222A) / 600 mA (PN2222A)</td>
</tr>
<tr>
<td><strong>Puissance (TA=25 °C)</strong></td>
<td>500 mW (boîtier TO-92) / 1,8 W (TO-18)</td>
</tr>
<tr>
<td><strong>hFE (IC = 150 mA)</strong></td>
<td>100 à 300</td>
</tr>
<tr>
<td><strong>fT</strong></td>
<td>250 à 300 MHz</td>
</tr>
<tr>
<td><strong>Applications typiques</strong></td>
<td>Commutation de relais, commande de LED, petits moteurs</td>
</tr>
</tbody>
</table>
<h2>TIP31/TIP32
et TIP41/TIP42 — transistors de puissance, TO-220</h2>
<p>Familles complémentaires de transistors de puissance en boîtier
TO-220. Conçus pour l'amplification de puissance et la commutation de
charges. Les TIP41/TIP42 supportent plus de courant que les
TIP31/TIP32.</p>
<p>NOTE IMPORTANTE : ces familles sont marquées « discontinued » par
onsemi (non recommandées pour nouvelle conception), mais elles restent
largement disponibles chez les distributeurs et très utilisées en
enseignement.</p>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>Type</strong></th>
<th><strong>VCEO max.</strong></th>
<th><strong>IC max.</strong></th>
<th><strong>PD (TC=25°C)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>TIP31 / TIP32</td>
<td>NPN / PNP</td>
<td>40 V</td>
<td>3 A</td>
<td>40 W</td>
</tr>
<tr>
<td>TIP31A / TIP32A</td>
<td>NPN / PNP</td>
<td>60 V</td>
<td>3 A</td>
<td>40 W</td>
</tr>
<tr>
<td>TIP31B / TIP32B</td>
<td>NPN / PNP</td>
<td>80 V</td>
<td>3 A</td>
<td>40 W</td>
</tr>
<tr>
<td>TIP31C / TIP32C</td>
<td>NPN / PNP</td>
<td>100 V</td>
<td>3 A</td>
<td>40 W</td>
</tr>
<tr>
<td>TIP41 / TIP42</td>
<td>NPN / PNP</td>
<td>40 V</td>
<td>6 A</td>
<td>65 W</td>
</tr>
<tr>
<td>TIP41A / TIP42A</td>
<td>NPN / PNP</td>
<td>60 V</td>
<td>6 A</td>
<td>65 W</td>
</tr>
<tr>
<td>TIP41B / TIP42B</td>
<td>NPN / PNP</td>
<td>80 V</td>
<td>6 A</td>
<td>65 W</td>
</tr>
<tr>
<td>TIP41C / TIP42C</td>
<td>NPN / PNP</td>
<td>100 V</td>
<td>6 A</td>
<td>65 W</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet TIP31A/31C-TIP32A/32B/32C (onsemi) :</strong> <a href="https://www.onsemi.com/download/data-sheet/pdf/tip31a-d.pdf" rel="noopener" target="_blank">tip31a-d.pdf</a></p>
<p><strong>Datasheet TIP31C (onsemi, rév. 2, nov. 2017) :</strong> <a href="https://www.onsemi.com/pdf/datasheet/tip31c-d.pdf" rel="noopener" target="_blank">tip31c-d.pdf</a></p>
<p><strong>Datasheet TIP41/TIP42 complet (onsemi) :</strong> <a href="https://www.onsemi.com/download/data-sheet/pdf/tip41a-d.pdf" rel="noopener" target="_blank">tip41a-d.pdf</a></p>
`
    },
    {
      id: "del",
      titre: `7. DEL — Diodes ÉlectroLuminescentes (LED)`,
      contenu: `
<h2>Description</h2>
<p>La DEL (Diode ÉlectroLuminescente, en anglais LED pour « Light
Emitting Diode ») est une diode à jonction PN qui émet de la lumière par
électroluminescence lorsqu'elle est polarisée en direct. La couleur
émise dépend du matériau semi-conducteur utilisé (AlGaAs, GaP, GaN,
InGaN, etc.).</p>
<p>Applications : voyants lumineux, éclairage, afficheurs,
rétroéclairage, signalisation, télécommandes (IR), communication
optique.</p>
<h2>Symbole et brochage</h2>
<div class="encadre"><p><strong>Anode
(+)</strong><strong>Cathode
(−)</strong></p>
<p><em>Deux flèches supplémentaires (sortantes) indiquent l'émission de
lumière.</em></p>
<p><strong>Identification des broches (DEL 3mm/5mm
standard)</strong></p>
<p>• Patte LONGUE = Anode (+)</p>
<p>• Patte COURTE = Cathode (−)</p>
<p>• Méplat sur le boîtier = côté Cathode</p></div>
<h2>Caractéristiques typiques par couleur (DEL 5mm standard, IF = 20
mA)</h2>
<table>
<thead>
<tr>
<th><strong>Couleur</strong></th>
<th><strong>Longueur d'onde</strong></th>
<th><strong>Tension directe VF (typ.)</strong></th>
<th><strong>Matériau</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>Infrarouge (IR)</td>
<td>850 – 950 nm</td>
<td>1,2 – 1,8 V</td>
<td>GaAs, AlGaAs</td>
</tr>
<tr>
<td>Rouge</td>
<td>620 – 700 nm</td>
<td>1,8 – 2,1 V</td>
<td>AlGaAs, GaAsP</td>
</tr>
<tr>
<td>Orange</td>
<td>590 – 620 nm</td>
<td>2,0 – 2,2 V</td>
<td>GaAsP</td>
</tr>
<tr>
<td>Jaune</td>
<td>570 – 590 nm</td>
<td>2,0 – 2,2 V</td>
<td>GaAsP, GaP</td>
</tr>
<tr>
<td>Vert standard</td>
<td>560 – 570 nm</td>
<td>2,0 – 2,2 V</td>
<td>GaP</td>
</tr>
<tr>
<td>Bleu</td>
<td>450 – 480 nm</td>
<td>2,8 – 3,5 V</td>
<td>InGaN, GaN</td>
</tr>
<tr>
<td>Blanc</td>
<td>spectre large</td>
<td>2,8 – 3,5 V</td>
<td>InGaN + phosphore</td>
</tr>
<tr>
<td>Ultraviolet (UV)</td>
<td>&lt; 400 nm</td>
<td>3,1 – 4,5 V</td>
<td>InGaN</td>
</tr>
</tbody>
</table>
<h2>Paramètres électriques</h2>
<table>
<thead>
<tr>
<th><strong>IF nominal</strong></th>
<th>10 à 20 mA (DEL standard) — souvent 20 mA</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>IF max (continu)</strong></td>
<td>25 à 30 mA (typ.)</td>
</tr>
<tr>
<td><strong>IF max (impulsionnel)</strong></td>
<td>100 mA typ. (rapport cyclique faible)</td>
</tr>
<tr>
<td><strong>VR max (tension inverse)</strong></td>
<td>5 V (très faible — à éviter)</td>
</tr>
<tr>
<td><strong>Angle de rayonnement</strong></td>
<td>15° à 120° selon le modèle</td>
</tr>
<tr>
<td><strong>Durée de vie typique</strong></td>
<td>50 000 à 100 000 heures</td>
</tr>
</tbody>
</table>
<h2>Calcul de la résistance de limitation (Résistance de sécurité)</h2>
<div class="encadre"><p><strong>R = ( VCC − VF ) / IF</strong></p>
<p><em>Exemple : VCC = 5 V, VF = 2,0 V (DEL rouge), IF = 20 mA</em></p>
<p><em>R = (5 − 2,0) / 0,020 = 150 Ω → valeur pratique : 150 ou 220
Ω</em></p>
<p><em>Puissance dissipée : P = R × IF² = 150 × 0,020² = 60 mW
(résistance 1/4 W suffit)</em></p></div>
<p><strong>Cours détaillé en français (Sonelec-Musique) :</strong> <a href="https://www.sonelec-musique.com/electronique_theorie_led.html" rel="noopener" target="_blank">Théorie
de la LED</a></p>
<p><strong>Calcul de la résistance série :</strong> <a href="https://www.positron-libre.com/cours/electronique/diode/led/alimentation-led.php" rel="noopener" target="_blank">Positron-libre
– Alimentation d'une LED</a></p>
`
    },
    {
      id: "afficheurs-7-segments-a-del",
      titre: `8. Afficheurs 7 segments à DEL`,
      contenu: `
<h2>Description</h2>
<p>Un afficheur 7 segments est un dispositif d'affichage composé de 7
DEL en forme de barres (segments étiquetés a, b, c, d, e, f, g) plus un
point décimal (DP). En allumant une combinaison spécifique de segments,
il est possible d'afficher les chiffres 0 à 9 et certaines lettres (A,
b, C, d, E, F, H, L, P, U...).</p>
<p>Applications : compteurs, chronomètres, thermomètres, afficheurs
numériques simples, horloges.</p>
<h2>Désignation des segments</h2>
<h2>Deux types d'afficheurs</h2>
<p><strong>Anode commune (AC) :</strong> toutes les anodes des 7 DEL
sont reliées ensemble à une broche commune (à brancher au +Vcc). Chaque
segment s'allume en appliquant un niveau BAS (0 V) sur sa cathode à
travers une résistance de limitation.</p>
<p><strong>Cathode commune (CC) :</strong> toutes les cathodes sont
reliées ensemble à une broche commune (à brancher à la masse). Chaque
segment s'allume en appliquant un niveau HAUT sur son anode à travers
une résistance de limitation.</p>
<p><strong>Repérage :</strong> la désignation xxxAx indique généralement
un afficheur à cathode commune, et xxxBx un afficheur à anode commune.
En cas de doute, tester avec un multimètre en mode diode.</p>
<h2>Table de codage (cathode commune, segments actifs HAUT)</h2>
<table>
<thead>
<tr>
<th><strong>Chiffre</strong></th>
<th><strong>a</strong></th>
<th><strong>b</strong></th>
<th><strong>c</strong></th>
<th><strong>d</strong></th>
<th><strong>e</strong></th>
<th><strong>f</strong></th>
<th><strong>g</strong></th>
<th><strong>Binaire (gfedcba)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0111111 (0x3F)</td>
</tr>
<tr>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0000110 (0x06)</td>
</tr>
<tr>
<td>2</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1011011 (0x5B)</td>
</tr>
<tr>
<td>3</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>1001111 (0x4F)</td>
</tr>
<tr>
<td>4</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>1100110 (0x66)</td>
</tr>
<tr>
<td>5</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>1101101 (0x6D)</td>
</tr>
<tr>
<td>6</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1111101 (0x7D)</td>
</tr>
<tr>
<td>7</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0000111 (0x07)</td>
</tr>
<tr>
<td>8</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1111111 (0x7F)</td>
</tr>
<tr>
<td>9</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>1101111 (0x6F)</td>
</tr>
</tbody>
</table>
<p>Pour un afficheur à anode commune, il faut INVERSER la logique : 1 →
0 et 0 → 1.</p>
<h2>Décodeurs BCD vers 7 segments</h2>
<p><strong>74LS47 :</strong> décodeur pour afficheurs à ANODE commune
(sorties actives BAS)</p>
<p><strong>74LS48 :</strong> décodeur pour afficheurs à CATHODE commune
(sorties actives HAUT)</p>
<p><strong>CD4511 :</strong> décodeur/pilote CMOS pour afficheurs à
CATHODE commune, avec mémoire (latch)</p>
<p><strong>CD4543 :</strong> décodeur universel, sélectionnable AC ou CC
par la broche Phase</p>
<h2>Exemple commercial : HDSP-B03/B04 (Broadcom/Avago)</h2>
<p>Afficheurs 4 digits 0,56 pouce, version cathode commune (HDSP-B03) ou
anode commune (HDSP-B04), rouge haute efficacité (HER).</p>
<table>
<thead>
<tr>
<th><strong>Taille du caractère</strong></th>
<th>0,56 pouce (14,2 mm)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Couleur</strong></td>
<td>Rouge HER (High Efficiency Red) ou autres</td>
</tr>
<tr>
<td><strong>Tension directe par segment</strong></td>
<td>≈ 2,0 V @ 20 mA</td>
</tr>
<tr>
<td><strong>Courant direct par segment</strong></td>
<td>20 mA typ. (30 mA max.)</td>
</tr>
<tr>
<td><strong>Boîtier</strong></td>
<td>DIP 12 broches</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet HDSP-B02E/B04E :</strong> <a href="https://www.farnell.com/datasheets/2095876.pdf" rel="noopener" target="_blank">HDSP-B0xE
datasheet (Farnell)</a></p>
<p><strong>Ressource pédagogique en français :</strong> <a href="https://sitelec.org/cours/abati/aff7seg.htm" rel="noopener" target="_blank">Sitelec.org –
Afficheur 7 segments</a></p>
<p><strong>Brochage afficheur LTS-543R (cathode commune) :</strong> <a href="https://www.zpag.net/Electroniques/Datasheet/7_seg_LTS543R_cathode_commun.pdf" rel="noopener" target="_blank">LTS543R
datasheet (Zpag.net)</a></p>
`
    },
    {
      id: "opto-coupleurs",
      titre: `9. Opto-coupleurs`,
      contenu: `
<h2>Description générale</h2>
<p>Un opto-coupleur (ou photocoupleur) est un composant assurant
l'isolation galvanique entre deux circuits. Il est constitué d'une DEL
infrarouge (émetteur) et d'un récepteur photosensible (phototransistor,
photo-darlington, photo-diac, photo-triac ou photo-SCR) placés face à
face dans un même boîtier opaque. L'information est transmise par un
rayonnement lumineux, ce qui élimine toute liaison électrique directe
entre l'entrée et la sortie.</p>
<p>Applications : isolation entre un circuit logique (microcontrôleur)
et un circuit de puissance (secteur 120/240 V), détection de présence
secteur, rétroaction isolée dans une alimentation à découpage,
transmission de signaux logiques entre masses différentes, pilotage de
triacs depuis un système basse tension.</p>
<h2>Classification des opto-coupleurs</h2>
<p>Selon le type de récepteur en sortie, on distingue plusieurs grandes
familles :</p>
<ul>
<li><p>Sortie phototransistor (4N25, 4N35) — la plus courante pour
transmettre des signaux logiques</p></li>
<li><p>Sortie photo-darlington (4N32) — meilleur gain mais plus
lent</p></li>
<li><p>Sortie photo-triac / driver de triac (MOC301x, MOC302x) — pour
piloter un triac de puissance</p></li>
<li><p>Sortie photo-SCR (MOC3043, H11C) — pour piloter un
thyristor</p></li>
<li><p>Sortie haute vitesse à porte logique (6N137, HCPL-2611) — pour la
transmission numérique rapide</p></li>
</ul>
<h2>9.1 — Famille 4N25 / 4N26 / 4N27 / 4N28 (sortie
phototransistor)</h2>
<p>Série industrielle standard d'opto-coupleurs à sortie phototransistor
avec base accessible. La datasheet Vishay a été mise à jour le 4 février
2026 (révision 1.3).</p>
<h3>Symbole et brochage (DIP-6)</h3>
<div class="encadre"><p>Broche 1 :
Anode (DEL IR +)</p>
<p>Broche 2 : Cathode (DEL IR −)</p>
<p>Broche 3 : NC (non connectée)</p>
<p>Broche 4 : Émetteur (phototransistor)</p>
<p>Broche 5 : Collecteur (phototransistor)</p>
<p>Broche 6 : Base (phototransistor) — souvent laissée en l'air</p></div>
<h3>Variantes</h3>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>Isolation (JEDEC)</strong></th>
<th><strong>CTR min.</strong></th>
<th><strong>VCEO max.</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>4N25</td>
<td>2 500 VRMS</td>
<td>20 %</td>
<td>30 V</td>
</tr>
<tr>
<td>4N26</td>
<td>1 500 VRMS</td>
<td>20 %</td>
<td>30 V</td>
</tr>
<tr>
<td>4N27</td>
<td>1 500 VRMS</td>
<td>10 %</td>
<td>30 V</td>
</tr>
<tr>
<td>4N28</td>
<td>500 VRMS</td>
<td>10 %</td>
<td>30 V</td>
</tr>
</tbody>
</table>
<table>
<thead>
<tr>
<th><strong>Tension d'isolation</strong></th>
<th>5 000 VRMS pendant 1 minute</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Capacitance de couplage E/S</strong></td>
<td>&lt; 0,5 pF</td>
</tr>
<tr>
<td><strong>IF nominal (DEL)</strong></td>
<td>10 mA (max. 60 mA continu)</td>
</tr>
<tr>
<td><strong>VF (DEL)</strong></td>
<td>1,15 V typ. (1,5 V max. à 60 mA)</td>
</tr>
<tr>
<td><strong>Temps de réponse (typ.)</strong></td>
<td>tON ≈ 2 µs, tOFF ≈ 2 µs</td>
</tr>
<tr>
<td><strong>Plage de température</strong></td>
<td>−55 à +100 °C</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet 4N25-4N28 (Vishay, rév. 1.3, février 2026)
:</strong> <a href="https://www.vishay.com/docs/81864/4n25x000.pdf" rel="noopener" target="_blank">4n25x000.pdf
(Vishay)</a></p>
<h2>9.2 — Famille 4N35 / 4N36 / 4N37 (sortie phototransistor, CTR ≥ 100
%)</h2>
<p>Série équivalente au 4N25 mais avec un CTR garanti à 100 % minimum
(plus sensible). Très utilisée pour l'isolation dans les alimentations à
découpage et le pilotage depuis des microcontrôleurs. Brochage DIP-6
identique au 4N25.</p>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>CTR min. (IF=10 mA)</strong></th>
<th><strong>VCEO max.</strong></th>
<th><strong>Isolation</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>4N35</td>
<td>100 %</td>
<td>30 V</td>
<td>5 000 VRMS</td>
</tr>
<tr>
<td>4N36</td>
<td>100 %</td>
<td>30 V</td>
<td>5 000 VRMS</td>
</tr>
<tr>
<td>4N37</td>
<td>100 %</td>
<td>30 V</td>
<td>5 000 VRMS</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet 4N35 (onsemi) :</strong> <a href="https://www.onsemi.com/download/data-sheet/pdf/4n35-d.pdf" rel="noopener" target="_blank">4n35-d.pdf
(onsemi)</a></p>
<p><strong>Datasheet 4N35/36/37 (Vishay) :</strong> <a href="https://www.vishay.com/docs/81181/4n35.pdf" rel="noopener" target="_blank">4n35.pdf
(Vishay)</a></p>
<h2>9.3 — Drivers de triac MOC301x / MOC302x (sortie photo-triac)</h2>
<p>Les séries MOC301xM et MOC302xM sont des opto-coupleurs spécialisés
pour le pilotage isolé de triacs de puissance. Contrairement aux
opto-coupleurs à sortie phototransistor (4N25, 4N35), ils contiennent en
sortie un « silicon bilateral switch » photo-activé — c'est-à-dire un
petit triac interne — capable de commuter directement une tension
secteur basse puissance.</p>
<p>Ils servent d'interface isolée entre un circuit logique basse tension
(microcontrôleur, PLC) et la gâchette d'un triac de puissance pilotant
une charge AC. Ils ne doivent PAS être utilisés pour alimenter
directement une charge : ce sont des dispositifs de déclenchement
uniquement.</p>
<h3>Deux familles, deux comportements</h3>
<p><strong>MOC301xM (MOC3010, MOC3011, MOC3012) :</strong> déclenchement
en phase aléatoire (random-phase) avec VDRM de 250 V. Adaptés au réseau
120 V AC.</p>
<p><strong>MOC302xM (MOC3020, MOC3021, MOC3022, MOC3023) :</strong>
aussi en phase aléatoire MAIS avec une VDRM de 400 V — adaptés aux
réseaux 240 V AC.</p>
<p><strong>Note :</strong> pour un pilotage en croisement de zéro («
zero-crossing »), il faut utiliser la série MOC304xM ou MOC306xM, qui
intègre un détecteur de passage par zéro pour réduire les EMI.</p>
<h3>Brochage (DIP-6)</h3>
<div class="encadre"><p>Broche 1 : Anode (DEL
IR +)</p>
<p>Broche 2 : Cathode (DEL IR −)</p>
<p>Broche 3 : NC (non connectée)</p>
<p>Broche 4 : Main Terminal (triac interne)</p>
<p>Broche 5 : Substrat (NC — ne pas connecter)</p>
<p>Broche 6 : Main Terminal (triac interne)</p>
<p><strong>⚠️ Déclencheurs seulement — ne PAS alimenter directement une
charge !</strong></p></div>
<h3>Paramètre clé : IFT (LED Trigger Current)</h3>
<p>L'IFT est le courant minimum à faire circuler dans la DEL d'entrée
pour déclencher à coup sûr le triac interne. Plus l'IFT est faible, plus
le composant est sensible :</p>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>IFT max. (déclenchement)</strong></th>
<th><strong>VDRM min.</strong></th>
<th><strong>Isolation (VISO)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>MOC3010M</td>
<td>15 mA</td>
<td>250 V</td>
<td>5 300 VRMS</td>
</tr>
<tr>
<td>MOC3011M</td>
<td>10 mA</td>
<td>250 V</td>
<td>5 300 VRMS</td>
</tr>
<tr>
<td>MOC3012M</td>
<td>5 mA</td>
<td>250 V</td>
<td>5 300 VRMS</td>
</tr>
<tr>
<td>MOC3020M</td>
<td>30 mA</td>
<td>400 V</td>
<td>5 300 VRMS</td>
</tr>
<tr>
<td>MOC3021M</td>
<td>15 mA</td>
<td>400 V</td>
<td>5 300 VRMS</td>
</tr>
<tr>
<td>MOC3022M</td>
<td>10 mA</td>
<td>400 V</td>
<td>5 300 VRMS</td>
</tr>
<tr>
<td>MOC3023M</td>
<td>5 mA</td>
<td>400 V</td>
<td>5 300 VRMS</td>
</tr>
</tbody>
</table>
<p><strong>Recommandation pratique :</strong> pour garantir un
déclenchement fiable, utiliser un IF supérieur d'au moins 50 % à l'IFT
max. Pour un MOC3021M (IFT max = 15 mA), prévoir un IF entre 20 et 30
mA.</p>
<h3>Caractéristiques générales communes</h3>
<table>
<thead>
<tr>
<th><strong>Courant IF max. absolu (DEL)</strong></th>
<th>60 mA continu</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>VF (DEL, @ IF = 10 mA)</strong></td>
<td>1,15 V typ. (1,5 V max.)</td>
</tr>
<tr>
<td><strong>VDRM (MOC301x / MOC302x)</strong></td>
<td>250 V / 400 V min.</td>
</tr>
<tr>
<td><strong>ITSM (courant crête non-répétitif)</strong></td>
<td>1 A (pulse 10 µs)</td>
</tr>
<tr>
<td><strong>IH (courant de maintien)</strong></td>
<td>100 µA typ.</td>
</tr>
<tr>
<td><strong>dv/dt (statique, immunité)</strong></td>
<td>10 V/µs min. (typ. 600 V/µs)</td>
</tr>
<tr>
<td><strong>Tension d'isolation (VISO, 1 min)</strong></td>
<td>5 300 VRMS</td>
</tr>
<tr>
<td><strong>Plage de température (fonctionnement)</strong></td>
<td>−40 à +85 °C</td>
</tr>
<tr>
<td><strong>Boîtier</strong></td>
<td>DIP-6 plastique</td>
</tr>
</tbody>
</table>
<h3>Circuit typique d'application</h3>
<div class="encadre"><p><em>Circuit driver de triac avec charge résistive :</em></p>
<p>• DEL IR (br. 1-2) : pilotée par MCU via résistance série (≈ 180 Ω
pour 5 V → 20 mA)</p>
<p>• Broche 6 du MOC → résistance 360 Ω → gâchette du triac de
puissance</p>
<p>• Broche 4 du MOC → MT1 du triac (côté phase ou neutre)</p>
<p>• Snubber RC (39 Ω + 10 nF) recommandé pour charges
inductives</p></div>
<p><strong>Datasheet officielle MOC301xM / MOC302xM (onsemi) :</strong>
<a href="https://www.onsemi.com/pdf/datasheet/moc3023m-d.pdf" rel="noopener" target="_blank">moc3023m-d.pdf
(onsemi)</a></p>
<p><strong>Datasheet famille complète (Fairchild/onsemi, Rev. 1.5)
:</strong> <a href="https://www.mouser.com/datasheet/2/149/MOC3011M-196293.pdf" rel="noopener" target="_blank">MOC3011M-196293.pdf
(Mouser)</a></p>
<p><strong>Page produit MOC3010M :</strong> <a href="https://www.onsemi.com/products/interfaces/triac-driver-optocouplers/moc3010m" rel="noopener" target="_blank">onsemi.com
— MOC3010M</a></p>
<h2>9.4 — Photo-interrupteurs à fente H21A1 / H21A2 / H21A3</h2>
<p>Les H21A1, H21A2 et H21A3 sont des photo-interrupteurs à fente («
slotted optical switches »). Ils combinent dans un même boîtier
plastique en U une DEL infrarouge en GaAs émettant un faisceau et un
phototransistor NPN au silicium en vis-à-vis, séparés par une fente de 3
mm.</p>
<p>Lorsqu'un objet opaque passe dans la fente, il interrompt le faisceau
— le phototransistor cesse alors de conduire et la sortie bascule. Bien
que ce ne soit pas un opto-coupleur traditionnel (il n'y a pas
d'isolation galvanique entre les deux circuits dans le boîtier ouvert),
le principe optique et l'usage sont similaires.</p>
<h3>Applications</h3>
<ul>
<li><p>Détection de position de fin de course</p></li>
<li><p>Codeur optique incrémental (avec disque fendu ou
perforé)</p></li>
<li><p>Comptage d'objets sur convoyeur</p></li>
<li><p>Capteur de vitesse de rotation (tachymètre optique)</p></li>
<li><p>Détection d'ouverture/fermeture de portes ou tiroirs</p></li>
</ul>
<h3>Brochage (boîtier U, 4 broches PC)</h3>
<div class="encadre"><p><strong>Côté
ÉMETTEUR (DEL IR)</strong></p>
<p>• Broche 1 : Anode (+)</p>
<p>• Broche 2 : Cathode (−)</p>
<p><strong>Côté DÉTECTEUR (Phototransistor)</strong></p>
<p>• Broche 3 : Collecteur</p>
<p>• Broche 4 : Émetteur</p>
<p><em>Dimensions : L ≈ 25 mm, fente 3 mm, distance émetteur-détecteur 3
mm.</em></p></div>
<h3>Différences entre les trois versions</h3>
<p>Les trois versions sont mécaniquement identiques. Elles diffèrent
uniquement par leur COURANT DE SORTIE couplé (IC(on)), c'est-à-dire la
sensibilité globale du dispositif :</p>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>IC(on) min. (couplé)</strong></th>
<th><strong>Conditions de test</strong></th>
<th><strong>Usage</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>H21A1</td>
<td>0,2 mA</td>
<td>IF = 20 mA, VCE = 5 V</td>
<td>Sensibilité standard</td>
</tr>
<tr>
<td>H21A2</td>
<td>0,5 mA</td>
<td>IF = 20 mA, VCE = 5 V</td>
<td>Sensibilité améliorée</td>
</tr>
<tr>
<td>H21A3</td>
<td>1,0 mA</td>
<td>IF = 20 mA, VCE = 5 V</td>
<td>Haute sensibilité (recommandée pour MCU)</td>
</tr>
</tbody>
</table>
<p><strong>Conseil de choix :</strong> pour un branchement direct sur
microcontrôleur, privilégier le H21A3 (meilleure marge de niveau
logique). Les versions H21A1/A2 conviennent avec un transistor ou
comparateur (LM358, LM393) en aval.</p>
<h3>Caractéristiques électriques principales</h3>
<table>
<thead>
<tr>
<th><strong>Technologie émetteur</strong></th>
<th>DEL infrarouge GaAs, λ ≈ 935 nm</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>IF max. (DEL, continu)</strong></td>
<td>50 mA</td>
</tr>
<tr>
<td><strong>VF (DEL, @ IF = 20 mA)</strong></td>
<td>1,2 V typ. (1,7 V max.)</td>
</tr>
<tr>
<td><strong>VR max. (DEL)</strong></td>
<td>6 V</td>
</tr>
<tr>
<td><strong>VCEO max. (phototransistor)</strong></td>
<td>30 V</td>
</tr>
<tr>
<td><strong>VCBO max. (phototransistor)</strong></td>
<td>30 V</td>
</tr>
<tr>
<td><strong>IC max. (continu)</strong></td>
<td>20 mA</td>
</tr>
<tr>
<td><strong>VCE(sat)</strong></td>
<td>0,4 V max. (IF = 20 mA, IC = 1,6 mA)</td>
</tr>
<tr>
<td><strong>Courant d'obscurité ICEO</strong></td>
<td>100 nA typ. (VCE = 10 V)</td>
</tr>
<tr>
<td><strong>Temps de montée / descente</strong></td>
<td>≈ 8 µs (typ., RL = 2,5 kΩ)</td>
</tr>
<tr>
<td><strong>Plage de température</strong></td>
<td>−40 à +85 °C</td>
</tr>
<tr>
<td><strong>Boîtier</strong></td>
<td>Plastique polycarbonate opaque, 4 broches PC</td>
</tr>
</tbody>
</table>
<h3>Montage typique</h3>
<div class="encadre"><p><em>Configuration en émetteur commun avec résistance de pull-up
:</em></p>
<p>• Broche 1 (Anode DEL) ── R1 ──── +5 V (R1 = 150 à 220 Ω pour IF ≈ 20
mA)</p>
<p>• Broche 2 (Cathode DEL) ──── GND</p>
<p>• Broche 3 (Collecteur) ── RL ──── +5 V (RL = 4,7 kΩ à 10 kΩ)</p>
<p>• Broche 4 (Émetteur) ──── GND</p>
<p>• Sortie prise sur le Collecteur (broche 3)</p>
<p>Fente libre → Collecteur à niveau BAS (≈ 0,4 V)</p>
<p>Fente obstruée → Collecteur à niveau HAUT (≈ 5 V)</p></div>
<p><strong>Datasheet officielle H21A1/A2/A3 (Fairchild/onsemi)
:</strong> <a href="https://www.farnell.com/datasheets/13244.pdf" rel="noopener" target="_blank">13244.pdf (Farnell
mirror)</a></p>
<p><strong>Datasheet H21A1 (mirror Robotstore) :</strong> <a href="http://www.robotstorehk.com/h21a1.pdf" rel="noopener" target="_blank">h21a1.pdf</a></p>
<p><strong>Symbole, empreinte et modèle CAO :</strong> <a href="https://www.snapeda.com/parts/H21A1/Onsemi/view-part/" rel="noopener" target="_blank">SnapMagic
Search — H21A1</a></p>
`
    },
    {
      id: "timer-555-ne555-lm555",
      titre: `10. Timer 555 (NE555 / LM555)`,
      contenu: `
<h2>Description</h2>
<p>Le NE555 (aussi désigné LM555, SE555) est un circuit intégré de
minuterie et d'oscillation introduit par Signetics en 1972, toujours
extrêmement populaire aujourd'hui. Sa datasheet Texas Instruments a été
mise à jour en mars 2026 (révision K). Il peut fonctionner en trois
modes principaux :</p>
<ul>
<li><p>Monostable (one-shot) : génère une impulsion de durée déterminée
à partir d'un signal de déclenchement</p></li>
<li><p>Astable (oscillateur) : génère un signal carré continu avec
fréquence et rapport cyclique ajustables</p></li>
<li><p>Bistable (flip-flop) : maintient un état stable jusqu'à un
nouveau déclenchement</p></li>
</ul>
<p>Applications : temporisateurs, générateurs d'impulsions,
oscillateurs, modulation de largeur d'impulsion (PWM), clignotants,
détecteurs de front, horloges simples.</p>
<h2>Symbole et brochage (DIP-8)</h2>
<div class="encadre"><p><em>Broches
(vue de dessus, encoche à gauche)</em></p>
<p>1 : GND (masse)</p>
<p>2 : TRIG (trigger, déclenchement, actif BAS à 1/3 Vcc)</p>
<p>3 : OUT (sortie, ±200 mA)</p>
<p>4 : RESET (actif BAS, à relier à Vcc si inutilisé)</p>
<p>5 : CTRL (contrôle, souvent découplé par 10 nF à la masse)</p>
<p>6 : THRES (threshold, seuil à 2/3 Vcc)</p>
<p>7 : DISCH (décharge — transistor interne NPN à collecteur ouvert)</p>
<p>8 : VCC (alimentation, +4,5 à +16 V)</p></div>
<h2>Caractéristiques principales</h2>
<table>
<thead>
<tr>
<th><strong>Tension d'alimentation VCC</strong></th>
<th>4,5 V à 16 V (18 V max. absolu)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Courant de sortie</strong></td>
<td>Source ou sink jusqu'à 200 mA</td>
</tr>
<tr>
<td><strong>Consommation au repos</strong></td>
<td>10 mA typ. (à VCC = 15 V)</td>
</tr>
<tr>
<td><strong>Précision de la temporisation</strong></td>
<td>1 % typ. (dépend des composants R et C)</td>
</tr>
<tr>
<td><strong>Plage de températures (NE555)</strong></td>
<td>0 à +70 °C (commerciale)</td>
</tr>
<tr>
<td><strong>Compatible TTL</strong></td>
<td>Oui (la sortie peut piloter directement des portes TTL)</td>
</tr>
</tbody>
</table>
<h2>Formules de calcul</h2>
<h3>Mode monostable (impulsion unique)</h3>
<div class="encadre"><p><strong>tW = 1,1 × RA × C</strong></p>
<p><em>où RA est la résistance de temporisation et C le
condensateur</em></p>
<p><em>Exemple : RA = 100 kΩ, C = 10 µF → tW = 1,1 s</em></p></div>
<h3>Mode astable (oscillateur)</h3>
<div class="encadre"><p><strong>tHaut = 0,693 × (RA + RB) × C</strong></p>
<p><strong>tBas = 0,693 × RB × C</strong></p>
<p><strong>T = tHaut + tBas = 0,693 × (RA + 2 × RB) × C</strong></p>
<p><strong>f = 1,44 / [(RA + 2 × RB) × C]</strong></p>
<p><em>Rapport cyclique : D = (RA + RB) / (RA + 2 × RB) — toujours &gt;
50 %</em></p></div>
<p><strong>Datasheet officielle NE555 (Texas Instruments, rév. K, mars
2026) :</strong> <a href="https://www.ti.com/lit/ds/symlink/ne555.pdf" rel="noopener" target="_blank">ne555.pdf
(TI)</a></p>
<p><strong>Datasheet LM555 (Texas Instruments) :</strong> <a href="https://www.ti.com/lit/ds/symlink/lm555.pdf" rel="noopener" target="_blank">lm555.pdf
(TI)</a></p>
<p><strong>Page produit TI :</strong> <a href="https://www.ti.com/product/NE555" rel="noopener" target="_blank">ti.com — NE555</a></p>
<p><strong>Cours en français :</strong> <a href="https://www.sonelec-musique.com/electronique_theorie_ic_ne555.html" rel="noopener" target="_blank">Sonelec-Musique
– Le NE555</a></p>
`
    },
    {
      id: "scr",
      titre: `11. SCR — Silicon Controlled Rectifier (Thyristor)`,
      contenu: `
<h2>Description générale</h2>
<p>Le SCR (« Silicon Controlled Rectifier », aussi appelé thyristor) est
un composant semi-conducteur à quatre couches (PNPN) et trois bornes :
Anode (A), Cathode (K) et Gâchette (G, « Gate »). C'est un interrupteur
unidirectionnel commandé. Une fois amorcé par une impulsion sur la
gâchette, il reste conducteur tant que le courant anodique reste
au-dessus du courant de maintien (IH), même si l'impulsion de gâchette
disparaît. Il s'éteint naturellement quand le courant passe par zéro (en
AC) ou quand on interrompt le circuit anode.</p>
<p>Applications : commande de puissance en courant continu et
alternatif, gradation de lampes, commande de moteurs DC, crowbar de
protection, pilotage de chauffages, circuits d'alarme.</p>
<h2>Symbole et brochage (TO-225AA / TO-126)</h2>
<div class="encadre"><p><em>Symbole : Anode ──▶├──
Cathode, avec ligne de gâchette à la jonction</em></p>
<p><strong>Brochage TO-225AA (languette métallique au dos, vue de face)
:</strong></p>
<p><strong>Broche 1 : CATHODE (K)</strong></p>
<p><strong>Broche 2 : ANODE (A)</strong></p>
<p><strong>Broche 3 : GÂCHETTE (G)</strong></p>
<p><em>⚠️ La languette métallique (« thermopad ») est reliée à l'ANODE —
isoler si dissipateur partagé.</em></p></div>
<h2>Famille C106 (sensitive gate, 4 A, boîtier TO-225AA)</h2>
<p>La série C106 est une famille de thyristors à gâchette sensible
passivés au verre. Conçue pour les applications grand public à haut
volume : commandes de température, de lumière et de vitesse, contrôles
de processus et systèmes d'alerte. La gâchette sensible permet leur
déclenchement direct depuis un circuit logique ou un microcontrôleur,
sans étage de puissance intermédiaire.</p>
<h3>Applications typiques</h3>
<ul>
<li><p>Circuits d'alarme (incendie, intrusion, température)</p></li>
<li><p>Commande de lampes à incandescence (basse puissance)</p></li>
<li><p>Crowbar de protection contre les surtensions d'une
alimentation</p></li>
<li><p>Commande de relais et solénoïdes</p></li>
<li><p>Chargeurs de batteries basse puissance</p></li>
<li><p>Commande de moteurs DC petite puissance en demi-onde</p></li>
</ul>
<h3>Variantes de la famille C106</h3>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>VDRM / VRRM</strong></th>
<th><strong>IT(RMS)</strong></th>
<th><strong>ITSM</strong></th>
<th><strong>Usage recommandé</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>C106B</td>
<td>200 V</td>
<td>4,0 A</td>
<td>20 A</td>
<td>Basse tension DC, &lt; 120 V AC</td>
</tr>
<tr>
<td>C106D</td>
<td>400 V</td>
<td>4,0 A</td>
<td>20 A</td>
<td>120 V AC (avec marge)</td>
</tr>
<tr>
<td>C106D1</td>
<td>400 V</td>
<td>4,0 A</td>
<td>20 A</td>
<td>Variante crête 4 A</td>
</tr>
<tr>
<td>C106M</td>
<td>600 V</td>
<td>4,0 A</td>
<td>20 A</td>
<td>240 V AC (avec marge)</td>
</tr>
<tr>
<td>C106M1</td>
<td>600 V</td>
<td>4,0 A</td>
<td>20 A</td>
<td>Variante crête 4 A</td>
</tr>
</tbody>
</table>
<h2>Caractéristiques principales (C106D, série typique)</h2>
<table>
<thead>
<tr>
<th><strong>Courant efficace en conduction (IT(RMS))</strong></th>
<th>4,0 A (180° conduction, TC = 80 °C)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Courant moyen en conduction (IT(AV))</strong></td>
<td>2,55 A</td>
</tr>
<tr>
<td><strong>Courant de pointe non-répétitif (ITSM)</strong></td>
<td>20 A (1/2 cycle, 60 Hz, TJ = 110 °C)</td>
</tr>
<tr>
<td><strong>Courant de gâchette (IGT) typ.</strong></td>
<td>15 µA (gâchette TRÈS sensible !)</td>
</tr>
<tr>
<td><strong>Courant de gâchette (IGT) max.</strong></td>
<td>200 µA (à TJ = 25 °C)</td>
</tr>
<tr>
<td><strong>Tension de gâchette (VGT) typ.</strong></td>
<td>0,60 V (0,8 V max.)</td>
</tr>
<tr>
<td><strong>Courant de maintien (IH) typ.</strong></td>
<td>0,19 mA (3 mA max.)</td>
</tr>
<tr>
<td><strong>Courant d'accrochage (IL) typ.</strong></td>
<td>0,20 mA</td>
</tr>
<tr>
<td><strong>Tension à l'état passant (VTM) max.</strong></td>
<td>2,2 V (à IFM = 1 A)</td>
</tr>
<tr>
<td><strong>dv/dt critique</strong></td>
<td>typ. 50 V/µs</td>
</tr>
<tr>
<td><strong>Plage de température jonction</strong></td>
<td>−40 à +110 °C</td>
</tr>
<tr>
<td><strong>Résistance thermique RθJC</strong></td>
<td>3,0 °C/W max.</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet officielle C106 (onsemi, Rev. 10, sept. 2011)
:</strong> <a href="https://www.jameco.com/Jameco/Products/ProdDS/1921021.pdf" rel="noopener" target="_blank">C106
(Jameco mirror)</a></p>
<p><strong>Datasheet C106D (Littelfuse, 2024) :</strong> <a href="https://m.littelfuse.com/~/media/electronics/datasheets/switching_thyristors/littelfuse_thyristor_c106_d_datasheet.pdf.pdf" rel="noopener" target="_blank">littelfuse_thyristor_c106_d_datasheet.pdf</a></p>
<p><strong>Datasheet C106D (mirror sigmaelectronica) :</strong> <a href="https://www.sigmaelectronica.net/manuals/C106D.pdf" rel="noopener" target="_blank">C106D.pdf</a></p>
<p><strong>Cours en français — Thyristor (SCR) :</strong> <a href="https://www.sonelec-musique.com/electronique_theorie_thyristor.html" rel="noopener" target="_blank">Sonelec-Musique
— Le thyristor</a></p>
`
    },
    {
      id: "triac",
      titre: `12. TRIAC`,
      contenu: `
<h2>Description générale</h2>
<p>Le TRIAC (« TRIode for Alternating Current ») est un composant
semi-conducteur bidirectionnel à trois bornes (MT1, MT2 et Gâchette G).
Il est équivalent à deux SCR montés tête-bêche (en antiparallèle)
partageant une gâchette commune. Il permet de commander la conduction du
courant dans les DEUX alternances d'un signal alternatif, contrairement
au SCR qui ne conduit que dans un seul sens.</p>
<p>Applications : gradation de lampes incandescentes (dimmer), commande
de vitesse pour moteurs universels AC, commande de chauffages résistifs,
relais statiques AC, commutation AC de charges résistives et
inductives.</p>
<h2>Symbole et brochage (TO-225AA / TO-126)</h2>
<div class="encadre"><p><em>Symbole : Deux
flèches en antiparallèle entre MT1 et MT2, avec une gâchette sortant
côté MT1</em></p>
<p><strong>Brochage TO-225AA (languette au dos, vue de face)
:</strong></p>
<p><strong>Broche 1 : MT1 (Main Terminal 1)</strong></p>
<p><strong>Broche 2 : MT2 (Main Terminal 2)</strong></p>
<p><strong>Broche 3 : GÂCHETTE (G)</strong></p>
<p><em>⚠️ La languette métallique est reliée à MT2 — risque de choc
électrique sous tension secteur.</em></p></div>
<h2>Famille 2N6071 / 2N6073 / 2N6075 (sensitive gate, 4 A)</h2>
<p>La série 2N6071/2N6073/2N6075 regroupe des triacs à gâchette sensible
(« sensitive gate ») de 4 A en boîtier TO-225AA. Ces triacs sont
initialement conçus par Motorola/onsemi et aussi fabriqués par Central
Semiconductor. Ils sont particulièrement adaptés à la commande directe
depuis un circuit logique ou un opto-coupleur déclencheur (MOC301x/302x
— voir section 9.3).</p>
<p>Les triacs « sensitive gate » se distinguent par un courant de
gâchette très faible (5 à 10 mA typique) et fonctionnent dans les 4
quadrants de déclenchement (Q1, Q2, Q3, Q4), ce qui simplifie leur
pilotage.</p>
<h3>Applications typiques</h3>
<ul>
<li><p>Variateurs de lumière (dimmers à gradation de phase)</p></li>
<li><p>Commande de vitesse de moteurs universels (perceuses,
aspirateurs, ventilateurs)</p></li>
<li><p>Commande de chauffages résistifs</p></li>
<li><p>Relais statiques AC basse puissance</p></li>
<li><p>Commutation AC depuis microcontrôleur (avec opto-coupleur
MOC301x/302x en entrée)</p></li>
<li><p>Démarrage de petits moteurs, électrovannes AC</p></li>
</ul>
<h3>Variantes de la famille 2N607x</h3>
<p>Les suffixes A et B indiquent une meilleure tolérance sur certains
paramètres (courant de gâchette plus serré), mais les caractéristiques
principales sont identiques à l'intérieur de chaque référence numérique
:</p>
<table>
<thead>
<tr>
<th><strong>Référence</strong></th>
<th><strong>VDRM / VRRM</strong></th>
<th><strong>IT(RMS)</strong></th>
<th><strong>ITSM</strong></th>
<th><strong>Usage recommandé</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>2N6071, A, B</td>
<td>200 V</td>
<td>4,0 A</td>
<td>30 A</td>
<td>120 V AC seulement</td>
</tr>
<tr>
<td>2N6073, A, B</td>
<td>400 V</td>
<td>4,0 A</td>
<td>30 A</td>
<td>120 V AC avec marge</td>
</tr>
<tr>
<td>2N6075, A, B</td>
<td>600 V</td>
<td>4,0 A</td>
<td>30 A</td>
<td>240 V AC avec marge</td>
</tr>
</tbody>
</table>
<p><strong>Choix selon la tension réseau :</strong> pour 120 V AC au
Québec, privilégier le 2N6073 (400 V). Pour 240 V AC ou des charges avec
tensions crête élevées (moteurs, transformateurs), utiliser le 2N6075
(600 V).</p>
<h2>Caractéristiques électriques principales</h2>
<table>
<thead>
<tr>
<th><strong>Courant efficace en conduction (IT(RMS))</strong></th>
<th>4,0 A (à TC = 85 °C)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Courant de pointe non-répétitif (ITSM)</strong></td>
<td>30 A (un cycle complet, 60 Hz, TJ = 110 °C)</td>
</tr>
<tr>
<td><strong>I²t (pour calcul du fusible, t = 8,3 ms)</strong></td>
<td>3,7 A²s</td>
</tr>
<tr>
<td><strong>Courant de gâchette (IGT) typ.</strong></td>
<td>3 à 5 mA selon quadrant</td>
</tr>
<tr>
<td><strong>Courant de gâchette (IGT) max.</strong></td>
<td>10 mA (pour versions A et B, Q1-Q3)</td>
</tr>
<tr>
<td><strong>Tension de gâchette (VGT) typ.</strong></td>
<td>0,7 V (2 V max.)</td>
</tr>
<tr>
<td><strong>Tension de gâchette max. (VGM)</strong></td>
<td>5 V</td>
</tr>
<tr>
<td><strong>Courant de maintien (IH) max.</strong></td>
<td>15 mA</td>
</tr>
<tr>
<td><strong>Tension à l'état passant (VTM) max.</strong></td>
<td>1,8 V (à IT = 6 A crête)</td>
</tr>
<tr>
<td><strong>dv/dt critique (immunité)</strong></td>
<td>typ. 2 V/µs</td>
</tr>
<tr>
<td><strong>Plage de température jonction (TJ)</strong></td>
<td>−40 à +110 °C</td>
</tr>
<tr>
<td><strong>Puissance crête de gâchette (PGM)</strong></td>
<td>10 W (pulse ≤ 1 µs, TC = 85 °C)</td>
</tr>
</tbody>
</table>
<h2>Pilotage depuis un opto-coupleur MOC (circuit-école)</h2>
<p>L'association 2N607x + MOC302xM est une configuration standard pour
apprendre la commande AC isolée depuis un microcontrôleur. Voici un
circuit typique pour 120 V AC :</p>
<div class="encadre"><p>Microcontrôleur (sortie 5 V) ── R1 (180 Ω) ──── Broche 1 du
MOC3021M</p>
<p>Broche 2 du MOC3021M ──── GND (logique)</p>
<p>Broche 4 du MOC ──── Phase AC (via charge)</p>
<p>Broche 6 du MOC ── R2 (360 Ω) ──── Gâchette du 2N6073</p>
<p>MT1 du 2N6073 ──── Phase AC (côté charge)</p>
<p>MT2 du 2N6073 ──── Neutre AC</p>
<p><em>Snubber RC recommandé : 39 Ω + 10 nF (400 V min.) en parallèle
sur MT1-MT2</em></p></div>
<p><strong>Datasheet officielle 2N6071A/B Series (onsemi) :</strong> <a href="https://ece-classes.usc.edu/ee459/library/datasheets/2N6071-D-Modified.pdf" rel="noopener" target="_blank">2N6071-D-Modified.pdf</a></p>
<p><strong>Datasheet 2N6071/6073/6075 (Central Semiconductor) :</strong>
<a href="https://www.mouser.com/datasheet/2/68/CSEM_S_A0004284205_1-2539274.pdf" rel="noopener" target="_blank">CSEM_S_A0004284205
(Mouser)</a></p>
<p><strong>Datasheet 2N6075 (Central Semi) :</strong> <a href="https://www.alldatasheet.com/datasheet-pdf/pdf/124690/CENTRAL/2N6075.html" rel="noopener" target="_blank">2N6075
sur alldatasheet</a></p>
<p><strong>Cours en français — TRIAC et gradateur :</strong> <a href="https://www.sonelec-musique.com/electronique_theorie_triac.html" rel="noopener" target="_blank">Sonelec-Musique
— TRIAC</a></p>
`
    },
    {
      id: "amplificateurs-operationnels-ampli-op",
      titre: `13. Amplificateurs opérationnels (Ampli-Op)`,
      contenu: `
<h2>Description</h2>
<p>L'amplificateur opérationnel (ampli-op, ou AOP en français) est un
circuit intégré à très haut gain (typiquement &gt; 100 000 en continu)
doté de deux entrées différentielles (inverseuse V− et non-inverseuse
V+) et d'une sortie unique. Idéalement, sa résistance d'entrée est
infinie, sa résistance de sortie nulle, et son gain infini. En pratique,
il est presque toujours utilisé avec une boucle de contre-réaction
(négative ou positive) qui détermine le comportement global du
circuit.</p>
<p>Applications : amplification de signaux analogiques, filtres actifs,
sommateurs, comparateurs, intégrateurs, dérivateurs, convertisseurs
courant-tension, détecteurs de crête, circuits de conditionnement de
capteurs.</p>
<h2>Symbole et brochage</h2>
<div class="encadre"><p><em>Symbole : triangle avec V− en haut (ou en bas), V+ en bas (ou
haut), et VOUT à la pointe</em></p>
<p><em>Alimentation : ±V (symétrique) typ. ±15 V, ou asymétrique +5 à
+30 V selon modèle</em></p></div>
<h2>LM741 — ampli-op général classique</h2>
<p>Ampli-op single-channel à alimentation symétrique, pierre angulaire
de l'enseignement d'électronique. Non rail-to-rail. La datasheet Texas
Instruments a été révisée en octobre 2015 (rev. D). Boîtier classique
DIP-8 ou TO-99.</p>
<h3>Brochage DIP-8 (LM741)</h3>
<div class="encadre"><p>1
: OFFSET NULL (balance / réglage d'offset)</p>
<p>2 : V− (entrée inverseuse)</p>
<p>3 : V+ (entrée non-inverseuse)</p>
<p>4 : VCC− (alimentation négative, typ. −15 V)</p>
<p>5 : OFFSET NULL (balance)</p>
<p>6 : VOUT (sortie)</p>
<p>7 : VCC+ (alimentation positive, typ. +15 V)</p>
<p>8 : NC (non connectée)</p></div>
<h3>Caractéristiques LM741</h3>
<table>
<thead>
<tr>
<th><strong>Alimentation</strong></th>
<th>±5 V à ±22 V (symétrique)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Gain en boucle ouverte (AVOL)</strong></td>
<td>200 000 typ. (106 dB)</td>
</tr>
<tr>
<td><strong>Produit gain-bande (GBW)</strong></td>
<td>1 MHz typ.</td>
</tr>
<tr>
<td><strong>Tension d'offset d'entrée (VOS)</strong></td>
<td>1 mV typ. / 6 mV max.</td>
</tr>
<tr>
<td><strong>Courant de polarisation (IB)</strong></td>
<td>80 nA typ. / 500 nA max.</td>
</tr>
<tr>
<td><strong>Impédance d'entrée</strong></td>
<td>2 MΩ typ.</td>
</tr>
<tr>
<td><strong>Tension de mode commun max.</strong></td>
<td>±13 V (avec VCC = ±15 V)</td>
</tr>
<tr>
<td><strong>Courant de sortie max.</strong></td>
<td>±25 mA</td>
</tr>
<tr>
<td><strong>Consommation</strong></td>
<td>1,7 mA typ.</td>
</tr>
</tbody>
</table>
<h2>LM358
(double) et LM324 (quadruple) — ampli-op single-supply</h2>
<p>Ampli-ops conçus pour fonctionner en alimentation simple (de 3 V à 32
V) ou symétrique. Le LM358 contient 2 ampli-ops, le LM324 en contient 4.
Très populaires pour les applications alimentées par pile ou
batterie.</p>
<table>
<thead>
<tr>
<th><strong>Paramètre</strong></th>
<th><strong>LM358</strong></th>
<th><strong>LM324</strong></th>
<th><strong>LM741</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>Nombre d'AOP</td>
<td>2</td>
<td>4</td>
<td>1</td>
</tr>
<tr>
<td>Alimentation simple</td>
<td>3 à 32 V</td>
<td>3 à 32 V</td>
<td>Non (symétrique)</td>
</tr>
<tr>
<td>Alimentation symétrique</td>
<td>±1,5 à ±16 V</td>
<td>±1,5 à ±16 V</td>
<td>±5 à ±22 V</td>
</tr>
<tr>
<td>GBW typ.</td>
<td>700 kHz</td>
<td>1 MHz</td>
<td>1 MHz</td>
</tr>
<tr>
<td>Slew Rate</td>
<td>0,3 V/µs</td>
<td>0,4 V/µs</td>
<td>0,5 V/µs</td>
</tr>
<tr>
<td>VOS max.</td>
<td>7 mV</td>
<td>7 mV</td>
<td>6 mV</td>
</tr>
<tr>
<td>IB typ.</td>
<td>45 nA</td>
<td>45 nA</td>
<td>80 nA</td>
</tr>
<tr>
<td>Boîtier DIP</td>
<td>DIP-8</td>
<td>DIP-14</td>
<td>DIP-8</td>
</tr>
</tbody>
</table>
<p><strong>Datasheet LM741 (Texas Instruments, rev. D) :</strong> <a href="https://www.ti.com/lit/ds/symlink/lm741.pdf" rel="noopener" target="_blank">lm741.pdf
(TI)</a></p>
<p><strong>Page produit TI — LM741 :</strong> <a href="https://www.ti.com/product/LM741" rel="noopener" target="_blank">ti.com — LM741</a></p>
<p><strong>Datasheet LM324 / LM358 (famille) :</strong> <a href="https://www.alldatasheet.com/datasheet-pdf/pdf/2014611/TI/LM324.html" rel="noopener" target="_blank">LM324
sur alldatasheet.com</a></p>
<p><strong>Cours complet en français :</strong> <a href="https://www.sonelec-musique.com/electronique_theorie_ampli_op.html" rel="noopener" target="_blank">Sonelec-Musique
– L'ampli-op</a></p>
<p><strong>Montages de base :</strong> <a href="https://www.positron-libre.com/cours/electronique/amplificateur-operationnel/amplificateur-operationnel.php" rel="noopener" target="_blank">Positron-libre
– Ampli-op montages</a></p>
`
    },
    {
      id: "annexe-sources-et-ressources-complementaires",
      titre: `Annexe — Sources et ressources complémentaires`,
      contenu: `
<h2>Sites francophones d'électronique recommandés</h2>
<p><strong>Sonelec-Musique :</strong> <a href="https://www.sonelec-musique.com/" rel="noopener" target="_blank">www.sonelec-musique.com</a> —
Cours d'électronique analogique et numérique, très complet.</p>
<p><strong>Positron-libre :</strong> <a href="https://www.positron-libre.com/" rel="noopener" target="_blank">www.positron-libre.com</a> —
Cours d'électronique bien structurés en français.</p>
<p><strong>Sitelec.org :</strong> <a href="https://sitelec.org/" rel="noopener" target="_blank">sitelec.org</a> — Ressources pour
enseignants en électrotechnique et électronique.</p>
<p><strong>AbcElectronique :</strong> <a href="https://www.abcelectronique.com/" rel="noopener" target="_blank">www.abcelectronique.com</a> —
Forum actif, bibliothèque de schémas.</p>
<h2>Sites des principaux fabricants de composants</h2>
<p><strong>onsemi (ex-ON Semiconductor, ex-Fairchild, ex-Motorola)
:</strong> <a href="https://www.onsemi.com/" rel="noopener" target="_blank">www.onsemi.com</a> —
Diodes, transistors, régulateurs, thyristors.</p>
<p><strong>Texas Instruments :</strong> <a href="https://www.ti.com/" rel="noopener" target="_blank">www.ti.com</a> — Ampli-ops, timers,
régulateurs, logique.</p>
<p><strong>Vishay :</strong> <a href="https://www.vishay.com/" rel="noopener" target="_blank">www.vishay.com</a> — Opto-coupleurs,
diodes, composants passifs.</p>
<p><strong>Central Semiconductor :</strong> <a href="https://www.centralsemi.com/" rel="noopener" target="_blank">www.centralsemi.com</a> — Triacs et
thyristors (2N607x).</p>
<p><strong>Littelfuse :</strong> <a href="https://www.littelfuse.com/" rel="noopener" target="_blank">www.littelfuse.com</a> — Protection
circuit, thyristors (C106).</p>
<p><strong>STMicroelectronics :</strong> <a href="https://www.st.com/" rel="noopener" target="_blank">www.st.com</a> — Régulateurs, transistors,
microcontrôleurs.</p>
<h2>Agrégateurs de datasheets (catalogue multi-fabricants)</h2>
<p><strong>Alldatasheet (fr) :</strong> <a href="https://www.alldatasheet.fr/" rel="noopener" target="_blank">www.alldatasheet.fr</a> — Moteur de
recherche de datasheets (interface française).</p>
<p><strong>Octopart :</strong> <a href="https://octopart.com/" rel="noopener" target="_blank">www.octopart.com</a> — Recherche de
composants avec comparaison de prix.</p>
<p><strong>Mouser Canada (français) :</strong> <a href="https://www.mouser.ca/fr/" rel="noopener" target="_blank">www.mouser.ca/fr/</a></p>
<p><strong>Digi-Key Canada (français) :</strong> <a href="https://www.digikey.ca/fr" rel="noopener" target="_blank">www.digikey.ca/fr</a></p>
<p><em>— Fin du document —</em></p>
<p><em>Document préparé pour le CFPPA — DEP 5388 — avril 2026</em></p>
`
    },
  ]
};
