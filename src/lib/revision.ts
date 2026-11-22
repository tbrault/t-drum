import type { LessonProgress, Revision } from "@/progress/types";
import { addDaysISO, diffDays, todayISO } from "./dates";
import { estAcquise, type StatutAcquis } from "./statut";

/** Comment s'est passée une révision. */
export type Resultat = "ratee" | "difficile" | "reussie";

/**
 * Délais de répétition espacée, en jours. Une leçon validée est encore
 * fragile : elle revient vite. Une leçon maîtrisée s'espace davantage.
 * Les écarts grandissent tant que les révisions réussissent.
 */
export const REVISION_INTERVALS: Record<StatutAcquis, number[]> = {
  validee: [3, 7, 14, 30],
  maitrisee: [7, 21, 60, 120, 240],
};

/** Délai (jours) après une révision ratée, quel que soit le statut. */
const DELAI_APRES_ECHEC = 3;

/** Délai (jours) d'un palier ; un palier négatif suit une révision ratée. */
export function intervalForStep(statut: StatutAcquis, step: number): number {
  if (step < 0) return DELAI_APRES_ECHEC;
  const delais = REVISION_INTERVALS[statut];
  return delais[Math.min(step, delais.length - 1)];
}

/**
 * Suivi après une révision notée :
 * - réussie : palier suivant, le délai s'allonge ;
 * - difficile : même palier, même délai ;
 * - ratée : retour au délai le plus court.
 */
export function apresRevision(
  statut: StatutAcquis,
  revision: Revision,
  resultat: Resultat,
  date = todayISO(),
): Revision {
  const dernier = REVISION_INTERVALS[statut].length - 1;
  // Le premier délai d'une leçon validée est déjà le délai d'échec.
  const depart = statut === "validee" ? 0 : -1;
  const step =
    resultat === "reussie"
      ? Math.min(revision.step + 1, dernier)
      : resultat === "difficile"
        ? Math.min(revision.step, dernier)
        : depart;
  return { lastReviewed: date, step };
}

/** Date d'échéance de la prochaine révision (ISO), ou null si pas de suivi. */
export function nextDueISO(progress: LessonProgress): string | null {
  if (!estAcquise(progress.statut) || !progress.revision) return null;
  return addDaysISO(
    progress.revision.lastReviewed,
    intervalForStep(progress.statut, progress.revision.step),
  );
}

/** Vrai si la leçon acquise est due (ou en retard) pour révision. */
export function isDue(progress: LessonProgress, today = todayISO()): boolean {
  const due = nextDueISO(progress);
  return due !== null && diffDays(due, today) >= 0;
}

/** Nombre de jours avant l'échéance (négatif = en retard), ou null. */
export function daysUntilDue(
  progress: LessonProgress,
  today = todayISO(),
): number | null {
  const due = nextDueISO(progress);
  return due === null ? null : diffDays(today, due);
}

/** Une leçon à réviser aujourd'hui. */
export interface RevisionDue {
  lessonId: string;
  statut: StatutAcquis;
  /** Jours de retard (0 = prévue aujourd'hui). */
  retard: number;
}

/**
 * Leçons à réviser, la plus urgente d'abord : les plus en retard, puis les
 * validées (plus fragiles) avant les maîtrisées.
 */
export function revisionsDues(
  progress: Record<string, LessonProgress>,
  today = todayISO(),
): RevisionDue[] {
  const dues: RevisionDue[] = [];
  for (const p of Object.values(progress)) {
    const jours = daysUntilDue(p, today);
    if (jours === null || jours > 0 || !estAcquise(p.statut)) continue;
    dues.push({ lessonId: p.lessonId, statut: p.statut, retard: -jours });
  }
  return dues.sort(
    (a, b) =>
      b.retard - a.retard ||
      Number(a.statut === "maitrisee") - Number(b.statut === "maitrisee"),
  );
}
