import type { Attendu, Lesson, Niveau } from "./types";

/**
 * Niveau 21 — transcrit depuis les consignes de la formation (Académie Puchol).
 * Les leçons sont numérotées de façon continue ; le volume (2, 3 ou 4) est une
 * propriété de chaque leçon.
 */
const lessons: Lesson[] = [
  {
    id: "21-1",
    titre: "Thème : 3/4 syncopé, coups simples et ostinato",
    niveau: 21,
    numero: 1,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 165.",
      echauffement:
        "Lire directement en coup simple, sans remplissage en comptant à haute voix et en jouant l'ostinato aux pieds.",
      objectifs:
        "Tu vas développer ta technique de caisse claire en interprétant un thème syncopé en 3 temps, tout en développant la coordination avec les pieds.",
      tempoCible: { min: 40, max: 180 },
      notes:
        "Bien jouer fort les pieds, à tempo lento, pour bien synchroniser tes sons à tempo rapide.",
    },
  },
  {
    id: "21-2",
    titre: "Thème : 3/4 syncopé en ternaire, mains et pieds",
    niveau: 21,
    numero: 2,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 165.",
      echauffement:
        "Bien suivre les exercices préparatoires afin de bien synchroniser mains et pieds.",
      objectifs:
        "Tu vas développer ta technique de caisse claire en interprétant, ternaire, un thème syncopé en 3 temps, tout en développant la coordination et la synchronisation mains et pieds.",
      tempoCible: { min: 40, max: 120 },
      notes:
        "Bien jouer fort les pieds, à tempo lento, pour bien synchroniser tes sons à tempo rapide.",
    },
  },
  {
    id: "21-3",
    titre: "Indépendance : rythmes en 7/8, 5 versions (1/2)",
    niveau: 21,
    numero: 3,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 pages 132 et 133.",
      echauffement:
        "Découvrir l'exemple détaillé de chaque version de la page 132 avant de l'appliquer p.133, et à tempo lento.",
      objectifs:
        "Développer l'indépendance, ici en ⅞, mais surtout, savoir varier et ainsi enrichir son jeu, en jouant des battements différents.",
      tempoCible: { min: 40, max: 100 },
      notes:
        "Déchiffre impérativement en comptant pour bien maîtriser la mesure.",
    },
  },
  {
    id: "21-4",
    titre: "Indépendance jazz : charleston au pied, chabada",
    niveau: 21,
    numero: 4,
    volume: 4,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 4 page 92.",
      echauffement:
        "Voir directement les exercices de la page, en alternant une mesure de chabada et l'exercice.",
      objectifs:
        "Voir des phrases clés en indépendance ternaire, avec la pédale de charleston tout en gardant le chabada. Il s'agit, ici, de tendre vers l'étude du Jazz moderne où les éléments de l'instrument n'ont plus forcément une fonction propre.",
      tempoCible: { min: 60, max: 160 },
      notes: "Chaque exercice est à alterner avec une mesure de chabada.",
    },
  },
  {
    id: "21-5",
    titre: "Thème : 4/4 syncopé, remplissage croches frisé",
    niveau: 21,
    numero: 5,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 167.",
      echauffement:
        "Lire directement ce thème, remplissage de croches, doigté frisé, nuances piano, en comptant à haute voix et en jouant l'ostinato aux pieds.",
      objectifs:
        "Tu vas développer ta technique de caisse claire en interprétant un thème syncopé en 4 temps, tout en développant la coordination avec les pieds.",
      tempoCible: { min: 60, max: 240 },
      notes:
        "Bien jouer fort les pieds, à tempo lento, pour bien synchroniser tes sons à tempo rapide.",
    },
  },
  {
    id: "21-6",
    titre: "Indépendance : rythmes en 7/8, 5 versions (2/2)",
    niveau: 21,
    numero: 6,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 pages 132 et 133.",
      echauffement:
        "Découvrir l'exemple détaillé de chaque version de la page 132 avant de l'appliquer p.133, et à tempo lento.",
      objectifs:
        "Développer l'indépendance, ici en ⅞, mais surtout, savoir varier et ainsi enrichir son jeu, en jouant des battements différents.",
      tempoCible: { min: 40, max: 100 },
      notes:
        "Déchiffre impérativement en comptant pour bien maîtriser la mesure.",
    },
  },
  {
    id: "21-7",
    titre: "Thème : 4/4 ternaire, triolets frisé puis roulé",
    niveau: 21,
    numero: 7,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 167.",
      echauffement:
        "Lire directement ce thème, remplissage de triolets de croches, doigté frisé, nuances piano, en comptant à haute voix et en jouant la charleston au pied sur les 2ème et 4ème temps, puis en remplissage de triolets roulés.",
      objectifs:
        "Tu vas développer ta technique de caisse claire en interprétant un thème syncopé en ternaire et en 4 temps, tout en développant la coordination avec les pieds.",
      tempoCible: { min: 60, max: 140 },
      notes:
        "Toujours bien insister à jouer le remplissage en frisé le plus piano possible et insister à jouer forte en roulé, à tempo lento.",
    },
  },
  {
    id: "21-8",
    titre: "Thème afro-ternaire : cymbale et notes fantômes",
    niveau: 21,
    numero: 8,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Page annexe.",
      echauffement: "Bien suivre les exercices préparatoires.",
      objectifs:
        "Interprétation d'un thème rythmique dans le style Afro-Ternaire tout en finesse. Lecture cymbale main forte et remplissage notes fantômes à la caisse claire avec la main inverse, sans oublier un ostinato aux pieds.",
      tempoCible: { min: 40, max: 120 },
      notes: "Bien voir mesure par mesure puis ligne par ligne.",
    },
  },
  {
    id: "21-9",
    titre: "Thème afro-ternaire : dôme de cymbale et toms",
    niveau: 21,
    numero: 9,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Page annexe.",
      echauffement: "Bien suivre les exercices préparatoires.",
      objectifs:
        "Interprétation d'un thème rythmique dans le style Afro-Ternaire tout en puissance. Lecture dôme de la cymbale main forte et remplissage aux toms avec la main inverse, sans oublier un ostinato aux pieds.",
      tempoCible: { min: 40, max: 120 },
      notes: "Bien voir mesure par mesure puis ligne par ligne.",
    },
  },
  {
    id: "21-10",
    titre: "Indépendance : rythmes en 9/8, 5 versions",
    niveau: 21,
    numero: 10,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 page 136.",
      echauffement: "Déchiffre à tempo lento chacun des rythmes de la page.",
      objectifs:
        "Développer l'indépendance, ici en 9/8 binaire, mais surtout, savoir varier et ainsi enrichir son jeu, en jouant des battements différents comme proposé dans la page 132.",
      tempoCible: { min: 40, max: 100 },
      notes:
        "Déchiffre impérativement en comptant pour bien maîtriser la mesure.",
    },
  },
  {
    id: "21-11",
    titre: "Thème : débit binaire et triolets de noires",
    niveau: 21,
    numero: 11,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Page annexe.",
      echauffement: "Voir directement la leçon.",
      objectifs:
        "Mélange de débit binaire ternaire avec l'emploi des triolets de noires",
      tempoCible: { min: 60, max: 120 },
      notes: "Bien voir mesure par mesure puis ligne par ligne.",
    },
  },
  {
    id: "21-12",
    titre: "Thème : doubles croches en 2/4, frisé puis roulé",
    niveau: 21,
    numero: 12,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 174.",
      echauffement: "Voir l'explication des 2 interprétations, à tempo lento.",
      objectifs:
        "Tu vas développer ta technique de caisse claire en interprétant un thème écrit dans un débit de doubles croches, avec un remplissage de doubles croches, doigté frisé, nuances piano, puis avec un remplissage de doubles croches roulées, en comptant à haute voix, à tempo lento, et en jouant des noires à la grosse caisse.",
      tempoCible: { min: 40, max: 120 },
      notes:
        "Toujours bien insister, à tempo lento, à jouer le remplissage en frisé le plus piano possible et à jouer forte en roulé.",
    },
  },
  {
    id: "21-13",
    titre: "Indépendance : rythmes en 11/8, 5 versions",
    niveau: 21,
    numero: 13,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 page 138.",
      echauffement: "Déchiffre à tempo lento chacun des rythmes de la page.",
      objectifs:
        "Développer l'indépendance, ici en 11/8 binaire, mais surtout, savoir varier et ainsi enrichir son jeu, en jouant des battements différents comme proposé dans la page 132.",
      tempoCible: { min: 40, max: 100 },
      notes:
        "Déchiffre impérativement en comptant pour bien maîtriser la mesure.",
    },
  },
  {
    id: "21-14",
    titre: "Thème : croches en 6/8, frisé puis roulé",
    niveau: 21,
    numero: 14,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 175.",
      echauffement: "Voir l'explication des 2 interprétations, à tempo lento.",
      objectifs:
        "Tu vas développer ta technique de caisse claire en interprétant un thème écrit en 6/8 dans un débit de croches, avec un remplissage de croches, doigté frisé, nuances piano, puis avec un remplissage de croches roulées, en comptant à haute voix, à tempo lento, et en jouant des noires, au pied, à la charleston.",
      tempoCible: { min: 40, max: 120 },
      notes:
        "Toujours bien insister, à tempo lento, à jouer le remplissage en frisé le plus piano possible et à jouer forte en roulé.",
    },
  },
  {
    id: "21-15",
    titre: "Marche Ra d'ac : les 3 dianes, quintolets",
    niveau: 21,
    numero: 15,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 171.",
      echauffement:
        "Jouer, à tempo lento, le mélange de débit frisé/roulé en quintolets de doubles croches, et quintolets de doubles croches roulées.",
      objectifs:
        "Développement et affirmation de ta technique de caisse claire, avec notamment le changement de débit triolets/quintolets et un beau travail de nuances.",
      tempoCible: { min: 40, max: 76 },
      notes:
        "Cette marche, avec le final des rigodon, constitue l'étude représentative du niveau, et donc, est à apprendre par cœur.",
    },
  },
  {
    id: "21-16",
    titre: "Binaire 55 : solo de Tony Williams (1/3)",
    niveau: 21,
    numero: 16,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 page 140.",
      echauffement:
        "Voir directement le déchiffrage de la première page de ce magnifique solo de batterie.",
      objectifs:
        "Nous allons, ici, rendre hommage à Tony Williams qui incarne les racines de la modernité.",
      tempoCible: { min: 30, max: 110 },
      notes:
        "Déchiffre bien chacune des mesures, avant de voir des cycles de plusieurs mesures. Pièce représentative du niveau à apprendre par coeur !",
    },
  },
  {
    id: "21-17",
    titre: "Marche Ra d'ac : final, sextolets et septolets",
    niveau: 21,
    numero: 17,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 173.",
      echauffement:
        "Voir directement, à tempo lento, le mélange de débit frisé/roulé en septolets. puis le mélange sextolets/septolets, puis la 1ère mesure en boucle, en démarrant lentement avant d'accélérer et d'entendre le débit en sept.",
      objectifs:
        "Développement et affirmation de ta technique de caisse claire, avec notamment le changement de débit sextolets/septolets.",
      tempoCible: { min: 40, max: 60 },
      notes:
        "Cette marche, avec les 3 dianes, constitue l'étude représentative du niveau, et donc, est à apprendre par cœur.",
    },
  },
  {
    id: "21-18",
    titre: "Binaire 55 : solo de Tony Williams (2/3)",
    niveau: 21,
    numero: 18,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 page 141.",
      echauffement:
        "Voir directement le déchiffrage de la deuxième page de ce magnifique solo de batterie.",
      objectifs:
        "Nous allons, ici, rendre hommage à Tony Williams qui incarne les racines de la modernité.",
      tempoCible: { min: 30, max: 110 },
      notes:
        "Déchiffre bien chacune des mesures, avant de voir des cycles de plusieurs mesures. Pièce représentative du niveau à apprendre par coeur !",
    },
  },
  {
    id: "21-19",
    titre: "Binaire 55 : solo de Tony Williams (3/3)",
    niveau: 21,
    numero: 19,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 page 141.",
      echauffement:
        "Voir directement le déchiffrage de la deuxième page de ce magnifique solo de batterie.",
      objectifs:
        "Nous allons, ici, rendre hommage à Tony Williams qui incarne les racines de la modernité.",
      tempoCible: { min: 30, max: 110 },
      notes:
        "Déchiffre bien chacune des mesures, avant de voir des cycles de plusieurs mesures. Pièce représentative du niveau à apprendre par coeur !",
    },
  },
];

/** Récapitulatif de fin de niveau de la formation (capture « Recap »). */
const attendus: Attendu[] = [
  {
    id: "lecons",
    texte: "Tu as noté toutes les leçons de ce niveau comme étant terminées.",
    mesure: { type: "lecons" },
  },
  {
    id: "conseils",
    texte: "Tu t'appliques, toujours, à bien suivre nos conseils.",
  },
  {
    id: "placement",
    texte: "Tu te places correctement derrière ton pad ou ta batterie.",
  },
  {
    id: "dechiffrage",
    texte: "Tu déchiffres lentement, et accélères progressivement.",
  },
  {
    id: "compter",
    texte: "Tu sais compter, à haute voix, au moins avec les tempo lents.",
  },
  {
    id: "binaire-55",
    texte: "Tu connais par cœur le binaire 55 du volume 3 pages 140/141.",
    mesure: {
      type: "morceau",
      nom: "Binaire 55",
      source: "volume-3",
      pages: [140, 141],
    },
  },
  {
    id: "afro-ternaire",
    texte:
      "Tu connais par cœur l'interprétation Afro-Ternaire avec remplissage toms.",
  },
  {
    id: "dianes-final",
    texte: "Tu connais par cœur les 3 dianes et le final des Rigodon.",
  },
];

export const niveau21: Niveau = {
  numero: 21,
  titre: "Thèmes syncopés, Ra d'ac · 7/8, 9/8, 11/8 · charleston au pied",
  attendus,
  lessons,
};
