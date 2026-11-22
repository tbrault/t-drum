import type { Lesson } from "@/content/types";
import type { LessonProgress, Session } from "@/progress/types";
import { diffDays, formatDelai, todayISO } from "./dates";
import { rythmesAcquis } from "./statut";

/** Une leçon proposée pour la séance du jour, avec la raison affichée. */
export interface Suggestion {
  lessonId: string;
  raison: string;
}

/** En dessous de ce nombre de leçons en cours, une nouvelle est proposée. */
const EN_COURS_SOUHAITEES = 3;

/**
 * Leçons à travailler aujourd'hui. La règle est volontairement simple, et
 * chaque proposition dit pourquoi :
 * 1. les leçons en cours délaissées, la plus ancienne d'abord (celles jouées
 *    aujourd'hui ou hier ne sont pas proposées : on y va déjà tout seul) ;
 * 2. une nouvelle leçon, s'il y a peu de leçons en cours : la première « à
 *    faire » après la première leçon commencée, dans l'ordre du cours.
 */
export function suggestions(
  lessons: Lesson[],
  progress: Record<string, LessonProgress>,
  sessions: Session[],
  today = todayISO(),
  max = 2,
): Suggestion[] {
  const derniere: Record<string, string> = {};
  for (const s of sessions) {
    if (!derniere[s.lessonId] || s.date > derniere[s.lessonId])
      derniere[s.lessonId] = s.date;
  }
  const statutDe = (l: Lesson) => progress[l.id]?.statut ?? "a-faire";

  const enCours = lessons.filter((l) => statutDe(l) === "en-cours");
  const delaissees = enCours
    .map((lesson) => {
      const date = derniere[lesson.id];
      // Jamais chronométrée : aussi délaissée qu'on peut l'être.
      const jours = date ? diffDays(date, today) : Number.POSITIVE_INFINITY;
      return { lesson, jours };
    })
    .filter((x) => x.jours > 1)
    .sort((a, b) => b.jours - a.jours)
    .map(({ lesson, jours }) => ({
      lessonId: lesson.id,
      raison: [
        Number.isFinite(jours)
          ? `Pas jouée depuis ${formatDelai(jours)}`
          : "Pas encore chronométrée",
        avancement(lesson, progress[lesson.id]),
      ]
        .filter(Boolean)
        .join(" · "),
    }));

  const nouvelle =
    enCours.length < EN_COURS_SOUHAITEES
      ? prochaineAFaire(lessons, statutDe)
      : undefined;
  if (!nouvelle) return delaissees.slice(0, max);
  return [
    ...delaissees.slice(0, max - 1),
    {
      lessonId: nouvelle.id,
      raison: `Nouvelle leçon · ${
        enCours.length === 0
          ? "aucune leçon en cours"
          : `${enCours.length} leçon${enCours.length > 1 ? "s" : ""} en cours seulement`
      }`,
    },
  ];
}

/** "5 rythmes sur 12 acquis", si la leçon a un tempo cible et des rythmes. */
function avancement(lesson: Lesson, progress?: LessonProgress): string {
  const cible = lesson.consignes.tempoCible;
  const n = progress?.rythmes.length ?? 0;
  if (!cible || !progress || n === 0) return "";
  const acquis = rythmesAcquis(progress.rythmes, cible.min);
  return `${acquis} rythme${acquis > 1 ? "s" : ""} sur ${n} acquis`;
}

/**
 * Première leçon « à faire » après la première leçon commencée : les leçons
 * d'avant sont supposées déjà connues, les trous d'après sont à combler.
 */
function prochaineAFaire(
  lessons: Lesson[],
  statutDe: (l: Lesson) => string,
): Lesson | undefined {
  const debut = lessons.findIndex((l) => statutDe(l) !== "a-faire");
  return lessons
    .slice(Math.max(debut, 0))
    .find((l) => statutDe(l) === "a-faire");
}
