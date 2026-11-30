import { CalendarDays, Drum } from "lucide-react";
import { Aujourdhui } from "@/components/Aujourdhui";
import { NiveauCard } from "@/components/NiveauCard";
import { ProgressBar } from "@/components/ProgressBar";
import { niveaux } from "@/content";
import { totalMinutes } from "@/lib/agenda";
import { formatDuree } from "@/lib/dates";
import { globalStats, niveauStats } from "@/lib/stats";
import { useAllProgress, useNiveauTitres, useSessions } from "@/progress/store";
import { version } from "../../package.json";

interface Props {
  onOpenNiveau: (numero: number) => void;
  onOpenLesson: (id: string) => void;
  onOpenCalendar: () => void;
  onOpenCreateur: () => void;
}

export function Dashboard({
  onOpenNiveau,
  onOpenLesson,
  onOpenCalendar,
  onOpenCreateur,
}: Props) {
  const progress = useAllProgress();
  const sessions = useSessions();
  const titres = useNiveauTitres();
  const global = globalStats(niveaux, progress);
  const temps = totalMinutes(sessions);

  return (
    <div className="mx-auto max-w-5xl px-8 py-10">
      <header className="mb-10">
        <div className="flex items-start justify-between">
          <h1 className="font-display text-5xl font-extrabold tracking-tight text-ink">
            T-<span className="text-accent">Drum</span>
          </h1>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onOpenCreateur}
              className="inline-flex items-center gap-2 card rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink-muted transition-colors hover:bg-hover hover:text-accent"
            >
              <Drum className="h-4 w-4" /> Créateur de rythmes
            </button>
            <button
              type="button"
              onClick={onOpenCalendar}
              className="inline-flex items-center gap-2 card rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink-muted transition-colors hover:bg-hover hover:text-accent"
            >
              <CalendarDays className="h-4 w-4" /> Calendrier
            </button>
          </div>
        </div>
        <p className="mt-2 max-w-md text-sm text-ink-muted">
          Suivi de progression — formation batterie. Niveaux 7 à 23, trois
          volumes.
        </p>

        <Aujourdhui onOpenLesson={onOpenLesson} />

        <div className="card mt-7 rounded-2xl p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-baseline gap-6">
              <Stat value={String(global.validees)} label="validées" />
              <Stat
                value={String(global.maitrisees)}
                label="maîtrisées"
                accent="master"
              />
              <Stat
                value={String(global.enCours)}
                label="en cours"
                accent="wip"
              />
              <Stat
                value={formatDuree(temps)}
                label="pratiqué"
                accent="faint"
              />
            </div>
            <div className="text-right">
              <div className="font-display text-4xl font-extrabold text-accent tabular-nums">
                {global.pct}
                <span className="text-xl text-accent-dim">%</span>
              </div>
              <div className="font-mono text-xs uppercase tracking-widest text-ink-faint">
                progression
              </div>
            </div>
          </div>
          <ProgressBar stats={global} className="mt-5 h-2.5" />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {niveaux.map((niveau) => (
          <NiveauCard
            key={niveau.numero}
            niveau={niveau}
            titre={titres[niveau.numero] ?? niveau.titre}
            stats={niveauStats(niveau, progress)}
            onOpen={onOpenNiveau}
          />
        ))}
      </div>

      <footer className="mt-12 text-center font-mono text-xs tracking-widest text-ink-faint">
        T-Drum v{version}
      </footer>
    </div>
  );
}

function Stat({
  value,
  label,
  accent = "accent",
}: {
  value: string;
  label: string;
  accent?: "accent" | "wip" | "master" | "faint";
}) {
  const color =
    accent === "wip"
      ? "text-wip"
      : accent === "master"
        ? "text-master"
        : accent === "faint"
          ? "text-ink"
          : "text-done";
  return (
    <div>
      <div
        className={`font-display text-3xl font-extrabold tabular-nums ${color}`}
      >
        {value}
      </div>
      <div className="font-mono text-xs uppercase tracking-widest text-ink-faint">
        {label}
      </div>
    </div>
  );
}
