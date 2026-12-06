import type { ReactNode } from "react";
import {
  type Cadre,
  cadreDe,
  type Frappe,
  foisDe,
  frappeDe,
  type Groove,
  type Instrument,
  type Mesure,
  sectionDe,
} from "@/lib/groove";
import { cn } from "@/lib/utils";

/**
 * Partition d'un rythme écrit, dessinée d'après sa grille. Elle suit
 * l'écriture de la méthode : cymbales en croix, hampes en haut ; caisses et
 * pieds en dessous, hampes en bas (en haut quand la mesure n'a pas de
 * cymbale, comme dans un break).
 *
 * Dans un temps, une note dure jusqu'à la suivante : pas de silence au
 * milieu d'un temps, seulement à son début s'il ne commence pas par une note.
 */

const CYMBALES: Instrument[] = ["crash", "ride", "charley"];
const CAISSES: Instrument[] = [
  "tom1",
  "tom2",
  "caisse",
  "tomBasse",
  "grosseCaisse",
  "charleyPied",
];

/** Hauteur de chaque instrument (0 = ligne du haut, 10 par interligne). */
const PLACE: Record<Instrument, { y: number; croix?: boolean }> = {
  crash: { y: -5, croix: true },
  ride: { y: 0, croix: true },
  charley: { y: -5, croix: true },
  tom1: { y: 5 },
  tom2: { y: 10 },
  caisse: { y: 20 },
  tomBasse: { y: 35 },
  grosseCaisse: { y: 45 },
  charleyPied: { y: 55, croix: true },
};

const ENCRE = "#1a1714";
const LARGEUR_MAX = 920;
const MARGE = 12;
/** Place du chiffrage, en tête de la première ligne. */
const CHIFFRAGE = 32;
/** Espace entre une barre de mesure et la première note. */
const ENTREE = 18;
const SORTIE = 6;
const PAS_MAX = 44;
const HAUTEUR_LIGNE = 200;
/** Distance entre le haut d'une ligne et la première ligne de sa portée. */
const HAUT_PORTEE = 84;
const POUTRE_HAUT = -40;
const POUTRE_BAS = 80;

interface Tete {
  instrument: Instrument;
  frappe: Frappe;
}
interface Note {
  pas: number;
  /** Durée en doubles croches (ou en sixièmes de temps). */
  unites: number;
  tetes: Tete[];
}
interface Silence {
  pas: number;
  unites: number;
  pointe?: boolean;
}
interface Temps {
  notes: Note[];
  silences: Silence[];
}

/** Notes et silences d'une voix, temps par temps. */
function decouper(mesure: Mesure, voix: Instrument[], c: Cadre): Temps[] {
  const parPas = c.pasParTemps === 4 || c.pasParTemps === 6 ? 1 : 2;
  return Array.from({ length: c.temps }, (_, t) => {
    const debut = t * c.pasParTemps;
    const fin = debut + c.pasParTemps;
    const notes: Note[] = [];
    for (let pas = debut; pas < fin; pas++) {
      const tetes = voix
        .map((instrument) => ({
          instrument,
          frappe: frappeDe(mesure, instrument, pas),
        }))
        .filter((t) => t.frappe !== "-");
      if (tetes.length > 0) notes.push({ pas, unites: 0, tetes });
    }
    notes.forEach((n, i) => {
      n.unites = ((notes[i + 1]?.pas ?? fin) - n.pas) * parPas;
    });
    const silences: Silence[] = [];
    if (notes.length === 0) {
      silences.push({ pas: debut, unites: 4, pointe: c.ternaire });
    } else {
      let reste = (notes[0].pas - debut) * parPas;
      let pas = debut;
      for (const unites of [4, 2, 1]) {
        while (reste >= unites) {
          silences.push({ pas, unites });
          pas += unites / parPas;
          reste -= unites;
        }
      }
    }
    return { notes, silences };
  });
}

/** Nombre de barres (0 = noire) et point d'une durée. */
function figure(unites: number, c: Cadre) {
  const parPas = c.pasParTemps === 4 || c.pasParTemps === 6 ? 1 : 2;
  if (unites === c.pasParTemps * parPas)
    return { barres: 0, point: c.ternaire };
  if (unites >= 4) return { barres: 0, point: false };
  if (unites === 3) return { barres: 1, point: true };
  return { barres: unites === 2 ? 1 : 2, point: false };
}

function trait(
  cle: string,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  epaisseur = 1.3,
) {
  return (
    <line
      key={cle}
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={ENCRE}
      strokeWidth={epaisseur}
      strokeLinecap="round"
    />
  );
}

/** Soupir, demi-soupir ou quart de soupir, centré sur (x, y). */
function silence(cle: string, s: Silence, x: number, y: number) {
  const courbe = (d: string, epaisseur: number) => (
    <path
      d={d}
      fill="none"
      stroke={ENCRE}
      strokeWidth={epaisseur}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
  if (s.unites >= 4) {
    return (
      <g key={cle} transform={`translate(${x} ${y})`}>
        {courbe("M -3 -13 L 3 -5", 1.6)}
        {courbe("M 3 -5 L -2 1", 4)}
        {courbe("M -2 1 L 4 7", 1.6)}
        {courbe("M 4 7 C -3 3 -6 9 0 13", 2.4)}
        {s.pointe && <circle cx={10} cy={-2} r={1.9} fill={ENCRE} />}
      </g>
    );
  }
  const quart = s.unites === 1;
  return (
    <g key={cle} transform={`translate(${x} ${y})`}>
      <circle cx={-3} cy={-4} r={2.3} fill={ENCRE} />
      {courbe("M -3 -2.2 C 0 -1.6 3 -3.4 4.5 -6", 1.3)}
      {courbe(quart ? "M 4.5 -6 L -0.5 14" : "M 4.5 -6 L 1 8", 1.5)}
      {quart && <circle cx={-4.8} cy={3} r={2.3} fill={ENCRE} />}
      {quart && courbe("M -4.8 4.8 C -2 5.4 1 3.6 2.6 1.2", 1.3)}
    </g>
  );
}

/** Tête de note : ronde pleine ou croix, avec ses signes (fantôme, ouverte…). */
function tete(cle: string, t: Tete, x: number, y0: number, point: boolean) {
  const place = PLACE[t.instrument];
  const y = y0 + place.y;
  return (
    <g key={cle}>
      {place.croix ? (
        <>
          {trait("a", x - 4.5, y - 4.5, x + 4.5, y + 4.5, 1.7)}
          {trait("b", x - 4.5, y + 4.5, x + 4.5, y - 4.5, 1.7)}
        </>
      ) : (
        <ellipse
          cx={x}
          cy={y}
          rx={6}
          ry={4.3}
          transform={`rotate(-22 ${x} ${y})`}
          fill={ENCRE}
        />
      )}
      {t.instrument === "crash" && (
        <rect
          x={x - 6.5}
          y={y - 6.5}
          width={13}
          height={13}
          fill="none"
          stroke={ENCRE}
          strokeWidth={1.2}
        />
      )}
      {t.instrument === "charleyPied" &&
        trait("ligne", x - 9, y0 + 50, x + 9, y0 + 50, 1)}
      {t.frappe === "g" && (
        <path
          d={`M ${x - 8} ${y - 6} Q ${x - 12} ${y} ${x - 8} ${y + 6} M ${x + 8} ${y - 6} Q ${x + 12} ${y} ${x + 8} ${y + 6}`}
          fill="none"
          stroke={ENCRE}
          strokeWidth={1.2}
        />
      )}
      {t.frappe === "o" && (
        <circle
          cx={x - 1}
          cy={y - 14}
          r={3.4}
          fill="none"
          stroke={ENCRE}
          strokeWidth={1.2}
        />
      )}
      {point && (
        <circle
          cx={x + 11}
          cy={y - (place.y % 10 === 0 ? 5 : 0)}
          r={1.9}
          fill={ENCRE}
        />
      )}
    </g>
  );
}

/** Dessine une voix d'une mesure : têtes, hampes, barres, silences. */
function voix(
  cle: string,
  temps: Temps[],
  c: Cadre,
  enHaut: boolean,
  ySilence: number,
  /** Faux : un temps sans note reste blanc (l'autre voix porte le silence). */
  soupirs: boolean,
  xDe: (pas: number) => number,
  y0: number,
): ReactNode[] {
  const dessin: ReactNode[] = [];
  const sens = enHaut ? 1 : -1;
  const poutre = y0 + (enHaut ? POUTRE_HAUT : POUTRE_BAS);
  const barre = (k: string, x1: number, x2: number, rang: number) => {
    const y = poutre + sens * rang * 8;
    return (
      <rect
        key={k}
        x={Math.min(x1, x2)}
        y={enHaut ? y : y - 5}
        width={Math.abs(x2 - x1)}
        height={5}
        fill={ENCRE}
      />
    );
  };

  temps.forEach((t, rangTemps) => {
    const k = `${cle}-${rangTemps}`;
    for (const s of t.silences) {
      if (t.notes.length === 0 && !soupirs) continue;
      dessin.push(silence(`${k}-s${s.pas}`, s, xDe(s.pas), y0 + ySilence));
    }

    const notes = t.notes.map((n) => {
      const ys = n.tetes.map((h) => PLACE[h.instrument].y);
      const depart = enHaut ? Math.max(...ys) : Math.min(...ys);
      const croix = n.tetes.every((h) => PLACE[h.instrument].croix);
      const x = xDe(n.pas);
      return {
        ...n,
        ...figure(n.unites, c),
        x,
        hampe: x + sens * (croix ? 4.6 : 5.7),
        depart: y0 + depart,
      };
    });

    notes.forEach((n, i) => {
      n.tetes.forEach((h) => {
        dessin.push(tete(`${k}-${n.pas}-${h.instrument}`, h, n.x, y0, n.point));
      });
      dessin.push(trait(`${k}-h${n.pas}`, n.hampe, n.depart, n.hampe, poutre));
      if (n.tetes.some((h) => h.frappe === "X")) {
        const y = poutre - sens * 10;
        dessin.push(
          <path
            key={`${k}-a${n.pas}`}
            d={`M ${n.x - 5} ${y - 4} L ${n.x + 5} ${y} L ${n.x - 5} ${y + 4}`}
            fill="none"
            stroke={ENCRE}
            strokeWidth={1.5}
            strokeLinejoin="round"
            strokeLinecap="round"
          />,
        );
      }

      // Barres : les notes plus courtes qu'une noire qui se suivent sont
      // reliées ; une note seule porte ses crochets.
      if (n.barres === 0) return;
      const avant = notes[i - 1]?.barres ? notes[i - 1] : undefined;
      const apres = notes[i + 1]?.barres ? notes[i + 1] : undefined;
      if (!avant && !apres) {
        for (let r = 0; r < n.barres; r++) {
          const y = poutre + sens * r * 7;
          dessin.push(
            <path
              key={`${k}-c${n.pas}-${r}`}
              d={`M ${n.hampe} ${y} c 1 ${sens * 6} 8 ${sens * 8} 7 ${sens * 16}`}
              fill="none"
              stroke={ENCRE}
              strokeWidth={2}
              strokeLinecap="round"
            />,
          );
        }
        return;
      }
      if (apres) dessin.push(barre(`${k}-b${n.pas}`, n.hampe, apres.hampe, 0));
      if (n.barres === 2) {
        if (apres?.barres === 2) {
          dessin.push(barre(`${k}-d${n.pas}`, n.hampe, apres.hampe, 1));
        } else if (avant?.barres !== 2) {
          const bout = avant ? n.hampe - 9 : n.hampe + 9;
          dessin.push(barre(`${k}-d${n.pas}`, n.hampe, bout, 1));
        }
      }
    });

    // Chiffre du triolet ou du sextolet, dès que le temps est divisé.
    const divise =
      !c.ternaire &&
      (c.pasParTemps === 3 || c.pasParTemps === 6) &&
      t.notes.length > 0 &&
      (t.notes.length > 1 || t.silences.length > 0);
    if (divise) {
      const debut = rangTemps * c.pasParTemps;
      const milieu = (xDe(debut) + xDe(debut + c.pasParTemps - 1)) / 2;
      dessin.push(
        <text
          key={`${k}-n`}
          x={milieu}
          y={poutre - sens * 20 + 4}
          textAnchor="middle"
          fontSize={13}
          fontStyle="italic"
          fontWeight={700}
          fontFamily="Georgia, 'Times New Roman', serif"
          fill={ENCRE}
        >
          {c.pasParTemps}
        </text>,
      );
    }
  });
  return dessin;
}

interface Props {
  groove: Pick<
    Groove,
    "signature" | "decoupage" | "mesures" | "fois" | "sections"
  >;
  /** Mesure mise en avant (celle qu'on est en train d'écrire). */
  choisie?: number;
  /** Rend les mesures cliquables : reçoit le rang de la mesure cliquée. */
  onChoisir?: (mesure: number) => void;
  /** Classes de la feuille blanche qui porte la partition. */
  className?: string;
  /** Faux pour une tranche du morceau : pas de double barre à la fin. */
  finale?: boolean;
}

export function PartitionGroove({
  groove,
  choisie,
  onChoisir,
  className,
  finale = true,
}: Props) {
  const c = cadreDe(groove);
  const parLigne = c.pas > 16 ? 1 : c.pas > 8 ? 2 : 4;
  const colonnes = Math.min(parLigne, groove.mesures.length);
  const pas = Math.min(
    PAS_MAX,
    (LARGEUR_MAX - 2 * MARGE - CHIFFRAGE - colonnes * (ENTREE + SORTIE)) /
      (colonnes * c.pas),
  );
  const largeurMesure = ENTREE + c.pas * pas + SORTIE;
  const largeur = 2 * MARGE + CHIFFRAGE + colonnes * largeurMesure;
  const nbLignes = Math.ceil(groove.mesures.length / parLigne);
  const [haut, bas] = groove.signature.split("/");
  const dessin: ReactNode[] = [];

  for (let ligne = 0; ligne < nbLignes; ligne++) {
    const y0 = ligne * HAUTEUR_LIGNE + HAUT_PORTEE;
    const mesures = groove.mesures.slice(
      ligne * parLigne,
      (ligne + 1) * parLigne,
    );
    const debut = MARGE + CHIFFRAGE;
    const fin = debut + mesures.length * largeurMesure;
    for (let l = 0; l < 5; l++) {
      dessin.push(
        trait(`p${ligne}-${l}`, MARGE, y0 + l * 10, fin, y0 + l * 10, 1),
      );
    }
    dessin.push(trait(`g${ligne}`, MARGE, y0, MARGE, y0 + 40, 1.2));
    if (ligne === 0) {
      [haut, bas].forEach((chiffre, i) => {
        dessin.push(
          <text
            key={`chiffrage-${chiffre}-${i === 0 ? "haut" : "bas"}`}
            x={MARGE + CHIFFRAGE / 2}
            y={y0 + 18.5 + i * 20}
            textAnchor="middle"
            fontSize={25}
            fontWeight={700}
            fontFamily="Georgia, 'Times New Roman', serif"
            fill={ENCRE}
          >
            {chiffre}
          </text>,
        );
      });
    }

    mesures.forEach((mesure, i) => {
      const numero = ligne * parLigne + i;
      const x0 = debut + i * largeurMesure;
      const xDe = (p: number) => x0 + ENTREE + p * pas;
      const derniere = finale && numero === groove.mesures.length - 1;
      const xBarre = x0 + largeurMesure;
      // Fond de la mesure : teinté pour celle qu'on écrit, cliquable pour
      // en choisir une autre.
      if (onChoisir || numero === choisie) {
        dessin.push(
          // biome-ignore lint/a11y/noStaticElementInteractions: raccourci à la souris ; au clavier, les mesures se choisissent par leurs boutons, sous la partition
          <rect
            key={`z${numero}`}
            data-mesure={numero}
            x={x0 + 1}
            y={ligne * HAUTEUR_LIGNE + 4}
            width={largeurMesure - 2}
            height={HAUTEUR_LIGNE - 8}
            rx={6}
            fill={numero === choisie ? "#f0a23b" : "#ffffff"}
            fillOpacity={numero === choisie ? 0.2 : 0}
            onClick={onChoisir && (() => onChoisir(numero))}
            style={onChoisir && { cursor: "pointer" }}
          />,
        );
      }
      dessin.push(
        trait(`b${numero}`, xBarre, y0, xBarre, y0 + 40, derniere ? 3 : 1.2),
      );
      const section = sectionDe(groove, numero);
      if (section) {
        dessin.push(
          <text
            key={`s${numero}`}
            x={x0 + 4}
            y={y0 - 64}
            fontSize={17}
            fontStyle="italic"
            fontWeight={700}
            fontFamily="Georgia, 'Times New Roman', serif"
            fill={ENCRE}
            pointerEvents="none"
          >
            {section}
          </text>,
        );
      }
      const fois = foisDe(groove, numero);
      if (fois > 1) {
        dessin.push(
          <text
            key={`f${numero}`}
            x={xBarre - 6}
            y={y0 - 66}
            textAnchor="end"
            fontSize={14}
            fontWeight={700}
            fill={ENCRE}
            pointerEvents="none"
          >
            × {fois}
          </text>,
        );
      }

      const cymbales = decouper(mesure, CYMBALES, c);
      const caisses = decouper(mesure, CAISSES, c);
      const aDesCymbales = cymbales.some((t) => t.notes.length > 0);
      const aDesCaisses = caisses.some((t) => t.notes.length > 0);
      if (aDesCymbales) {
        dessin.push(
          ...voix(
            `m${numero}-c`,
            cymbales,
            c,
            true,
            -14,
            !aDesCaisses,
            xDe,
            y0,
          ),
        );
      }
      // Une mesure vide montre quand même ses silences, sur la portée.
      if (aDesCaisses || !aDesCymbales) {
        dessin.push(
          ...voix(`m${numero}-k`, caisses, c, !aDesCymbales, 20, true, xDe, y0),
        );
      }
    });
  }

  // Feuille blanche à la taille de la partition : elle rétrécit avec la
  // place disponible, sans jamais grossir au-delà de sa taille normale.
  return (
    <div
      className={cn("rounded-lg bg-white px-2", className)}
      style={{ maxWidth: largeur + 16 }}
    >
      <svg
        viewBox={`0 0 ${largeur} ${nbLignes * HAUTEUR_LIGNE}`}
        role="img"
        aria-label="Partition du rythme"
        className="block h-auto w-full"
      >
        {dessin}
      </svg>
    </div>
  );
}
