import * as Tone from "tone";
import { arreter as arreterAccompagnement } from "./accompagnement";
import {
  cadreDe,
  type Frappe,
  frappeDe,
  type Groove,
  INSTRUMENTS,
  type Instrument,
  mesureJouee,
  mesuresJouees,
} from "./groove";

/**
 * Batterie du créateur de rythmes : joue une grille en boucle, avec de vrais
 * sons enregistrés (public/sons/batterie/, préparés par
 * scripts/telecharger-sons.py). Elle partage l'horloge de l'accompagnement :
 * l'un arrête l'autre.
 */

type Son =
  | "grosse-caisse"
  | "caisse-claire"
  | "caisse-claire-douce"
  | "charley"
  | "charley-ouverte"
  | "charley-pied"
  | "ride"
  | "crash"
  | "tom-1"
  | "tom-2"
  | "tom-basse";

/** Son et volume de chaque instrument, réglés pour un mélange équilibré. */
const SONS: Record<Instrument, { son: Son; volume: number }> = {
  crash: { son: "crash", volume: 0.6 },
  ride: { son: "ride", volume: 0.5 },
  charley: { son: "charley", volume: 0.5 },
  tom1: { son: "tom-1", volume: 0.85 },
  tom2: { son: "tom-2", volume: 0.85 },
  caisse: { son: "caisse-claire", volume: 0.9 },
  tomBasse: { son: "tom-basse", volume: 0.9 },
  grosseCaisse: { son: "grosse-caisse", volume: 1 },
  charleyPied: { son: "charley-pied", volume: 0.5 },
};

const NOMS: Son[] = [
  "grosse-caisse",
  "caisse-claire",
  "caisse-claire-douce",
  "charley",
  "charley-ouverte",
  "charley-pied",
  "ride",
  "crash",
  "tom-1",
  "tom-2",
  "tom-basse",
];

let sons: Tone.ToneAudioBuffers | null = null;
let chargement: Promise<void> | null = null;
/** Charley ouverte en train de sonner : une charley fermée la coupe. */
let ouverte: Tone.ToneBufferSource | null = null;
let repetition: number | null = null;

/** Charge les sons une seule fois. */
function charger(): Promise<void> {
  chargement ??= new Promise((pret) => {
    sons = new Tone.ToneAudioBuffers({
      urls: Object.fromEntries(NOMS.map((n) => [n, `${n}.flac`])),
      baseUrl: "/sons/batterie/",
      onload: () => pret(),
    });
  });
  return chargement;
}

function frapper(instrument: Instrument, frappe: Frappe, quand: number) {
  if (!sons || frappe === "-") return;
  const reglage = SONS[instrument];
  let son = reglage.son;
  let force = frappe === "X" ? 1 : 0.62;
  if (frappe === "g") {
    son = "caisse-claire-douce";
    force = 0.4;
  } else if (frappe === "o") {
    son = "charley-ouverte";
    force = 0.8;
  }
  const charley = instrument === "charley" || instrument === "charleyPied";
  if (charley && ouverte) {
    ouverte.stop(quand);
    ouverte = null;
  }
  const source = new Tone.ToneBufferSource({
    url: sons.get(son),
    fadeOut: 0.04,
  }).toDestination();
  source.start(quand, 0, undefined, reglage.volume * force);
  if (frappe === "o") ouverte = source;
}

/** Fait entendre une frappe tout de suite (au clic dans la grille). */
export async function ecouter(instrument: Instrument, frappe: Frappe) {
  await Tone.start();
  await charger();
  frapper(instrument, frappe, Tone.now());
}

/**
 * Joue le rythme en boucle : chaque mesure autant de fois que demandé, puis
 * retour au début. `lire` rend le rythme du moment : une note posée pendant
 * l'écoute s'entend au tour suivant. `surPas` suit la lecture (mesure écrite,
 * pas et tour de répétition en cours). La lecture part de la mesure écrite
 * `depart`. À relancer si la mesure ou le découpage change.
 */
export async function jouer(
  lire: () => Groove,
  surPas: (mesure: number, pas: number, tour: number) => void,
  depart = 0,
): Promise<void> {
  await Tone.start();
  await charger();
  arreterAccompagnement();
  arreter();
  const transport = Tone.getTransport();
  const groove0 = lire();
  const c0 = cadreDe(groove0);
  const ticksParPas = transport.PPQ / c0.pasParTemps;
  // Pas déjà « joués » au lancement : ceux des mesures d'avant le départ.
  const avance =
    c0.pas *
    mesuresJouees({ ...groove0, mesures: groove0.mesures.slice(0, depart) });
  transport.swing = 0;
  transport.bpm.value = groove0.bpm;
  Tone.getDestination().volume.value = 0;
  repetition = transport.scheduleRepeat(
    (time) => {
      const groove = lire();
      const c = cadreDe(groove);
      const rang =
        avance + Math.round(transport.getTicksAtTime(time) / ticksParPas);
      const position = rang % (c.pas * mesuresJouees(groove));
      const { mesure, tour } = mesureJouee(
        groove,
        Math.floor(position / c.pas),
      );
      const pas = position % c.pas;
      for (const { id } of INSTRUMENTS) {
        frapper(id, frappeDe(groove.mesures[mesure], id, pas), time);
      }
      // Minuteur plutôt que Tone.getDraw() : celui-ci attend une image
      // affichée, ce qui n'arrive pas si la fenêtre est cachée.
      const delai = Math.max(0, (time - Tone.now()) * 1000);
      setTimeout(() => {
        if (repetition !== null) surPas(mesure, pas, tour);
      }, delai);
    },
    `${ticksParPas}i`,
    0,
  );
  transport.start("+0.05");
}

/** Change le tempo pendant l'écoute. */
export function reglerTempo(bpm: number): void {
  if (repetition !== null) Tone.getTransport().bpm.rampTo(bpm, 0.1);
}

export function arreter(): void {
  if (repetition === null) return;
  const transport = Tone.getTransport();
  transport.stop();
  transport.clear(repetition);
  repetition = null;
  transport.position = 0;
  ouverte?.stop();
  ouverte = null;
}
