import { Check, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { Niveau } from "@/content/types";
import { indication } from "@/lib/attendus";
import { cn } from "@/lib/utils";
import { progressStore, useAllProgress, useAttendus } from "@/progress/store";

/**
 * Attendus d'un niveau : ce qu'il faut maîtriser pour le valider. Chaque
 * ligne se coche à la main ; sous les lignes mesurables, l'app affiche ce
 * qu'elle sait déjà (en vert quand les données saisies y sont). La liste est
 * repliée en une ligne : sur la page d'un niveau, on vient d'abord chercher
 * ses leçons. Absent pour un niveau dont on ne connaît pas les attendus.
 */
export function AttendusNiveau({ niveau }: { niveau: Niveau }) {
  const progress = useAllProgress();
  const coches = useAttendus()[niveau.numero] ?? [];
  const [ouvert, setOuvert] = useState(false);
  const attendus = niveau.attendus;
  if (!attendus || attendus.length === 0) return null;

  // Seuls les attendus encore présents comptent (une case cochée orpheline
  // ne fausse pas le compteur).
  const faits = attendus.filter((a) => coches.includes(a.id)).length;
  const complet = faits === attendus.length;

  return (
    <section className="card mb-10 overflow-hidden rounded-xl">
      <button
        type="button"
        aria-expanded={ouvert}
        onClick={() => setOuvert(!ouvert)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-hover"
      >
        <ChevronRight
          className={cn(
            "h-4 w-4 shrink-0 text-ink-faint transition-transform",
            ouvert && "rotate-90",
          )}
        />
        <h2 className="flex-1 text-sm font-semibold text-ink">
          Objectifs pour valider le niveau
        </h2>
        <span
          className={cn(
            "rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wider",
            complet ? "bg-done-soft text-done" : "bg-raised text-ink-muted",
          )}
        >
          {faits} sur {attendus.length}
        </span>
      </button>

      {ouvert && (
        <ul className="px-4 pb-3">
          {attendus.map((a) => {
            const coche = coches.includes(a.id);
            const info = a.mesure && indication(a.mesure, niveau, progress);
            return (
              <li key={a.id}>
                <label className="-mx-2 flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-hover">
                  {/* Vraie case, invisible : la case dessinée la suit. */}
                  <input
                    type="checkbox"
                    checked={coche}
                    onChange={() =>
                      progressStore.toggleAttendu(niveau.numero, a.id)
                    }
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-accent",
                      coche ? "bg-done text-ground" : "well",
                    )}
                  >
                    {coche && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block text-sm leading-snug",
                        coche ? "text-ink-muted" : "text-ink",
                      )}
                    >
                      {a.texte}
                    </span>
                    {info && (
                      <span
                        className={cn(
                          "mt-1 block font-mono text-xs",
                          info.atteint ? "text-done" : "text-ink-faint",
                        )}
                      >
                        {info.texte}
                      </span>
                    )}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
