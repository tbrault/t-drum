import type { Attendu, Lesson, Niveau } from "./types";

/**
 * Niveau 13 — transcrit depuis les consignes de la formation (Académie Puchol).
 * Les leçons sont numérotées de façon continue ; le volume (2, 3 ou 4) est une
 * propriété de chaque leçon.
 */
const lessons: Lesson[] = [
  {
    id: "13-1",
    titre: "Caisse claire : coups répétés, frisé, roulement",
    niveau: 13,
    numero: 1,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 68.",
      echauffement: "Le 1er exercice constitue un échauffement de 1er ordre !",
      objectifs:
        "Développement de la technique en coups en répétition (coups de la même main), en frisé et en roulé et travail du roulement en nuances.",
      tempoCible: { min: 60, max: 180 },
      notes:
        "- 3 paliers de vitesse pour les coups en répétition : 60/100/140 BPM puis 60/120/180 BPM\n- Pour le frisé et le roulé : de 40 à 80 BPM\n- Pour le roulement en nuances de 30 à 60 BPM puis de 40 à 80 BPM\n\nPage de référence pour bien s'échauffer et développer puis entretenir sa technique de caisse claire.",
    },
  },
  {
    id: "13-2",
    titre: "Coordination : crash + grosse caisse en doubles",
    niveau: 13,
    numero: 2,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 page 72.",
      echauffement: "Voir directement la leçon.",
      objectifs:
        "Pour tes prochains breaks, savoir coordonner la grosse caisse avec des cymbales crash dans un débit de doubles croches à la caisse claire.",
      tempoCible: { min: 30, max: 80 },
      notes:
        "Bien insister sur les tempo lents afin de bien synchroniser mains et pieds !",
    },
  },
  {
    id: "13-3",
    titre: "Breaks jazz : les 4/4, triolets et toms (p. 58)",
    niveau: 13,
    numero: 3,
    volume: 4,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 4 page 58.",
      echauffement:
        "Déchiffrer directement mesure par mesure puis 2 mesures par 2 mesures puis ligne complète, chaque intervention de 4 mesures (les 4/4 !)",
      objectifs:
        "Développer le sens du jeu ternaire (Jazz) en découvrant des 4/4 plus difficiles.",
      tempoCible: { min: 40, max: 120 },
      notes:
        "A tempo lento, tu peux compter le temps puis tu peux compter les mesures.",
    },
  },
  {
    id: "13-4",
    titre: "Breaks jazz : les 4/4, syncopes et crash (p. 59)",
    niveau: 13,
    numero: 4,
    volume: 4,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 4 page 59.",
      echauffement:
        "Déchiffrer directement mesure par mesure puis 2 mesures par 2 mesures puis ligne complète, chaque intervention de 4 mesures (les 4/4 !)",
      objectifs:
        "Développer et approfondir le sens du jeu ternaire (Jazz) en découvrant des 4/4 plus difficiles.",
      tempoCible: { min: 40, max: 120 },
      notes:
        "A tempo lento, tu peux compter le temps puis tu peux compter les mesures.",
    },
  },
  {
    id: "13-5",
    titre: "Thème A : changements de mesure (4/4, 2/4, 3/4)",
    niveau: 13,
    numero: 5,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 Thème A de la page 189.",
      echauffement:
        "Déchiffrer directement ce thème, en comptant franchement à haute voix, au moins dans les premiers tempo !",
      objectifs: "Savoir lire et jouer avec des changements de mesures.",
      tempoCible: { min: 40, max: 100 },
      notes:
        "A tempo lento, tu peux compter le temps et le “et” puis à partir de 60, environ, tu peux compter seulement les temps.",
    },
  },
  {
    id: "13-6",
    titre: "Binaire 31 pop/rock : charleston à contretemps",
    niveau: 13,
    numero: 6,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 page 73.",
      echauffement: "Déchiffrage directement des breaks à environ 30 BPM",
      objectifs: "Progresser en rythmes et breaks dans l'esprit Pop/Rock !",
      tempoCible: { min: 30, max: 60 },
      notes:
        "Déchiffre bien chacun des breaks avant de voir chaque cycle de 4 mesures et jouer ensuite le binaire 31 en entier.",
    },
  },
  {
    id: "13-7",
    titre: "Thème jazz big band : lecture sur chabada (1/2)",
    niveau: 13,
    numero: 7,
    volume: 4,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 4 pages 60 et 61.",
      echauffement:
        "Faire “tourner” le chabada en comptant aisément les temps à haute voix !",
      objectifs: "Découvrir le jeu spécifique du batteur de Big Band !",
      tempoCible: { min: 60, max: 120 },
      notes:
        "Bien insister sur les exercices préparatoires, et surtout bien compter les temps car il s'agit, avant tout, d'un travail de lecture !",
    },
  },
  {
    id: "13-8",
    titre: "Thème B : changements de mesure (3/4, 2/4)",
    niveau: 13,
    numero: 8,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 Thème B de la page 189.",
      echauffement:
        "Déchiffrer directement ce thème, en comptant franchement à haute voix, au moins dans les premiers tempo !",
      objectifs: "Savoir lire et jouer avec des changements de mesures.",
      tempoCible: { min: 40, max: 100 },
      notes:
        "A tempo lento, tu peux compter le temps et le “et” puis à partir de 60, environ, tu peux compter seulement les temps.",
    },
  },
  {
    id: "13-9",
    titre: "Thème : lecture syncopée en 2/4",
    niveau: 13,
    numero: 9,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 164.",
      echauffement:
        "Déchiffrer directement ce thème, en comptant franchement à haute voix, au moins dans les premiers tempo !",
      objectifs: "Savoir lire et jouer le solfège syncopé.",
      tempoCible: { min: 40, max: 120 },
      notes:
        "- En binaire : de 40 à 120 BPM\n- En ternaire : de 60 à 120 BPM\n\nPour la lecture binaire, à tempo lento, tu peux compter le temps et le “et” puis à partir de 60, environ, tu peux compter seulement les temps.\nEn ternaire tu peux à tempo lento, compter la division du temps (1/2/3 pour chacun des temps) et plus vite ne compter que le temps !",
    },
  },
  {
    id: "13-10",
    titre: "Coordination : crash sans remplissage",
    niveau: 13,
    numero: 10,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 page 74.",
      echauffement: "Voir directement la leçon.",
      objectifs:
        "Pour tes prochains breaks, savoir coordonner la grosse caisse avec des cymbales crash sans remplissage.",
      tempoCible: { min: 30, max: 80 },
      notes:
        "Bien insister sur le compte du temps et du “et” pour une rigoureuse mise en place !\nEt bien insister aussi, sur les tempo lents afin de bien synchroniser mains et pieds !",
    },
  },
  {
    id: "13-11",
    titre: "Thème jazz big band : lecture sur chabada (2/2)",
    niveau: 13,
    numero: 11,
    volume: 4,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 4 pages 60 et 61.",
      echauffement:
        "Faire “tourner” le chabada en comptant aisément les temps à haute voix !",
      objectifs: "Découvrir le jeu spécifique du batteur de Big Band !",
      tempoCible: { min: 60, max: 120 },
      notes:
        "Bien insister sur les exercices préparatoires, et surtout bien compter les temps car il s'agit, avant tout, d'un travail de lecture !",
    },
  },
  {
    id: "13-12",
    titre: "Thème : lecture syncopée en 4/4 ou 2/2 (p. 166)",
    niveau: 13,
    numero: 12,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 166.",
      echauffement:
        "Déchiffrer directement ce thème, en comptant franchement à haute voix, au moins dans les premiers tempo !",
      objectifs:
        "Savoir lire et jouer le solfège syncopé, en binaire et en ternaire.",
      tempoCible: { min: 40, max: 120 },
      notes:
        "- En binaire : de 40 à 120 BPM\n- En ternaire : de 60 à 120 BPM\n\nPour la lecture binaire, à tempo lento, tu peux compter le temps et le “et” puis à partir de 60, environ, tu peux compter seulement les temps.\nEn ternaire tu peux à tempo lento, compter la division du temps (1/2/3 pour chacun des temps) et au plus vite ne compter plus que le temps !",
    },
  },
  {
    id: "13-13",
    titre: "Thème : lecture syncopée en 4/4 ou 2/2 (p. 167)",
    niveau: 13,
    numero: 13,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 page 167.",
      echauffement:
        "Déchiffrer directement ce thème, en comptant franchement à haute voix, au moins dans les premiers tempo !",
      objectifs:
        "Savoir lire et jouer le solfège syncopé, en binaire et en ternaire.",
      tempoCible: { min: 40, max: 120 },
      notes:
        "- En binaire : de 40 à 120 BPM\n- En ternaire : de 60 à 120 BPM\n\nPour la lecture binaire, à tempo lento, tu peux compter le temps et le “et” puis à partir de 60, environ, tu peux compter seulement les temps.\nEn ternaire tu peux à tempo lento, compter la division du temps (1/2/3 pour chacun des temps) et au plus vite ne compter plus que le temps !",
    },
  },
  {
    id: "13-14",
    titre: "Thème A : remplissage en moulin, nuance piano",
    niveau: 13,
    numero: 14,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 2 pages 72, 73A.",
      echauffement:
        "Voir directement les exercices préparatoires de la page 72.",
      objectifs:
        "Savoir interpréter un thème rythmique en appliquant la leçon p.72, remplissage en doubles-croches doigté moulin, nuance piano.",
      tempoCible: { min: 40, max: 100 },
      notes: "Bien déchiffrer lentement, et accélérer progressivement.",
    },
  },
  {
    id: "13-15",
    titre: "Binaire 32 pop/rock : charleston en doubles",
    niveau: 13,
    numero: 15,
    volume: 3,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 3 page 75.",
      echauffement: "Déchiffrage directement des breaks à environ 30 BPM.",
      objectifs:
        "Progresser en rythmes et breaks dans l'esprit Pop/Rock ! C'est le binaire représentatif du niveau, donc bien redoubler d'effort pour pousser ses limites, se l'approprier, en quelque sorte !",
      tempoCible: { min: 30, max: 60 },
      notes:
        "Déchiffre bien chacun des breaks avant de voir chaque cycle de 4 mesures et jouer ensuite le binaire 32 en entier.",
    },
  },
  {
    id: "13-16",
    titre: "Thème jazz big band : p. 63 à la caisse claire",
    niveau: 13,
    numero: 16,
    volume: 4,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 4 pages 63.",
      echauffement:
        "Faire “tourner” le chabada en comptant aisément les temps à haute voix !",
      objectifs:
        "Découvrir le jeu spécifique du batteur de Big Band, ici en jouant ternaire du solfège syncopé !",
      tempoCible: { min: 60, max: 120 },
      notes:
        "Bien insister sur les exercices préparatoires, et surtout bien compter les temps car il s'agit, avant tout, d'un travail de lecture syncopée !",
    },
  },
  {
    id: "13-17",
    titre: "Marche brésilienne : accents et roulés en 2/4",
    niveau: 13,
    numero: 17,
    volume: 2,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Pages Annexe.",
      echauffement: "4 coups de chaque main.",
      objectifs:
        "Développement de la technique caisse claire en interprétant une marche dans le style Brésilien !",
      tempoCible: { min: 40, max: 100 },
      notes:
        "Bien déchiffrer lentement, mémoriser et accélérer progressivement.",
    },
  },
  {
    id: "13-18",
    titre: "Thème jazz big band : durées de notes (p. 62-63)",
    niveau: 13,
    numero: 18,
    volume: 4,
    hasVideo: true,
    hasBT: false,
    consignes: {
      partitions: "Volume 4 pages 62 et 63.",
      echauffement:
        "Faire “tourner” le chabada en comptant aisément les temps à haute voix et bien insister sur les exercices préparatoires de la page 62 !",
      objectifs:
        "Découvrir le jeu spécifique du batteur de Big Band, ici en jouant ternaire le solfège syncopé et surtout en respectant les durées de notes !",
      tempoCible: { min: 60, max: 120 },
      notes:
        "Bien insister sur les exercices préparatoires, et surtout bien compter les temps car il s'agit, avant tout, d'un travail de lecture syncopée !",
    },
  },
];

/** Récapitulatif de fin de niveau de la formation (capture « Recap »). */
const attendus: Attendu[] = [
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
    id: "marche-bresil",
    texte: "Tu connais par cœur la marche dans le style Brésilien.",
    mesure: {
      type: "morceau",
      nom: "Marche Brésil",
      source: "annexes",
      pages: [3],
    },
  },
  {
    id: "binaire-32",
    texte:
      "Tu connais par cœur le Binaire 32 du Volume 3 p.75 et interprété à 60 BPM minimum.",
    mesure: {
      type: "morceau",
      nom: "Binaire 32",
      bpm: 60,
      source: "volume-3",
      pages: [75],
    },
  },
  {
    id: "valeur-de-notes",
    texte:
      "Tu joues, en valeur de notes, au moins 3 lignes, du Volume 4 p.63 et interprété à 80 BPM minimum.",
  },
];

export const niveau13: Niveau = {
  numero: 13,
  titre: "Lecture syncopée · crash et pop/rock · jazz big band",
  attendus,
  lessons,
};
