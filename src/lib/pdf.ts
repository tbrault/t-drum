import { invoke } from "@tauri-apps/api/core";
import { revealItemInDir } from "@tauri-apps/plugin-opener";
import { jsPDF } from "jspdf";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import "svg2pdf.js";
import { PartitionGroove } from "@/components/PartitionGroove";
import {
  cadreDe,
  dureeSecondes,
  type Groove,
  mesuresJouees,
  uniteTempo,
} from "./groove";

/** Page A4 en millimètres, et place gardée pour le titre de la 1re page. */
const PAGE = { largeur: 210, hauteur: 297, marge: 15, titre: 18 };
const LIGNES_PAR_PAGE = 6;

/** Dessin d'une tranche du rythme, tel que l'app l'affiche. */
function dessiner(groove: Groove, finale: boolean): SVGSVGElement {
  const html = renderToStaticMarkup(
    createElement(PartitionGroove, { groove, finale }),
  );
  const svg = new DOMParser()
    .parseFromString(html, "text/html")
    .querySelector("svg");
  if (!svg) throw new Error("Partition introuvable");
  return svg;
}

/**
 * Fabrique le PDF de la partition d'un rythme : titre et tempo en tête, six
 * lignes de portée par page, numéro de page en bas.
 */
export async function partitionPdf(groove: Groove): Promise<ArrayBuffer> {
  const c = cadreDe(groove);
  // Même nombre de mesures par ligne que PartitionGroove.
  const parLigne = c.pas > 16 ? 1 : c.pas > 8 ? 2 : 4;
  const parPage = parLigne * LIGNES_PAR_PAGE;
  const pages = Math.max(1, Math.ceil(groove.mesures.length / parPage));
  const utile = PAGE.largeur - 2 * PAGE.marge;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  // Échelle fixée sur une page pleine : la dernière garde la même taille.
  let echelle = 0;

  for (let page = 0; page < pages; page++) {
    if (page > 0) doc.addPage();
    let y = PAGE.marge;
    if (page === 0) {
      doc.setFont("times", "bold");
      doc.setFontSize(18);
      doc.text(groove.nom || "Rythme sans nom", PAGE.marge, y + 6);
      const duree = Math.round(dureeSecondes(groove));
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(
        `${groove.bpm} ${uniteTempo(groove.signature)} · ${mesuresJouees(groove)} mesures · ${Math.floor(duree / 60)} min ${String(duree % 60).padStart(2, "0")}`,
        PAGE.marge,
        y + 12,
      );
      y += PAGE.titre;
    }
    const tranche = (liste?: unknown[]) =>
      liste?.slice(page * parPage, (page + 1) * parPage);
    const svg = dessiner(
      {
        ...groove,
        mesures: groove.mesures.slice(page * parPage, (page + 1) * parPage),
        fois: tranche(groove.fois) as number[] | undefined,
        sections: tranche(groove.sections) as string[] | undefined,
      },
      page === pages - 1,
    );
    const { width, height } = svg.viewBox.baseVal;
    echelle ||= utile / width;
    await doc.svg(svg, {
      x: PAGE.marge,
      y,
      width: width * echelle,
      height: height * echelle,
    });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(
      `${page + 1} / ${pages}`,
      PAGE.largeur - PAGE.marge,
      PAGE.hauteur - 8,
      { align: "right" },
    );
  }
  return doc.output("arraybuffer");
}

/**
 * Exporte la partition en PDF. Dans l'app, le fichier va dans Téléchargements
 * et le Finder s'ouvre dessus ; en aperçu navigateur, il est téléchargé.
 * Rend le nom du fichier écrit.
 */
export async function exporterPdf(groove: Groove): Promise<string> {
  const contenu = await partitionPdf(groove);
  const nom = groove.nom.trim() || "Rythme";
  if ("__TAURI_INTERNALS__" in window) {
    const chemin = await invoke<string>("save_pdf", {
      nom,
      contenu: Array.from(new Uint8Array(contenu)),
    });
    void revealItemInDir(chemin);
    return chemin.split("/").pop() ?? chemin;
  }
  const lien = document.createElement("a");
  lien.href = URL.createObjectURL(
    new Blob([contenu], { type: "application/pdf" }),
  );
  lien.download = `${nom}.pdf`;
  lien.click();
  URL.revokeObjectURL(lien.href);
  return lien.download;
}
