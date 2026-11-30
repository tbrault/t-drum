import type { MesureAttendu, Niveau } from "@/content/types";
import type { LessonProgress, Rythme } from "@/progress/types";
import { estAcquise } from "./statut";

/** Ce que l'app sait d'un attendu, affiché sous sa ligne. */
export interface Indication {
  texte: string;
  /** Vrai quand les données saisies remplissent déjà l'attendu. */
  atteint: boolean;
}

/** Note « Par cœur » du barème de maîtrise. */
const PAR_COEUR = 5;

const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? "s" : ""}`;

/**
 * Indication calculée pour un attendu mesurable, d'après les rythmes et les
 * statuts saisis dans le niveau. Elle renseigne, elle ne coche rien : la
 * case reste à la main de l'utilisateur.
 */
export function indication(
  mesure: MesureAttendu,
  niveau: Niveau,
  progress: Record<string, LessonProgress>,
): Indication {
  const lecons = niveau.lessons.map((l) => ({
    lesson: l,
    p: progress[l.id],
  }));
  const rythmes: Rythme[] = lecons.flatMap(({ p }) => p?.rythmes ?? []);

  switch (mesure.type) {
    case "tempo": {
      const auTempo = rythmes.filter((r) => (r.bpm ?? 0) >= mesure.bpm).length;
      const sansRythme = lecons.filter(
        ({ p }) => (p?.rythmes.length ?? 0) === 0,
      ).length;
      if (rythmes.length === 0)
        return { texte: "Aucun rythme saisi dans ce niveau", atteint: false };
      const reste =
        sansRythme > 0
          ? ` · ${pluriel(sansRythme, "leçon")} sans rythme saisi`
          : "";
      return {
        texte: `${auTempo} sur ${pluriel(rythmes.length, "rythme")} à ${mesure.bpm} BPM ou plus${reste}`,
        atteint: auTempo === rythmes.length && sansRythme === 0,
      };
    }

    case "par-coeur": {
      const pages =
        mesure.pages.length > 1
          ? `des pages ${mesure.pages.join(" ou ")}`
          : `de la page ${mesure.pages[0]}`;
      const surLesPages = rythmes.filter(
        (r) =>
          r.partition?.source === mesure.source &&
          mesure.pages.includes(r.partition.page),
      );
      if (surLesPages.length === 0)
        return { texte: `Aucun rythme ${pages} saisi`, atteint: false };
      const sus = surLesPages.filter(
        (r) => r.maitrise >= PAR_COEUR && (r.bpm ?? 0) >= mesure.bpm,
      ).length;
      return {
        texte: `${sus} sur ${pluriel(surLesPages.length, "rythme")} ${pages} « Par cœur » à ${mesure.bpm} BPM ou plus`,
        atteint: sus >= mesure.min,
      };
    }

    case "morceau": {
      // Le rythme le mieux noté de ses pages, s'il y en a plusieurs.
      const [morceau] = rythmes
        .filter(
          (r) =>
            r.partition?.source === mesure.source &&
            mesure.pages.includes(r.partition.page),
        )
        .sort((a, b) => b.maitrise - a.maitrise);
      if (!morceau)
        return {
          texte: `${mesure.nom} n'est pas encore dans tes rythmes`,
          atteint: false,
        };
      const tempo = morceau.bpm ? `${morceau.bpm} BPM` : "pas de tempo noté";
      return {
        texte: `${mesure.nom} : ${tempo}, noté ${morceau.maitrise} sur 5`,
        atteint:
          morceau.maitrise >= PAR_COEUR &&
          (morceau.bpm ?? 0) >= (mesure.bpm ?? 0),
      };
    }

    case "volume": {
      const duVolume = lecons.filter(
        ({ lesson }) => lesson.volume === mesure.volume,
      );
      const acquises = duVolume.filter(
        ({ p }) => p && estAcquise(p.statut),
      ).length;
      return {
        texte: `Volume ${mesure.volume} : ${acquises} sur ${pluriel(duVolume.length, "leçon")} validées ou maîtrisées`,
        atteint: duVolume.length > 0 && acquises === duVolume.length,
      };
    }

    case "lecons": {
      const acquises = lecons.filter(
        ({ p }) => p && estAcquise(p.statut),
      ).length;
      return {
        texte: `${acquises} sur ${pluriel(lecons.length, "leçon")} validées ou maîtrisées`,
        atteint: lecons.length > 0 && acquises === lecons.length,
      };
    }
  }
}
