import type { TempoCible } from "@/content/types";
import type { Rythme, Statut } from "@/progress/types";

/** Note à partir de laquelle un rythme est joué de manière fluide. */
export const MAITRISE_ACQUISE = 4;

/**
 * Nombre de rythmes acquis à `bpm` : le tempo y est, et le rythme est noté
 * au moins « Tenu sur la durée ». Le tempo seul ne suffit pas.
 */
export function rythmesAcquis(rythmes: Rythme[], bpm: number): number {
  return rythmes.filter(
    (r) => (r.bpm ?? 0) >= bpm && r.maitrise >= MAITRISE_ACQUISE,
  ).length;
}

/**
 * Statut déduit de la pratique, pour une leçon qui a un tempo cible :
 * - maîtrisée : tous les rythmes saisis sont acquis au tempo max ;
 * - validée : tous sont acquis au tempo min ;
 * - en cours : du temps a été enregistré ;
 * - à faire : sinon.
 * Seuls les rythmes saisis comptent : à l'utilisateur de tous les ajouter.
 */
export function statutAuto(
  cible: TempoCible,
  rythmes: Rythme[],
  minutes: number,
): Statut {
  const n = rythmes.length;
  if (n > 0 && rythmesAcquis(rythmes, cible.max) === n) return "maitrisee";
  if (n > 0 && rythmesAcquis(rythmes, cible.min) === n) return "validee";
  return minutes > 0 ? "en-cours" : "a-faire";
}

/** Les deux statuts « acquis », qui ouvrent le suivi de révision. */
export type StatutAcquis = "validee" | "maitrisee";

/** Vrai pour les deux statuts « acquis » (validée ou maîtrisée). */
export function estAcquise(statut: Statut): statut is StatutAcquis {
  return statut === "validee" || statut === "maitrisee";
}
