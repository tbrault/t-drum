import type { SourcePartition } from "./partitions";

/** Numéro de volume de la méthode auquel se rattache une leçon. */
export type Volume = 2 | 3 | 4;

/** Plage de tempo (BPM) conseillée pour les exercices d'une leçon. */
export interface TempoCible {
  min: number;
  max: number;
}

/**
 * Consignes d'une leçon, transcrites depuis les screenshots de la formation.
 * Tous les champs sont optionnels : certaines leçons n'ont pas de note, etc.
 */
export interface Consignes {
  partitions?: string;
  echauffement?: string;
  objectifs?: string;
  tempoCible?: TempoCible;
  notes?: string;
}

/** Une leçon de la formation. */
export interface Lesson {
  /** Identifiant unique, ex. "7-9" (niveau-numéro). */
  id: string;
  /** Titre court : ce que la leçon fait travailler. */
  titre?: string;
  niveau: number;
  /** Numéro continu de la leçon dans le niveau. */
  numero: number;
  volume: Volume;
  consignes: Consignes;
  /** Une vidéo existe pour cette leçon. */
  hasVideo: boolean;
  /** Un backing track (`-BT`) existe pour cette leçon. */
  hasBT: boolean;
}

/**
 * Ce que l'app sait mesurer d'un attendu, pour l'afficher sous sa ligne :
 * - `tempo` : tous les rythmes saisis du niveau atteignent ce tempo ;
 * - `par-coeur` : au moins `min` rythmes de ces pages sont notés « Par
 *   cœur » à ce tempo ;
 * - `morceau` : le morceau de ces pages (une seule suffit) est noté « Par
 *   cœur », à ce tempo quand la formation en donne un ;
 * - `volume` : toutes les leçons de ce volume sont validées ou maîtrisées ;
 * - `lecons` : toutes les leçons du niveau sont validées ou maîtrisées.
 */
export type MesureAttendu =
  | { type: "tempo"; bpm: number }
  | {
      type: "par-coeur";
      bpm: number;
      min: number;
      source: SourcePartition;
      pages: number[];
    }
  | {
      type: "morceau";
      nom: string;
      bpm?: number;
      source: SourcePartition;
      pages: number[];
    }
  | { type: "volume"; volume: Volume }
  | { type: "lecons" };

/**
 * Un attendu du niveau : une chose à maîtriser pour le valider, recopiée du
 * récapitulatif de la formation. L'utilisateur la coche lui-même.
 */
export interface Attendu {
  /** Identifiant stable, gardé avec les cases cochées. */
  id: string;
  texte: string;
  mesure?: MesureAttendu;
}

/** Un niveau (chapitre) de la formation, regroupant des leçons. */
export interface Niveau {
  numero: number;
  titre?: string;
  /** Ce qu'il faut maîtriser pour valider le niveau, quand on le connaît. */
  attendus?: Attendu[];
  /** Niveau dont le contenu n'est pas encore transcrit. */
  placeholder?: boolean;
  lessons: Lesson[];
}
