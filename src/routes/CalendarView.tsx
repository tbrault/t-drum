import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Calendar } from "@/components/Calendar";
import { allLessons, getLesson } from "@/content";
import { minutesByDay, sessionsForDay } from "@/lib/agenda";
import { formatDuree, formatLong, formatMonth } from "@/lib/dates";
import { STATUTS } from "@/lib/meta";
import { nextDueISO } from "@/lib/revision";
import { estAcquise, type StatutAcquis } from "@/lib/statut";
import { useAujourdhui } from "@/lib/useAujourdhui";
import { cn } from "@/lib/utils";
import { useAllProgress, useSessions } from "@/progress/store";

interface Props {
  onDashboard: () => void;
  onOpenLesson: (id: string) => void;
}

export function CalendarView({ onDashboard, onOpenLesson }: Props) {
  const sessions = useSessions();
  const progress = useAllProgress();
  const today = useAujourdhui();
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month0, setMonth0] = useState(now.getMonth());
  const [selected, setSelected] = useState<string | null>(today);

  const perDay = useMemo(() => minutesByDay(sessions), [sessions]);

  // Échéances de révision par jour : la leçon et son statut (validée ou
  // maîtrisée), qui donne sa couleur.
  const dueByDay = useMemo(() => {
    const map: Record<string, { id: string; statut: StatutAcquis }[]> = {};
    for (const lesson of allLessons) {
      const p = progress[lesson.id];
      if (!p || !estAcquise(p.statut)) continue;
      const due = nextDueISO(p);
      if (!due) continue;
      if (!map[due]) map[due] = [];
      map[due].push({ id: lesson.id, statut: p.statut });
    }
    return map;
  }, [progress]);
  // Par jour, les statuts présents (un point de couleur chacun).
  const dueDays = useMemo(() => {
    const map: Record<string, StatutAcquis[]> = {};
    for (const [jour, dues] of Object.entries(dueByDay)) {
      map[jour] = (["validee", "maitrisee"] as const).filter((statut) =>
        dues.some((d) => d.statut === statut),
      );
    }
    return map;
  }, [dueByDay]);

  function shift(delta: number) {
    const m = month0 + delta;
    const d = new Date(year, m, 1);
    setYear(d.getFullYear());
    setMonth0(d.getMonth());
  }

  /** Titre affiché d'une leçon : le personnalisé, sinon celui d'origine. */
  const titreDe = (id: string) => progress[id]?.titre || getLesson(id)?.titre;

  const daySessions = selected ? sessionsForDay(sessions, selected) : [];
  const dayDue = selected ? (dueByDay[selected] ?? []) : [];

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Tableau de bord", onClick: onDashboard },
          { label: "Calendrier" },
        ]}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section>
          <div className="mb-5 flex items-center justify-between">
            <h1 className="font-display text-2xl font-extrabold text-ink">
              {formatMonth(year, month0)}
            </h1>
            <div className="flex gap-2">
              <NavBtn onClick={() => shift(-1)}>
                <ChevronLeft className="h-4 w-4" />
              </NavBtn>
              <NavBtn onClick={() => shift(1)}>
                <ChevronRight className="h-4 w-4" />
              </NavBtn>
            </div>
          </div>
          <Calendar
            year={year}
            month0={month0}
            minutesByDay={perDay}
            dueDays={dueDays}
            today={today}
            selected={selected}
            onSelect={setSelected}
          />
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-faint">
            <span>Révision prévue :</span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-done" /> leçon
              validée
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-master" /> leçon
              maîtrisée
            </span>
          </p>
        </section>

        <aside>
          <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-faint">
            {selected ? formatLong(selected) : "—"}
          </h2>

          {daySessions.length === 0 && dayDue.length === 0 && (
            <p className="text-sm text-ink-faint">Rien ce jour-là.</p>
          )}

          {daySessions.length > 0 && (
            <div className="mb-5">
              <div className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-dim">
                Pratique
              </div>
              <ul className="space-y-1.5">
                {daySessions.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(s.lessonId)}
                      className="card flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors hover-row"
                    >
                      <span className="flex min-w-0 items-baseline gap-2">
                        <span className="shrink-0 font-mono text-sm text-ink">
                          {s.lessonId}
                        </span>
                        <span className="truncate text-sm text-ink-muted">
                          {titreDe(s.lessonId)}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-xs text-ink-muted tabular-nums">
                        {formatDuree(s.minutes)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {dayDue.length > 0 && (
            <div>
              <div className="mb-2 font-mono text-xs uppercase tracking-wider text-ink-faint">
                À réviser
              </div>
              <ul className="space-y-1.5">
                {dayDue.map(({ id, statut }) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(id)}
                      className={cn(
                        "flex w-full items-baseline gap-2 rounded-lg px-3 py-2 text-left transition-[filter] hover:brightness-125",
                        STATUTS[statut].active,
                      )}
                    >
                      <span className="shrink-0 font-mono text-sm text-ink">
                        {id}
                      </span>
                      <span className="truncate text-sm text-ink-muted">
                        {titreDe(id)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function NavBtn({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="card flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-hover hover:text-accent"
    >
      {children}
    </button>
  );
}
