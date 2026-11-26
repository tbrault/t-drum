import { AttendusNiveau } from "@/components/AttendusNiveau";
import { Breadcrumb } from "@/components/Breadcrumb";
import { EditableTitle } from "@/components/EditableTitle";
import { LessonRow } from "@/components/LessonRow";
import { ProgressBar } from "@/components/ProgressBar";
import { getNiveau } from "@/content";
import type { Volume } from "@/content/types";
import { VOLUME_COLOR } from "@/lib/meta";
import { compte, niveauStats } from "@/lib/stats";
import { cn } from "@/lib/utils";
import {
  progressStore,
  useAllProgress,
  useNiveauTitres,
} from "@/progress/store";

interface Props {
  numero: number;
  onDashboard: () => void;
  onOpenLesson: (id: string) => void;
}

const VOLUMES: Volume[] = [2, 3, 4];

export function NiveauView({ numero, onDashboard, onOpenLesson }: Props) {
  const niveau = getNiveau(numero);
  const progress = useAllProgress();
  const titres = useNiveauTitres();

  if (!niveau) return null;
  const stats = niveauStats(niveau, progress);
  const titre = titres[niveau.numero] ?? niveau.titre ?? "";

  return (
    <div className="mx-auto max-w-5xl px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Tableau de bord", onClick: onDashboard },
          { label: `Niveau ${niveau.numero}` },
        ]}
      />

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-sm uppercase tracking-widest text-ink-faint">
              Niveau
            </span>
            <span className="font-display text-5xl font-extrabold leading-none text-ink">
              {niveau.numero}
            </span>
          </div>
          {/* Revenir au titre d'origine (ou tout effacer) retire la personnalisation. */}
          <EditableTitle
            value={titre}
            onSave={(next) =>
              progressStore.setNiveauTitre(
                niveau.numero,
                next === niveau.titre ? "" : next,
              )
            }
            className="mt-2 text-ink-muted"
          />
        </div>
        <div className="text-right">
          <div className="font-display text-3xl font-extrabold text-accent tabular-nums">
            {stats.pct}%
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-ink-faint">
            <span className={cn(stats.validees > 0 && "text-done")}>
              {compte(stats.validees, "validée")}
            </span>
            {" · "}
            <span className={cn(stats.maitrisees > 0 && "text-master")}>
              {compte(stats.maitrisees, "maîtrisée")}
            </span>
            {` · ${stats.total} leçons`}
          </div>
        </div>
      </header>
      <ProgressBar stats={stats} className="mb-10 h-2.5" />

      <AttendusNiveau niveau={niveau} />

      <div className="space-y-8">
        {VOLUMES.map((vol) => {
          const lessons = niveau.lessons
            .filter((l) => l.volume === vol)
            .sort((a, b) => a.numero - b.numero);
          if (lessons.length === 0) return null;
          return (
            <section key={vol}>
              <div className="mb-3 flex items-center gap-3">
                <h2
                  className={cn(
                    "font-mono text-sm font-semibold uppercase tracking-widest",
                    VOLUME_COLOR[vol],
                  )}
                >
                  Volume {vol}
                </h2>
                <span className="font-mono text-xs text-ink-faint">
                  {lessons.length} leçons
                </span>
                <div className="h-px flex-1 bg-line-soft" />
              </div>
              <div className="card overflow-hidden rounded-xl">
                {lessons.map((lesson) => (
                  <LessonRow
                    key={lesson.id}
                    lesson={lesson}
                    onOpen={onOpenLesson}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
