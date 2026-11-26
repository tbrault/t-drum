import { useState } from "react";
import { allLessons, getLesson } from "@/content";
import { STATUTS } from "@/lib/meta";
import { revisionsDues } from "@/lib/revision";
import { suggestions } from "@/lib/suggestion";
import { useAujourdhui } from "@/lib/useAujourdhui";
import { cn } from "@/lib/utils";
import { useAllProgress, useSessions } from "@/progress/store";
import { StatutBadge } from "./StatutControl";

/** Au-delà, les révisions sont repliées derrière « Voir les autres ». */
const REVISIONS_VISIBLES = 5;

const TITRE =
  "mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-faint";

/**
 * Bloc « Aujourd'hui » de l'accueil : les leçons à réviser (la plus urgente
 * d'abord, teintées selon leur statut) et les leçons proposées pour la
 * séance. Absent quand il n'y a rien à proposer.
 */
export function Aujourdhui({
  onOpenLesson,
}: {
  onOpenLesson: (id: string) => void;
}) {
  const progress = useAllProgress();
  const sessions = useSessions();
  const [toutVoir, setToutVoir] = useState(false);

  const today = useAujourdhui();

  const dues = revisionsDues(progress, today);
  const aTravailler = suggestions(allLessons, progress, sessions, today);
  if (dues.length === 0 && aTravailler.length === 0) return null;

  const visibles = toutVoir ? dues : dues.slice(0, REVISIONS_VISIBLES);
  const cachees = dues.length - visibles.length;
  const titreDe = (id: string) => progress[id]?.titre || getLesson(id)?.titre;
  const resume = [
    dues.length > 0 && `${dues.length} révision${dues.length > 1 ? "s" : ""}`,
    aTravailler.length > 0 &&
      `${aTravailler.length} leçon${aTravailler.length > 1 ? "s" : ""} à travailler`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <section className="card mt-7 rounded-2xl p-6">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="font-display text-xl font-extrabold text-ink">
          Aujourd'hui
        </h2>
        <span className="font-mono text-xs text-ink-muted">{resume}</span>
      </div>

      {dues.length > 0 && (
        <div>
          <h3 className={TITRE}>À réviser</h3>
          <ul className="space-y-1.5">
            {visibles.map((d) => (
              <li key={d.lessonId}>
                <Ligne
                  id={d.lessonId}
                  titre={titreDe(d.lessonId)}
                  detail={
                    d.retard === 0
                      ? "Prévue aujourd'hui"
                      : `En retard de ${d.retard} jour${d.retard > 1 ? "s" : ""}`
                  }
                  onOpen={onOpenLesson}
                  className={cn(
                    STATUTS[d.statut].active,
                    "transition-[filter] hover:brightness-125",
                  )}
                >
                  <StatutBadge statut={d.statut} />
                </Ligne>
              </li>
            ))}
          </ul>
          {cachees > 0 && (
            <button
              type="button"
              onClick={() => setToutVoir(true)}
              className="mt-2 rounded-md px-2 py-1 font-mono text-xs uppercase tracking-wider text-ink-muted transition-colors hover:bg-hover hover:text-accent"
            >
              Voir les {cachees} autres
            </button>
          )}
        </div>
      )}

      {aTravailler.length > 0 && (
        <div className={cn(dues.length > 0 && "mt-5")}>
          <h3 className={TITRE}>À travailler</h3>
          <ul className="space-y-1.5">
            {aTravailler.map((s) => (
              <li key={s.lessonId}>
                <Ligne
                  id={s.lessonId}
                  titre={titreDe(s.lessonId)}
                  detail={s.raison}
                  onOpen={onOpenLesson}
                  className="bg-raised transition-colors hover-row"
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/** Une leçon du bloc : numéro, titre, raison, et un clic pour l'ouvrir. */
function Ligne({
  id,
  titre,
  detail,
  onOpen,
  className,
  children,
}: {
  id: string;
  titre?: string;
  detail: string;
  onOpen: (id: string) => void;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(id)}
      className={cn(
        "flex w-full items-center gap-4 rounded-lg px-4 py-2.5 text-left",
        className,
      )}
    >
      <span className="w-12 shrink-0 font-mono text-sm text-ink tabular-nums">
        {id}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm text-ink">{titre}</span>
        <span className="block truncate font-mono text-xs text-ink-muted">
          {detail}
        </span>
      </span>
      {children && <span className="w-28 shrink-0 text-right">{children}</span>}
    </button>
  );
}
