/**
 * Rythme écrit à la main dans le créateur : une grille, un instrument par
 * ligne et un pas par colonne. La partition et le son en sont déduits.
 */

/** Instruments de la grille, du haut vers le bas. */
export const INSTRUMENTS = [
  { id: "crash", nom: "Crash" },
  { id: "ride", nom: "Ride" },
  { id: "charley", nom: "Charley" },
  { id: "tom1", nom: "Tom 1" },
  { id: "tom2", nom: "Tom 2" },
  { id: "caisse", nom: "Caisse claire" },
  { id: "tomBasse", nom: "Tom basse" },
  { id: "grosseCaisse", nom: "Grosse caisse" },
  { id: "charleyPied", nom: "Charley au pied" },
] as const;

export type Instrument = (typeof INSTRUMENTS)[number]["id"];

/**
 * Ce qui est posé sur un pas : rien, une note, un accent, une note fantôme
 * (caisse claire) ou une charley ouverte.
 */
export type Frappe = "-" | "x" | "X" | "g" | "o";

export type Signature = "2/4" | "3/4" | "4/4" | "5/4" | "6/8" | "9/8" | "12/8";
export type Decoupage = "croches" | "doubles" | "triolets" | "sextolets";

/** Une mesure : par instrument, une lettre par pas (absent = ligne vide). */
export type Mesure = Partial<Record<Instrument, string>>;

export interface Groove {
  id: string;
  nom: string;
  /** Tempo d'écoute, au temps (noire, ou noire pointée en x/8). */
  bpm: number;
  signature: Signature;
  decoupage: Decoupage;
  /** Les mesures écrites, dans l'ordre où elles se jouent. */
  mesures: Mesure[];
  /** Nombre de fois où chaque mesure se joue d'affilée (absent = une fois). */
  fois?: number[];
  /**
   * Nom de la partie du morceau qui commence à chaque mesure (« Intro »,
   * « Refrain »…) ; vide ou absent quand la mesure ne commence rien.
   */
  sections?: string[];
}

export const SIGNATURES: Signature[] = [
  "2/4",
  "3/4",
  "4/4",
  "5/4",
  "6/8",
  "9/8",
  "12/8",
];

export const DECOUPAGES: { id: Decoupage; nom: string }[] = [
  { id: "croches", nom: "Croches" },
  { id: "doubles", nom: "Doubles croches" },
  { id: "triolets", nom: "Triolets" },
  { id: "sextolets", nom: "Sextolets" },
];

/** Nombre maximal de mesures écrites, et de répétitions d'une mesure. */
export const MESURES_MAX = 400;
/** Au-delà, un morceau composé d'après un style allonge ses phrases. */
const MESURES_COMPOSEES = 32;
export const FOIS_MAX = 99;
export const BPM_MIN = 30;
export const BPM_MAX = 240;

const PAS_BINAIRE: Record<Decoupage, number> = {
  croches: 2,
  doubles: 4,
  triolets: 3,
  sextolets: 6,
};

/** Vrai pour une mesure en x/8, où le temps est une noire pointée. */
export const estTernaire = (signature: Signature) => signature.endsWith("/8");

/** Découpages possibles : en x/8, le temps se divise déjà en trois. */
export function decoupagesPour(signature: Signature) {
  return estTernaire(signature) ? DECOUPAGES.slice(0, 2) : DECOUPAGES;
}

export interface Cadre {
  /** Nombre de temps de la mesure. */
  temps: number;
  ternaire: boolean;
  pasParTemps: number;
  /** Nombre de pas de la mesure. */
  pas: number;
}

export function cadre(signature: Signature, decoupage: Decoupage): Cadre {
  const ternaire = estTernaire(signature);
  const chiffre = Number(signature.split("/")[0]);
  const temps = ternaire ? chiffre / 3 : chiffre;
  const pasParTemps = ternaire
    ? decoupage === "doubles"
      ? 6
      : 3
    : PAS_BINAIRE[decoupage];
  return { temps, ternaire, pasParTemps, pas: temps * pasParTemps };
}

export const cadreDe = (g: Pick<Groove, "signature" | "decoupage">) =>
  cadre(g.signature, g.decoupage);

/** Nombre de fois où une mesure se joue d'affilée. */
export const foisDe = (g: Pick<Groove, "fois">, mesure: number) =>
  g.fois?.[mesure] ?? 1;

/** Nom de la partie qui commence à cette mesure (vide s'il n'y en a pas). */
export const sectionDe = (g: Pick<Groove, "sections">, mesure: number) =>
  g.sections?.[mesure] ?? "";

/** Nombre de mesures jouées, répétitions comprises. */
export const mesuresJouees = (g: Pick<Groove, "mesures" | "fois">) =>
  g.mesures.reduce((total, _, i) => total + foisDe(g, i), 0);

/** Durée du morceau joué une fois en entier, en secondes. */
export const dureeSecondes = (g: Groove) =>
  (mesuresJouees(g) * cadreDe(g).temps * 60) / g.bpm;

/**
 * Mesure écrite et tour de répétition (à partir de 1) d'une mesure jouée,
 * comptée depuis le début du morceau.
 */
export function mesureJouee(g: Pick<Groove, "mesures" | "fois">, rang: number) {
  let reste = rang;
  for (let mesure = 0; mesure < g.mesures.length; mesure++) {
    const fois = foisDe(g, mesure);
    if (reste < fois) return { mesure, tour: reste + 1 };
    reste -= fois;
  }
  return { mesure: 0, tour: 1 };
}

export function frappeDe(mesure: Mesure, instrument: Instrument, pas: number) {
  return (mesure[instrument]?.[pas] ?? "-") as Frappe;
}

/** Frappes possibles d'un instrument, dans l'ordre des clics. */
export function suiteDe(instrument: Instrument): Frappe[] {
  if (instrument === "charleyPied") return ["-", "x"];
  if (instrument === "caisse") return ["-", "x", "X", "g"];
  if (instrument === "charley") return ["-", "x", "X", "o"];
  return ["-", "x", "X"];
}

/** Frappe suivante au clic sur une case. */
export function frappeSuivante(instrument: Instrument, frappe: Frappe): Frappe {
  const suite = suiteDe(instrument);
  return suite[(suite.indexOf(frappe) + 1) % suite.length];
}

/** La mesure avec une frappe changée. */
export function poser(
  mesure: Mesure,
  instrument: Instrument,
  pas: number,
  frappe: Frappe,
  nbPas: number,
): Mesure {
  const ligne = (mesure[instrument] ?? "").padEnd(nbPas, "-").slice(0, nbPas);
  const suivante = ligne.slice(0, pas) + frappe + ligne.slice(pas + 1);
  const reste = { ...mesure };
  if (/^-*$/.test(suivante)) delete reste[instrument];
  else reste[instrument] = suivante;
  return reste;
}

/**
 * Passe un rythme dans une autre mesure ou un autre découpage. Une note reste
 * si son instant existe encore dans la nouvelle grille ; sinon elle disparaît.
 */
export function recadrer(
  groove: Groove,
  signature: Signature,
  decoupage: Decoupage,
): Groove {
  const permis = decoupagesPour(signature).some((d) => d.id === decoupage);
  const suivant = permis ? decoupage : "croches";
  const avant = cadreDe(groove);
  const apres = cadre(signature, suivant);
  const mesures = groove.mesures.map((mesure) => {
    const neuve: Mesure = {};
    for (const [instrument, ligne] of Object.entries(mesure) as [
      Instrument,
      string,
    ][]) {
      const cases = Array<string>(apres.pas).fill("-");
      [...ligne].forEach((frappe, pas) => {
        if (frappe === "-") return;
        const temps = Math.floor(pas / avant.pasParTemps);
        const place =
          ((pas % avant.pasParTemps) * apres.pasParTemps) / avant.pasParTemps;
        if (temps < apres.temps && Number.isInteger(place)) {
          cases[temps * apres.pasParTemps + place] = frappe;
        }
      });
      if (cases.some((c) => c !== "-")) neuve[instrument] = cases.join("");
    }
    return neuve;
  });
  return { ...groove, signature, decoupage: suivant, mesures };
}

/** Nom des colonnes d'un temps, sous la grille. */
export function nomsDesPas(c: Cadre): string[] {
  if (c.pasParTemps === 2) return ["", "&"];
  if (c.pasParTemps === 4) return ["", "e", "&", "a"];
  return Array<string>(c.pasParTemps).fill("·").fill("", 0, 1);
}

/** Texte du tempo : la valeur de note qui porte le temps. */
export const uniteTempo = (signature: Signature) =>
  estTernaire(signature) ? "à la noire pointée" : "à la noire";

/**
 * Style de départ : un rythme d'une mesure, et parfois sa variante, à partir
 * desquels le créateur compose un morceau de la longueur voulue.
 */
export interface Modele {
  nom: string;
  bpm: number;
  signature: Signature;
  decoupage: Decoupage;
  mesure: Mesure;
  /** Seconde version du rythme, jouée une phrase sur deux. */
  variante?: Mesure;
}

export const MODELES: Modele[] = [
  {
    nom: "Rock en croches",
    bpm: 100,
    signature: "4/4",
    decoupage: "croches",
    mesure: {
      charley: "xxxxxxxx",
      caisse: "--x---x-",
      grosseCaisse: "x---x---",
    },
    variante: {
      charley: "xxxxxxxx",
      caisse: "--x---x-",
      grosseCaisse: "x--xx---",
    },
  },
  {
    nom: "Rock en doubles croches",
    bpm: 80,
    signature: "4/4",
    decoupage: "doubles",
    mesure: {
      charley: "xxxxxxxxxxxxxxxx",
      caisse: "----x-------x---",
      grosseCaisse: "x-------x-x-----",
    },
    variante: {
      charley: "xxxxxxxxxxxxxxxx",
      caisse: "----x-------x---",
      grosseCaisse: "x--x----x-x-----",
    },
  },
  {
    nom: "Pop",
    bpm: 110,
    signature: "4/4",
    decoupage: "doubles",
    mesure: {
      charley: "x-x-x-x-x-x-x-x-",
      caisse: "----x-------x---",
      grosseCaisse: "x-----x-x-------",
    },
    variante: {
      charley: "x-x-x-x-x-x-x-x-",
      caisse: "----x-------x---",
      grosseCaisse: "x-----x-x-----x-",
    },
  },
  {
    nom: "Hard rock",
    bpm: 125,
    signature: "4/4",
    decoupage: "doubles",
    mesure: {
      charley: "X-x-X-x-X-x-X-x-",
      caisse: "----X-------X---",
      grosseCaisse: "x-----x-x-x-----",
    },
    variante: {
      charley: "X-x-X-x-X-x-X-x-",
      caisse: "----X-------X---",
      grosseCaisse: "x-x---x-x-x---x-",
    },
  },
  {
    nom: "Metal (double pédale)",
    bpm: 140,
    signature: "4/4",
    decoupage: "doubles",
    mesure: {
      ride: "x---x---x---x---",
      caisse: "----X-------X---",
      grosseCaisse: "xxxxxxxxxxxxxxxx",
    },
    // La même, caisse claire deux fois plus lente.
    variante: {
      ride: "x---x---x---x---",
      caisse: "--------X-------",
      grosseCaisse: "xxxxxxxxxxxxxxxx",
    },
  },
  {
    nom: "Punk",
    bpm: 170,
    signature: "4/4",
    decoupage: "croches",
    mesure: {
      charley: "xxxxxxxx",
      caisse: "--x---x-",
      grosseCaisse: "x--xx--x",
    },
    variante: {
      charley: "xxxxxxxx",
      caisse: "--x---x-",
      grosseCaisse: "xx-xx--x",
    },
  },
  {
    nom: "Disco",
    bpm: 115,
    signature: "4/4",
    decoupage: "doubles",
    mesure: {
      charley: "x-o-x-o-x-o-x-o-",
      caisse: "----x-------x---",
      grosseCaisse: "x---x---x---x---",
    },
  },
  {
    nom: "Funk à notes fantômes",
    bpm: 90,
    signature: "4/4",
    decoupage: "doubles",
    mesure: {
      charley: "x-x-x-x-x-x-x-x-",
      caisse: "--g-X--g-g--X---",
      grosseCaisse: "x--x--x---x-----",
    },
    variante: {
      charley: "x-x-x-x-x-x-x-x-",
      caisse: "----X--g-g--X-g-",
      grosseCaisse: "x-x---x---x--x--",
    },
  },
  {
    nom: "Hip-hop",
    bpm: 88,
    signature: "4/4",
    decoupage: "doubles",
    mesure: {
      charley: "x-x-x-x-x-x-x-x-",
      caisse: "----X-------X---",
      grosseCaisse: "x------x-x------",
    },
    variante: {
      charley: "x-x-x-x-x-x-x-x-",
      caisse: "----X-------X---",
      grosseCaisse: "x-----x--x----x-",
    },
  },
  {
    nom: "Reggae (one drop)",
    bpm: 75,
    signature: "4/4",
    decoupage: "doubles",
    mesure: {
      charley: "x-X-x-X-x-X-x-X-",
      caisse: "--------x-------",
      grosseCaisse: "--------x-------",
    },
    variante: {
      charley: "x-X-x-X-x-X-x-o-",
      caisse: "--------x-------",
      grosseCaisse: "--------x-------",
    },
  },
  {
    nom: "Shuffle",
    bpm: 100,
    signature: "4/4",
    decoupage: "triolets",
    mesure: {
      charley: "x-xx-xx-xx-x",
      caisse: "---X-----X--",
      grosseCaisse: "x-----x-----",
    },
    variante: {
      charley: "x-xx-xx-xx-x",
      caisse: "---X-----X--",
      grosseCaisse: "x-----x-x---",
    },
  },
  {
    nom: "Jazz (swing)",
    bpm: 140,
    signature: "4/4",
    decoupage: "triolets",
    mesure: { ride: "x--x-xx--x-x", charleyPied: "---x-----x--" },
    variante: {
      ride: "x--x-xx--x-x",
      caisse: "-----x------",
      charleyPied: "---x-----x--",
    },
  },
  {
    nom: "Blues lent en 12/8",
    bpm: 60,
    signature: "12/8",
    decoupage: "croches",
    mesure: {
      charley: "xxxxxxxxxxxx",
      caisse: "---X-----X--",
      grosseCaisse: "x-----x----x",
    },
    variante: {
      charley: "xxxxxxxxxxxx",
      caisse: "---X-----X--",
      grosseCaisse: "x-x---x-----",
    },
  },
  {
    nom: "Ballade en 6/8",
    bpm: 60,
    signature: "6/8",
    decoupage: "croches",
    mesure: { charley: "xxxxxx", caisse: "---x--", grosseCaisse: "x-----" },
    variante: { charley: "xxxxxx", caisse: "---x--", grosseCaisse: "x-x---" },
  },
  {
    nom: "Bossa nova",
    bpm: 130,
    signature: "4/4",
    decoupage: "croches",
    mesure: {
      charley: "xxxxxxxx",
      caisse: "x--x--x-",
      grosseCaisse: "x--xx--x",
    },
    variante: {
      charley: "xxxxxxxx",
      caisse: "--x--x--",
      grosseCaisse: "x--xx--x",
    },
  },
  {
    nom: "Valse",
    bpm: 120,
    signature: "3/4",
    decoupage: "croches",
    mesure: { charley: "xxxxxx", caisse: "--x-x-", grosseCaisse: "x-----" },
  },
];

/**
 * Breaks passe-partout, par forme de mesure : une descente de toms sur toute
 * la mesure, puis un demi-break (le rythme, puis la descente).
 */
const BREAKS: Record<string, Mesure[]> = {
  "4/4-croches": [
    {
      caisse: "xx------",
      tom1: "--xx----",
      tom2: "----xx--",
      tomBasse: "------xx",
      grosseCaisse: "x-x-x-x-",
    },
    {
      charley: "xxxx----",
      caisse: "--x-xx--",
      tomBasse: "------xx",
      grosseCaisse: "x-------",
    },
  ],
  "4/4-doubles": [
    {
      caisse: "xxxx------------",
      tom1: "----xxxx--------",
      tom2: "--------xxxx----",
      tomBasse: "------------xxxx",
      grosseCaisse: "x---x---x---x---",
    },
    {
      charley: "x-x-x-x---------",
      caisse: "----x---x-xx----",
      tom1: "------------xx--",
      tomBasse: "--------------xx",
      grosseCaisse: "x-----x---------",
    },
  ],
  "4/4-triolets": [
    {
      caisse: "xxx---------",
      tom1: "---xxx------",
      tom2: "------xxx---",
      tomBasse: "---------xxx",
      grosseCaisse: "x--x--x--x--",
    },
    {
      charley: "x-xx-x------",
      caisse: "---x--xxx---",
      tomBasse: "---------xxx",
      grosseCaisse: "x-----------",
    },
  ],
  "6/8-croches": [
    { caisse: "xxx---", tomBasse: "---xxx", grosseCaisse: "x--x--" },
    {
      charley: "xxx---",
      caisse: "---xx-",
      tomBasse: "-----x",
      grosseCaisse: "x-----",
    },
  ],
  "3/4-croches": [
    {
      caisse: "xx----",
      tom1: "--xx--",
      tomBasse: "----xx",
      grosseCaisse: "x-x-x-",
    },
    {
      charley: "xx----",
      caisse: "--xx--",
      tomBasse: "----xx",
      grosseCaisse: "x-----",
    },
  ],
};
// Le 12/8 en croches a douze cases, comme le 4/4 en triolets.
BREAKS["12/8-croches"] = BREAKS["4/4-triolets"];

/** Nombre de mesures qui tiennent dans une durée, au tempo du style. */
export function mesuresPour(modele: Modele, minutes: number): number {
  const { temps } = cadre(modele.signature, modele.decoupage);
  return Math.max(1, Math.round((minutes * modele.bpm) / temps));
}

/**
 * Compose un morceau de `longueur` mesures dans un style : des phrases de
 * huit mesures, le rythme puis un break sur la dernière, en alternant les
 * deux versions du rythme et les deux breaks. Les phrases s'allongent si le
 * morceau est trop long pour tenir dans le nombre de mesures écrites permis.
 */
export function composer(modele: Modele, longueur: number): Omit<Groove, "id"> {
  const total = Math.max(1, Math.round(longueur));
  const rythmes = [modele.mesure, modele.variante ?? modele.mesure];
  const breaks = BREAKS[`${modele.signature}-${modele.decoupage}`] ?? [];
  let phrase = 8;
  while (Math.ceil(total / phrase) * 2 > MESURES_COMPOSEES) phrase *= 2;

  const mesures: Mesure[] = [];
  const fois: number[] = [];
  for (let debut = 0, rang = 0; debut < total; debut += phrase, rang++) {
    const taille = Math.min(phrase, total - debut);
    const avecBreak = taille > 1 && breaks.length > 0;
    mesures.push({ ...rythmes[rang % 2] });
    fois.push(avecBreak ? taille - 1 : taille);
    if (avecBreak) {
      mesures.push({ ...breaks[rang % breaks.length] });
      fois.push(1);
    }
  }
  return {
    nom: modele.nom,
    bpm: modele.bpm,
    signature: modele.signature,
    decoupage: modele.decoupage,
    mesures,
    fois,
  };
}
