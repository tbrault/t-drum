import type { Niveau } from "@/content/types";
import { defaultProgress, type LessonProgress } from "@/progress/types";

export interface Stats {
  total: number;
  /** Leçons validées ou maîtrisées. */
  acquises: number;
  validees: number;
  maitrisees: number;
  enCours: number;
  aFaire: number;
  /** Pourcentage pondéré (acquise = 1, en cours = 0,5). */
  pct: number;
}

type ProgressMap = Record<string, LessonProgress>;

function get(map: ProgressMap, id: string): LessonProgress {
  return map[id] ?? defaultProgress(id);
}

export function niveauStats(niveau: Niveau, map: ProgressMap): Stats {
  return computeStats(niveau.lessons.map((l) => get(map, l.id)));
}

export function globalStats(niveaux: Niveau[], map: ProgressMap): Stats {
  const all = niveaux.flatMap((n) => n.lessons).map((l) => get(map, l.id));
  return computeStats(all);
}

function computeStats(items: LessonProgress[]): Stats {
  const total = items.length;
  const validees = items.filter((p) => p.statut === "validee").length;
  const maitrisees = items.filter((p) => p.statut === "maitrisee").length;
  const acquises = validees + maitrisees;
  const enCours = items.filter((p) => p.statut === "en-cours").length;
  const aFaire = total - acquises - enCours;
  const pct =
    total === 0 ? 0 : Math.round(((acquises + enCours * 0.5) / total) * 100);
  return { total, acquises, validees, maitrisees, enCours, aFaire, pct };
}

/** "2 validées", "1 maîtrisée" : un compte de leçons accordé. */
export function compte(n: number, mot: "validée" | "maîtrisée"): string {
  return `${n} ${mot}${n > 1 ? "s" : ""}`;
}
