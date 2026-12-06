import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eraser,
  FileDown,
  Minus,
  Pencil,
  Play,
  Plus,
  Square,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { GrilleGroove } from "@/components/GrilleGroove";
import { PartitionGroove } from "@/components/PartitionGroove";
import { getLesson, niveaux } from "@/content";
import { arreter, ecouter, jouer, reglerTempo } from "@/lib/batterie";
import {
  BPM_MAX,
  BPM_MIN,
  cadreDe,
  composer,
  type Decoupage,
  decoupagesPour,
  dureeSecondes,
  FOIS_MAX,
  foisDe,
  type Groove,
  MESURES_MAX,
  MODELES,
  mesuresJouees,
  mesuresPour,
  recadrer,
  SIGNATURES,
  type Signature,
  sectionDe,
  uniteTempo,
} from "@/lib/groove";
import { cn } from "@/lib/utils";
import { progressStore, useAllProgress, useGrooves } from "@/progress/store";

interface Props {
  /** Rythme à ouvrir en arrivant (sinon le dernier créé). */
  grooveId?: string;
  onDashboard: () => void;
  onOpenLesson: (id: string) => void;
}

/** Où en est l'écoute : mesure écrite, pas, et tour de répétition. */
interface Position {
  mesure: number;
  pas: number;
  tour: number;
}

/** Durée lisible : « 2 min 05 ». */
function formatDuree(secondes: number) {
  const s = Math.round(secondes);
  return `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, "0")}`;
}

const LABEL = "font-mono text-xs uppercase tracking-wider text-ink-faint";
const CHAMP =
  "well rounded-md border border-transparent px-2.5 py-1.5 text-sm text-ink focus:border-accent/60 focus:outline-none";
/** Champ nombre sans flèches : elles mangent la place du dernier chiffre. */
const SANS_FLECHES =
  "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";
/** Préférence gardée : grille du créateur ouverte ou repliée. */
const CLE_GRILLE = "tdrum.createur.grille";
const BOUTON =
  "inline-flex items-center gap-2 rounded-lg bg-raised px-3 py-2 font-mono text-xs uppercase tracking-wider text-ink-muted transition-colors hover:bg-line hover:text-accent";
const PETIT_BOUTON =
  "flex h-8 w-8 items-center justify-center rounded-md bg-raised text-ink-muted transition-colors hover:bg-line hover:text-accent";

/**
 * Créateur de rythmes : on pose les notes sur une grille, la partition se
 * dessine au-dessus et le rythme s'écoute en boucle. Tout s'enregistre au fur
 * et à mesure ; un rythme écrit peut être rangé dans une leçon.
 */
export function CreateurView({ grooveId, onDashboard, onOpenLesson }: Props) {
  const grooves = useGrooves();
  const [choisi, setChoisi] = useState<string | undefined>(
    grooveId ?? grooves[grooves.length - 1]?.id,
  );
  // Sans choix valable (rythme supprimé), on montre le dernier créé.
  const groove =
    grooves.find((g) => g.id === choisi) ?? grooves[grooves.length - 1];
  const [lecture, setLecture] = useState(false);
  const [position, setPosition] = useState<Position>();
  // Le lecteur lit toujours le rythme du moment : une note posée pendant
  // l'écoute s'entend au tour suivant.
  const courant = useRef(groove);
  courant.current = groove;

  function stop() {
    arreter();
    setLecture(false);
    setPosition(undefined);
  }
  // Le son s'arrête quand on quitte la page.
  useEffect(() => () => arreter(), []);

  function ouvrir(id: string | undefined) {
    stop();
    setChoisi(id);
  }

  /** Lance (ou relance) l'écoute à partir d'une mesure écrite. */
  async function lancer(depuis: number) {
    await jouer(
      () => courant.current as Groove,
      (mesure, pas, tour) => setPosition({ mesure, pas, tour }),
      depuis,
    );
    setLecture(true);
  }

  return (
    <div className="mx-auto max-w-6xl px-8 py-10">
      <Breadcrumb
        items={[
          { label: "Accueil", onClick: onDashboard },
          { label: "Créateur de rythmes" },
        ]}
      />
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink">
        Créateur de rythmes
      </h1>
      <p className="mt-2 max-w-xl text-sm text-ink-muted">
        Pose tes notes sur la grille : la partition se dessine et le rythme
        s'écoute en boucle.
      </p>

      <div className="mt-8 grid grid-cols-[15rem_minmax(0,1fr)] items-start gap-6">
        <Liste grooves={grooves} choisi={groove?.id} onOuvrir={ouvrir} />
        {groove ? (
          <Editeur
            key={groove.id}
            groove={groove}
            lecture={lecture}
            position={position}
            onJouer={lancer}
            onStop={stop}
            onSupprime={() => ouvrir(undefined)}
            onOpenLesson={onOpenLesson}
          />
        ) : (
          <div className="card rounded-2xl p-10 text-center">
            <p className="font-display text-xl font-bold text-ink">
              Écris ton premier rythme
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Pars d'une grille vide ou d'un modèle, dans la colonne de gauche.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/** Colonne de gauche : les rythmes écrits, et de quoi en créer un. */
function Liste({
  grooves,
  choisi,
  onOuvrir,
}: {
  grooves: Groove[];
  choisi?: string;
  onOuvrir: (id: string) => void;
}) {
  return (
    <aside className="card rounded-2xl p-3">
      <h2 className={cn(LABEL, "px-2 pb-2 pt-1")}>Mes rythmes</h2>
      {grooves.length === 0 && (
        <p className="px-2 pb-3 text-sm text-ink-faint">
          Aucun pour l'instant.
        </p>
      )}
      <ul>
        {grooves.map((g) => (
          <li key={g.id}>
            <button
              type="button"
              onClick={() => onOuvrir(g.id)}
              className={cn(
                "w-full rounded-lg px-3 py-2 text-left transition-colors hover:bg-hover",
                g.id === choisi && "bg-raised",
              )}
            >
              <span className="block truncate text-sm font-semibold text-ink">
                {g.nom || "Rythme sans nom"}
              </span>
              <span className="font-mono text-xs text-ink-faint">
                {g.bpm} bpm · {formatDuree(dureeSecondes(g))}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Nouveau onOuvrir={onOuvrir} />
    </aside>
  );
}

/**
 * Création d'un rythme : une grille vide, ou un morceau composé dans un
 * style, de la longueur voulue (en mesures ou en minutes).
 */
function Nouveau({ onOuvrir }: { onOuvrir: (id: string) => void }) {
  // "" = grille vide ; sinon le rang du style.
  const [style, setStyle] = useState("");
  const [longueur, setLongueur] = useState(8);
  const [unite, setUnite] = useState<"mesures" | "minutes">("mesures");
  const modele = style === "" ? undefined : MODELES[Number(style)];
  const mesures =
    modele && unite === "minutes" ? mesuresPour(modele, longueur) : longueur;

  function creer() {
    onOuvrir(
      progressStore.addGroove(modele ? composer(modele, mesures) : undefined),
    );
  }

  return (
    <div className="mt-3 flex flex-col gap-2 border-t border-line-soft px-1 pt-3">
      <h2 className={cn(LABEL, "px-1")}>Nouveau rythme</h2>
      <select
        aria-label="Style du nouveau rythme"
        value={style}
        onChange={(e) => setStyle(e.target.value)}
        className={cn(CHAMP, "w-full")}
      >
        <option value="">Grille vide</option>
        {MODELES.map((m, i) => (
          <option key={m.nom} value={i}>
            {m.nom}
          </option>
        ))}
      </select>
      {modele && (
        <>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={unite === "minutes" ? 30 : 999}
              step={unite === "minutes" ? 0.5 : 1}
              value={longueur}
              onChange={(e) => {
                const n = e.target.valueAsNumber;
                if (Number.isFinite(n) && n > 0) setLongueur(n);
              }}
              aria-label="Longueur du morceau"
              className={cn(CHAMP, "w-20 text-center font-mono tabular-nums")}
            />
            <select
              aria-label="Unité de la longueur"
              value={unite}
              onChange={(e) => {
                const suivante = e.target.value as typeof unite;
                setUnite(suivante);
                // Valeur de départ raisonnable dans la nouvelle unité.
                setLongueur(suivante === "minutes" ? 2 : 8);
              }}
              className={cn(CHAMP, "min-w-0 flex-1")}
            >
              <option value="mesures">mesures</option>
              <option value="minutes">minutes</option>
            </select>
          </div>
          <p className="px-1 font-mono text-xs text-ink-faint">
            {unite === "minutes"
              ? `${mesures} mesures à ${modele.bpm} bpm`
              : `${formatDuree((mesures * cadreDe(modele).temps * 60) / modele.bpm)} à ${modele.bpm} bpm`}
          </p>
        </>
      )}
      <button
        type="button"
        onClick={creer}
        className={cn(BOUTON, "justify-center")}
      >
        <Plus className="h-4 w-4" /> Créer
      </button>
    </div>
  );
}

function Editeur({
  groove,
  lecture,
  position,
  onJouer,
  onStop,
  onSupprime,
  onOpenLesson,
}: {
  groove: Groove;
  lecture: boolean;
  position?: Position;
  /** Lance l'écoute à partir d'une mesure. */
  onJouer: (mesure: number) => void;
  /** Arrête l'écoute (bouton stop, ou grille qui change de forme). */
  onStop: () => void;
  onSupprime: () => void;
  onOpenLesson: (id: string) => void;
}) {
  const c = cadreDe(groove);
  const [aSupprimer, setASupprimer] = useState(false);
  // Suivi de l'export PDF : en cours, puis nom du fichier écrit ou erreur.
  const [exportPdf, setExportPdf] = useState<string | null>(null);
  async function exporter() {
    setExportPdf("Export en cours…");
    try {
      const { exporterPdf } = await import("@/lib/pdf");
      const fichier = await exporterPdf(groove);
      setExportPdf(`« ${fichier} » est dans Téléchargements`);
    } catch (erreur) {
      setExportPdf(`Export impossible : ${String(erreur)}`);
    }
  }
  // Mesure en cours d'écriture : la grille n'en montre qu'une à la fois.
  const [choix, setChoix] = useState(0);
  const rang = Math.min(choix, groove.mesures.length - 1);
  const mesure = groove.mesures[rang];
  const fois = groove.mesures.map((_, i) => foisDe(groove, i));
  const sections = groove.mesures.map((_, i) => sectionDe(groove, i));
  const feuille = useRef<HTMLDivElement>(null);
  const panneau = useRef<HTMLDivElement>(null);
  const frise = useRef<HTMLDivElement>(null);
  // Grille ouverte pour écrire, repliée pour lire : le choix est retenu.
  const [ouverte, setOuverte] = useState(() => {
    try {
      return localStorage.getItem(CLE_GRILLE) !== "non";
    } catch {
      return true;
    }
  });
  function basculer() {
    setOuverte((on) => {
      try {
        localStorage.setItem(CLE_GRILLE, on ? "non" : "oui");
      } catch {
        // Sans stockage, le choix vaut pour cette visite seulement.
      }
      return !on;
    });
  }
  // Numéro, dans le morceau joué, de la première fois où sonne chaque mesure.
  const numeros: number[] = [];
  fois.reduce((n, f, i) => {
    numeros[i] = n;
    return n + f;
  }, 1);
  // Parties du morceau : de chaque mesure nommée à la suivante.
  const parties: {
    nom: string;
    debut: number;
    fin: number;
    premiere: number;
    jouees: number;
  }[] = [];
  if (sections.some(Boolean)) {
    sections.forEach((nom, i) => {
      if (nom || i === 0) {
        parties.push({
          nom: nom || "Début",
          debut: i,
          fin: i + 1,
          premiere: numeros[i],
          jouees: 0,
        });
      }
      const partie = parties[parties.length - 1];
      partie.fin = i + 1;
      partie.jouees += fois[i];
    });
  }
  const partieCourante = parties.find((p) => rang >= p.debut && rang < p.fin);
  const changer = (patch: Partial<Omit<Groove, "id">>) =>
    progressStore.updateGroove(groove.id, patch);
  // Choisir une mesure pendant l'écoute fait repartir la musique de là :
  // pratique pour réécouter le passage qu'on est en train d'écrire.
  function choisir(i: number) {
    setChoix(i);
    if (lecture) onJouer(i);
  }

  // La partition suit la mesure qu'on écrit, ou celle qui joue.
  const visible = position?.mesure ?? rang;
  useEffect(() => {
    const cible = feuille.current?.querySelector(`[data-mesure="${visible}"]`);
    if (!cible) return;
    // Place libre au-dessus de la grille collée : la mesure doit y tenir.
    const { top, bottom } = cible.getBoundingClientRect();
    const plafond =
      (frise.current && getComputedStyle(frise.current).position === "sticky"
        ? frise.current.getBoundingClientRect().bottom
        : 0) + 16;
    const plancher =
      (panneau.current?.getBoundingClientRect().top ?? window.innerHeight) - 16;
    if (top < plafond) window.scrollBy({ top: top - plafond });
    else if (bottom > plancher) window.scrollBy({ top: bottom - plancher });
  }, [visible]);

  function tempo(bpm: number) {
    if (!Number.isFinite(bpm)) return;
    const borne = Math.min(BPM_MAX, Math.max(BPM_MIN, Math.round(bpm)));
    changer({ bpm: borne });
    reglerTempo(borne);
  }
  // Changer la mesure ou le découpage change le nombre de cases : l'écoute
  // s'arrête, les notes dont l'instant existe encore sont gardées.
  function forme(signature: Signature, decoupage: Decoupage) {
    onStop();
    const { id: _, ...suite } = recadrer(groove, signature, decoupage);
    changer(suite);
  }
  function repeter(n: number) {
    if (!Number.isFinite(n)) return;
    const borne = Math.min(FOIS_MAX, Math.max(1, Math.round(n)));
    changer({ fois: fois.map((f, i) => (i === rang ? borne : f)) });
  }
  /** Place une mesure après celle qu'on écrit, et passe dessus. */
  function inserer(nouvelle: Groove["mesures"][number], repetitions: number) {
    changer({
      mesures: [
        ...groove.mesures.slice(0, rang + 1),
        nouvelle,
        ...groove.mesures.slice(rang + 1),
      ],
      fois: [...fois.slice(0, rang + 1), repetitions, ...fois.slice(rang + 1)],
      sections: [
        ...sections.slice(0, rang + 1),
        "",
        ...sections.slice(rang + 1),
      ],
    });
    setChoix(rang + 1);
  }
  function retirer() {
    changer({
      mesures: groove.mesures.filter((_, i) => i !== rang),
      fois: fois.filter((_, i) => i !== rang),
      sections: sections.filter((_, i) => i !== rang),
    });
    setChoix(Math.max(0, rang - 1));
  }
  const jouees = mesuresJouees(groove);
  const pleine = groove.mesures.length >= MESURES_MAX;

  return (
    <section className="card min-w-0 rounded-2xl p-5">
      <div className="flex items-center gap-3">
        <input
          value={groove.nom}
          onChange={(e) => changer({ nom: e.target.value })}
          placeholder="Nom du rythme"
          aria-label="Nom du rythme"
          className={cn(CHAMP, "min-w-0 flex-1 text-base font-semibold")}
        />
        <button
          type="button"
          onClick={exporter}
          title="Exporter la partition en PDF"
          className={BOUTON}
        >
          <FileDown className="h-4 w-4" /> PDF
        </button>
        {aSupprimer ? (
          <>
            <button
              type="button"
              onClick={() => {
                progressStore.removeGroove(groove.id);
                onSupprime();
              }}
              className={cn(BOUTON, "text-danger hover:text-danger")}
            >
              Supprimer ce rythme
            </button>
            <button
              type="button"
              onClick={() => setASupprimer(false)}
              className={BOUTON}
            >
              Garder
            </button>
          </>
        ) : (
          <button
            type="button"
            aria-label="Supprimer ce rythme"
            title="Supprimer ce rythme"
            onClick={() => setASupprimer(true)}
            className={cn(PETIT_BOUTON, "bg-transparent hover:text-danger")}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      {exportPdf && (
        <p role="status" className="mt-2 font-mono text-xs text-ink-muted">
          {exportPdf}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="button"
          onClick={() => (lecture ? onStop() : onJouer(rang))}
          aria-label={lecture ? "Arrêter le rythme" : "Écouter le rythme"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-ground transition-colors hover:bg-accent-bright"
        >
          {lecture ? (
            <Square className="h-4 w-4 fill-current" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          )}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Baisser le tempo"
            onClick={() => tempo(groove.bpm - 5)}
            className={PETIT_BOUTON}
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <input
            type="number"
            min={BPM_MIN}
            max={BPM_MAX}
            value={groove.bpm}
            onChange={(e) => tempo(e.target.valueAsNumber)}
            aria-label="Tempo"
            className={cn(
              CHAMP,
              SANS_FLECHES,
              "w-16 text-center font-mono text-base tabular-nums",
            )}
          />
          <button
            type="button"
            aria-label="Monter le tempo"
            onClick={() => tempo(groove.bpm + 5)}
            className={PETIT_BOUTON}
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono text-xs text-ink-faint">
            bpm {uniteTempo(groove.signature)}
          </span>
        </div>

        <label className="flex items-center gap-2">
          <span className={LABEL}>Mesure</span>
          <select
            value={groove.signature}
            onChange={(e) =>
              forme(e.target.value as Signature, groove.decoupage)
            }
            className={CHAMP}
          >
            {SIGNATURES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2">
          <span className={LABEL}>Découpage</span>
          <select
            value={groove.decoupage}
            onChange={(e) =>
              forme(groove.signature, e.target.value as Decoupage)
            }
            className={CHAMP}
          >
            {decoupagesPour(groove.signature).map((d) => (
              <option key={d.id} value={d.id}>
                {d.nom}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Le déroulé. Avec des parties : une frise, une case par partie, large
          comme sa durée. Sans : un bouton par mesure. */}
      <div
        ref={frise}
        className={cn(
          "mt-5 flex flex-wrap items-stretch gap-1.5",
          // La frise des parties reste en haut de l'écran : on change de
          // partie sans remonter la page.
          parties.length > 0 &&
            "card sticky top-2 z-20 rounded-xl border border-line p-1.5 shadow-[0_12px_32px_rgb(0_0_0/0.55)]",
        )}
      >
        {parties.length > 0
          ? parties.map((partie) => {
              const active = rang >= partie.debut && rang < partie.fin;
              return (
                <button
                  key={partie.debut}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choisir(partie.debut)}
                  title={`${partie.nom} : mesures ${partie.premiere} à ${partie.premiere + partie.jouees - 1}`}
                  style={{ flexGrow: partie.jouees }}
                  className={cn(
                    "min-w-[4.5rem] basis-0 rounded-lg border-2 px-2 py-1.5 text-left transition-colors",
                    active
                      ? "border-accent bg-raised"
                      : "border-transparent bg-raised/60 hover:bg-raised",
                  )}
                >
                  <span className="block truncate text-sm font-semibold text-ink">
                    {partie.nom}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-xs tabular-nums",
                      position &&
                        position.mesure >= partie.debut &&
                        position.mesure < partie.fin
                        ? "text-accent"
                        : "text-ink-faint",
                    )}
                  >
                    {partie.premiere}–{partie.premiere + partie.jouees - 1}
                  </span>
                </button>
              );
            })
          : groove.mesures.map((_, i) => {
              const joue = position?.mesure === i;
              return (
                <button
                  // biome-ignore lint/suspicious/noArrayIndexKey: une mesure n'a que son rang
                  key={i}
                  type="button"
                  aria-pressed={i === rang}
                  onClick={() => choisir(i)}
                  className={cn(
                    "rounded-lg border-2 px-3 py-1.5 text-left transition-colors",
                    i === rang
                      ? "border-accent bg-raised"
                      : "border-transparent bg-raised/60 hover:bg-raised",
                  )}
                >
                  <span className="block text-sm font-semibold text-ink">
                    {sections[i] || `Mesure ${i + 1}`}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-xs tabular-nums",
                      joue ? "text-accent" : "text-ink-faint",
                    )}
                  >
                    {joue ? `${position.tour} sur ${fois[i]}` : `× ${fois[i]}`}
                  </span>
                </button>
              );
            })}
      </div>
      <div className="mt-2 flex items-center gap-2">
        {!pleine && (
          <button
            type="button"
            onClick={() => {
              changer({
                mesures: [...groove.mesures, {}],
                fois: [...fois, 1],
                sections: [...sections, ""],
              });
              setChoix(groove.mesures.length);
            }}
            className={BOUTON}
          >
            <Plus className="h-4 w-4" /> Mesure
          </button>
        )}
        <span className="ml-auto font-mono text-xs text-ink-faint">
          {jouees} mesure{jouees > 1 ? "s" : ""} jouée{jouees > 1 ? "s" : ""} ·{" "}
          {formatDuree(dureeSecondes(groove))}
        </span>
      </div>

      {/* La partition défile avec la page ; la grille, collée en bas de
          l'écran, reste sous les yeux. */}
      <div ref={feuille} className="mt-4">
        <PartitionGroove groove={groove} choisie={rang} onChoisir={choisir} />
      </div>

      <div
        ref={panneau}
        className="card sticky bottom-3 z-20 mt-3 rounded-xl border border-line p-4 shadow-[0_-12px_32px_rgb(0_0_0/0.55)]"
      >
        <div
          className={cn(
            "flex flex-wrap items-center gap-x-4 gap-y-2",
            ouverte && "mb-3",
          )}
        >
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => (lecture ? onStop() : onJouer(rang))}
              aria-label={
                lecture ? "Arrêter le rythme" : "Écouter depuis cette mesure"
              }
              className={cn(
                PETIT_BOUTON,
                "bg-accent text-ground hover:bg-accent-bright hover:text-ground",
              )}
            >
              {lecture ? (
                <Square className="h-3 w-3 fill-current" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" />
              )}
            </button>
            <button
              type="button"
              aria-label="Mesure précédente"
              disabled={rang === 0}
              onClick={() => choisir(rang - 1)}
              className={cn(PETIT_BOUTON, "disabled:opacity-30")}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Mesure suivante"
              disabled={rang === groove.mesures.length - 1}
              onClick={() => choisir(rang + 1)}
              className={cn(PETIT_BOUTON, "disabled:opacity-30")}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <h2 className="text-sm font-semibold text-ink">
            {partieCourante && (
              <span className="text-accent">{partieCourante.nom} · </span>
            )}
            Mesure {numeros[rang]}
            {fois[rang] > 1 && ` à ${numeros[rang] + fois[rang] - 1}`}
          </h2>
          <button
            type="button"
            aria-expanded={ouverte}
            onClick={basculer}
            title={
              ouverte
                ? "Replier la grille pour lire la partition"
                : "Ouvrir la grille pour modifier cette mesure"
            }
            className={cn(BOUTON, "ml-auto")}
          >
            {ouverte ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <Pencil className="h-4 w-4" />
            )}
            {ouverte ? "Replier" : "Modifier"}
          </button>
          {ouverte && (
            <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2">
              <div className="flex items-center gap-2 text-sm text-ink-muted">
                jouée
                <button
                  type="button"
                  aria-label="Jouer la mesure une fois de moins"
                  onClick={() => repeter(fois[rang] - 1)}
                  className={PETIT_BOUTON}
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={FOIS_MAX}
                  value={fois[rang]}
                  onChange={(e) => repeter(e.target.valueAsNumber)}
                  aria-label="Nombre de fois où la mesure est jouée"
                  className={cn(
                    CHAMP,
                    SANS_FLECHES,
                    "w-14 text-center font-mono tabular-nums",
                  )}
                />
                <button
                  type="button"
                  aria-label="Jouer la mesure une fois de plus"
                  onClick={() => repeter(fois[rang] + 1)}
                  className={PETIT_BOUTON}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                fois
              </div>
              <input
                value={sections[rang]}
                onChange={(e) =>
                  changer({
                    sections: sections.map((s, i) =>
                      i === rang ? e.target.value : s,
                    ),
                  })
                }
                placeholder="Partie (Intro, Refrain…)"
                aria-label="Partie du morceau qui commence à cette mesure"
                className={cn(CHAMP, "w-44")}
              />
              <div className="ml-auto flex gap-2">
                {!pleine && (
                  <button
                    type="button"
                    title="Ajouter une copie de cette mesure juste après"
                    onClick={() => inserer({ ...mesure }, 1)}
                    className={BOUTON}
                  >
                    <Copy className="h-4 w-4" /> Dupliquer
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    changer({
                      mesures: groove.mesures.map((m, i) =>
                        i === rang ? {} : m,
                      ),
                    })
                  }
                  className={BOUTON}
                >
                  <Eraser className="h-4 w-4" /> Vider
                </button>
                {groove.mesures.length > 1 && (
                  <button
                    type="button"
                    onClick={retirer}
                    className={cn(BOUTON, "hover:text-danger")}
                  >
                    <Trash2 className="h-4 w-4" /> Supprimer
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
        {ouverte && (
          <div className="overflow-x-auto pb-1">
            <GrilleGroove
              mesure={mesure}
              cadre={c}
              pasActif={position?.mesure === rang ? position.pas : undefined}
              onChange={(suivante) =>
                changer({
                  mesures: groove.mesures.map((m, i) =>
                    i === rang ? suivante : m,
                  ),
                })
              }
              onPoser={(instrument, frappe) => {
                if (!lecture) ecouter(instrument, frappe);
              }}
            />
          </div>
        )}
      </div>

      <p className="mt-4 text-sm text-ink-faint">
        Un clic pose une note, les suivants la changent :{" "}
        <span className="text-ink">clair</span> note,{" "}
        <span className="text-accent">ambre</span> accent,{" "}
        <span className="text-ink-muted">gris</span> note fantôme (caisse
        claire) ou charley ouverte.
      </p>

      <Rangement groove={groove} onOpenLesson={onOpenLesson} />
    </section>
  );
}

/** Range le rythme dans une leçon, où il se travaille comme les autres. */
function Rangement({
  groove,
  onOpenLesson,
}: {
  groove: Groove;
  onOpenLesson: (id: string) => void;
}) {
  const progress = useAllProgress();
  const [niveau, setNiveau] = useState(niveaux[0].numero);
  const lecons = niveaux.find((n) => n.numero === niveau)?.lessons ?? [];
  const [lecon, setLecon] = useState(lecons[0]?.id ?? "");
  const rangeDans = Object.values(progress)
    .filter((p) => p.rythmes.some((r) => r.grooveId === groove.id))
    .map((p) => p.lessonId);
  const titre = (id: string) =>
    progress[id]?.titre ?? getLesson(id)?.titre ?? "";

  return (
    <div className="mt-6 border-t border-line-soft pt-5">
      <h2 className={LABEL}>Ranger dans une leçon</h2>
      {rangeDans.length > 0 && (
        <p className="mt-2 text-sm text-ink-muted">
          Déjà rangé dans{" "}
          {rangeDans.map((id, i) => (
            <span key={id}>
              {i > 0 && ", "}
              <button
                type="button"
                onClick={() => onOpenLesson(id)}
                className="font-semibold text-accent hover:text-accent-bright"
              >
                la leçon {id}
              </button>
            </span>
          ))}
          .
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <select
          aria-label="Niveau"
          value={niveau}
          onChange={(e) => {
            const numero = Number(e.target.value);
            setNiveau(numero);
            setLecon(
              niveaux.find((n) => n.numero === numero)?.lessons[0]?.id ?? "",
            );
          }}
          className={CHAMP}
        >
          {niveaux.map((n) => (
            <option key={n.numero} value={n.numero}>
              Niveau {n.numero}
            </option>
          ))}
        </select>
        <select
          aria-label="Leçon"
          value={lecon}
          onChange={(e) => setLecon(e.target.value)}
          className={cn(CHAMP, "min-w-0 max-w-sm flex-1")}
        >
          {lecons.map((l) => (
            <option key={l.id} value={l.id}>
              {l.id} {titre(l.id) && `— ${titre(l.id)}`}
            </option>
          ))}
        </select>
        {rangeDans.includes(lecon) ? (
          <span className="text-sm text-ink-faint">Déjà dans cette leçon</span>
        ) : (
          <button
            type="button"
            onClick={() => progressStore.rangerGroove(groove.id, lecon)}
            className={BOUTON}
          >
            Ranger dans la leçon {lecon}
          </button>
        )}
      </div>
    </div>
  );
}
