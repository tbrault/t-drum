import { Bell, ChevronRight } from "lucide-react";
import { Fragment } from "react";
import { revisionsDues } from "@/lib/revision";
import { useAujourdhui } from "@/lib/useAujourdhui";
import { cn } from "@/lib/utils";
import { useAllProgress } from "@/progress/store";

export interface Crumb {
  label: string;
  /** Absent = élément courant (non cliquable). */
  onClick?: () => void;
}

/**
 * Fil d'Ariane : navigation directe vers chaque niveau parent. À droite, une
 * alerte rappelle les révisions du jour sur toutes les pages qui l'affichent
 * (toutes sauf l'accueil) ; elle ramène à l'accueil, qui les liste.
 */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  const nbRevisions = revisionsDues(useAllProgress(), useAujourdhui()).length;
  const versAccueil = items[0]?.onClick;

  return (
    <nav className="mb-6 flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider">
      <div className="flex min-w-0 items-center gap-1.5">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={item.label}>
              {item.onClick ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="text-ink-faint transition-colors hover:text-accent"
                >
                  {item.label}
                </button>
              ) : (
                <span className={cn(last ? "text-ink" : "text-ink-faint")}>
                  {item.label}
                </span>
              )}
              {!last && <ChevronRight className="h-3 w-3 text-ink-faint/60" />}
            </Fragment>
          );
        })}
      </div>
      {nbRevisions > 0 && versAccueil && (
        <button
          type="button"
          onClick={versAccueil}
          title="Voir les leçons à réviser sur l'accueil"
          // Pastille pleine et claire : aucune étiquette de statut n'a cette
          // couleur, elle ne se confond donc avec aucune. Marges négatives :
          // elle ne grandit pas la ligne. Elle se secoue toutes les 10 secondes
          // (sauf si le Mac est réglé sur « réduire les animations »).
          className="motion-safe:animate-rappel -my-1.5 inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-3 py-1.5 font-semibold uppercase tracking-wider text-ground transition-colors hover:bg-accent-bright"
        >
          <Bell className="h-3.5 w-3.5" />
          {nbRevisions} révision{nbRevisions > 1 ? "s" : ""} à faire
        </button>
      )}
    </nav>
  );
}
