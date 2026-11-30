import {
  type Cadre,
  type Frappe,
  frappeDe,
  frappeSuivante,
  INSTRUMENTS,
  type Instrument,
  type Mesure,
  nomsDesPas,
  poser,
} from "@/lib/groove";
import { cn } from "@/lib/utils";

interface Props {
  mesure: Mesure;
  cadre: Cadre;
  /** Pas en cours de lecture dans cette mesure. */
  pasActif?: number;
  onChange: (mesure: Mesure) => void;
  /** Appelé quand une frappe vient d'être posée (pour la faire entendre). */
  onPoser: (instrument: Instrument, frappe: Frappe) => void;
}

const COULEUR: Record<Frappe, string> = {
  "-": "",
  x: "bg-ink",
  X: "bg-accent",
  g: "bg-ink-faint",
  o: "bg-ink-faint",
};

const SIGNE: Record<Frappe, string> = {
  "-": "",
  x: "",
  X: ">",
  g: "( )",
  o: "o",
};

const NOM_FRAPPE: Record<Frappe, string> = {
  "-": "vide",
  x: "note",
  X: "accent",
  g: "note fantôme",
  o: "ouverte",
};

/**
 * Grille d'une mesure : un instrument par ligne, un pas par colonne. Un clic
 * pose une note ; les clics suivants la changent (accent, note fantôme ou
 * charley ouverte) puis l'effacent.
 */
export function GrilleGroove({
  mesure,
  cadre,
  pasActif,
  onChange,
  onPoser,
}: Props) {
  const colonnes = Array.from({ length: cadre.pas }, (_, pas) => pas);
  const noms = nomsDesPas(cadre);

  return (
    <div
      className="grid items-center gap-[3px]"
      style={{
        gridTemplateColumns: `8.5rem repeat(${cadre.pas}, minmax(0, 2.75rem))`,
      }}
    >
      {INSTRUMENTS.map(({ id, nom }) => (
        <div key={id} className="contents">
          <span className="truncate pr-3 text-right text-sm text-ink-muted">
            {nom}
          </span>
          {colonnes.map((pas) => {
            const frappe = frappeDe(mesure, id, pas);
            const temps = Math.floor(pas / cadre.pasParTemps) + 1;
            return (
              <button
                key={pas}
                type="button"
                aria-label={`${nom}, temps ${temps}, pas ${(pas % cadre.pasParTemps) + 1} : ${NOM_FRAPPE[frappe]}`}
                onClick={() => {
                  const suivante = frappeSuivante(id, frappe);
                  onChange(poser(mesure, id, pas, suivante, cadre.pas));
                  onPoser(id, suivante);
                }}
                className={cn(
                  "flex h-7 items-center justify-center rounded-[5px] font-mono text-xs font-bold text-ground transition-colors",
                  frappe === "-"
                    ? pas % cadre.pasParTemps === 0
                      ? "bg-line-soft hover:bg-line"
                      : "bg-ground hover:bg-line-soft"
                    : COULEUR[frappe],
                  pas === pasActif && "ring-2 ring-accent-bright",
                )}
              >
                {SIGNE[frappe]}
              </button>
            );
          })}
        </div>
      ))}
      <span />
      {colonnes.map((pas) => (
        <span
          key={pas}
          className={cn(
            "text-center font-mono text-xs",
            pas % cadre.pasParTemps === 0 ? "text-ink-muted" : "text-ink-faint",
          )}
        >
          {pas % cadre.pasParTemps === 0
            ? pas / cadre.pasParTemps + 1
            : noms[pas % cadre.pasParTemps]}
        </span>
      ))}
    </div>
  );
}
