#!/usr/bin/env python3
"""
convertir_fiches.py — Transforme le document Word des fiches techniques
en fichier de données pour l'outil (js/fiches.js).

Utilisation (pandoc et le module Python beautifulsoup4 sont requis) :
    python3 outils/convertir_fiches.py "Fiches_Techniques.docx"

Chaque titre de niveau 1 du document Word (ex. « 1. Diodes de redressement »)
devient une fiche. L'identifiant de la fiche est fabriqué à partir du titre,
sans le numéro : « diodes-de-redressement ». C'est cet identifiant qu'on
inscrit dans le champ « fiche » d'une composante (js/composantes.js).

Les images du document Word ne sont PAS reprises (plusieurs viennent du Web
et ne peuvent pas être republiées). L'outil affiche son propre symbole.
"""
import re, subprocess, sys, unicodedata
from pathlib import Path
from bs4 import BeautifulSoup

RACINE = Path(__file__).resolve().parent.parent
SORTIE = RACINE / "js" / "fiches.js"
# Sections du Word qui ne sont pas des fiches de composantes
IGNORER = {"comment-utiliser-ce-document"}


def identifiant(titre):
    t = re.sub(r"^\s*\d+[.)]?\s*", "", titre)              # enlève « 3. »
    t = re.split(r"\s+[—–-]{1,3}\s+", t)[0] if not t.lower().startswith("annexe") else t
    t = unicodedata.normalize("NFD", t).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


def nettoyer(section):
    for img in section.find_all("img"):
        img.decompose()
    for tag in section.find_all(True):
        for attr in ("style", "width", "height", "class", "id"):
            if attr in tag.attrs and not (tag.name in ("h2", "h3") and attr == "id"):
                del tag.attrs[attr]
    for col in section.find_all(["colgroup", "col"]):
        col.decompose()
    for a in section.find_all("a"):
        a["target"] = "_blank"
        a["rel"] = "noopener"
    # Paragraphes et en-têtes devenus vides après le retrait des images
    for tag in section.find_all(["p", "h2", "h3", "td", "th"]):
        if not tag.get_text(strip=True) and not tag.find(["table", "ul", "ol"]):
            if tag.name in ("td", "th"):
                continue
            tag.decompose()
    # Les « encadrés » du Word deviennent des tableaux d'une seule cellule
    for table in section.find_all("table"):
        cellules = table.find_all(["td", "th"])
        if len(cellules) <= 1:
            div = BeautifulSoup('<div class="encadre"></div>', "html.parser").div
            if cellules:
                for enfant in list(cellules[0].contents):
                    div.append(enfant)
            table.replace_with(div)
    for div in section.find_all("div", class_="encadre"):
        if not div.get_text(strip=True):
            div.decompose()


def gabarit(texte):
    return texte.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    html = subprocess.run(["pandoc", sys.argv[1], "-t", "html5", "--section-divs"],
                          check=True, capture_output=True, text=True).stdout
    soupe = BeautifulSoup(html, "html.parser")
    entete = soupe.get_text("\n")
    date = re.search(r"Mise à jour\s*:\s*([^\n]+)", entete)
    fiches = []
    for section in soupe.find_all("section", class_="level1", recursive=False):
        h1 = section.find("h1")
        titre = re.sub(r"\s+", " ", h1.get_text()).strip()
        ident = identifiant(titre)
        if ident in IGNORER:
            continue
        h1.decompose()
        # Les sous-sections deviennent du contenu à plat
        for sous in section.find_all("section"):
            sous.unwrap()
        nettoyer(section)
        contenu = "".join(str(c) for c in section.contents).strip()
        contenu = re.sub(r"\n{2,}", "\n", contenu)
        fiches.append((ident, titre, contenu))

    lignes = [
        "/* ==========================================================================",
        "   fiches.js — FICHES TECHNIQUES DU COURS",
        "   Généré à partir du document Word avec outils/convertir_fiches.py.",
        "   On peut corriger un texte directement ici (c'est du HTML), mais la façon",
        "   la plus simple est de mettre à jour le Word, puis de relancer le script.",
        "   Chaque fiche : id (utilisé dans le champ « fiche » de js/composantes.js),",
        "   titre et contenu (HTML).",
        "   ========================================================================== */",
        "",
        "const FICHES_TECHNIQUES = {",
        f'  miseAJour: "{(date.group(1).strip() if date else "")}",',
        "  fiches: [",
    ]
    for ident, titre, contenu in fiches:
        lignes += [
            "    {",
            f'      id: "{ident}",',
            f"      titre: `{gabarit(titre)}`,",
            f"      contenu: `\n{gabarit(contenu)}\n`",
            "    },",
        ]
    lignes += ["  ]", "};", ""]
    SORTIE.write_text("\n".join(lignes), encoding="utf-8")
    print(f"{len(fiches)} fiches écrites dans {SORTIE.relative_to(RACINE)} :")
    for ident, titre, _ in fiches:
        print(f"  {ident:45} {titre}")


if __name__ == "__main__":
    main()
