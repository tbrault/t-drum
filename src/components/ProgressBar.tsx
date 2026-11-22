import type { Stats } from "@/lib/stats";
import { cn } from "@/lib/utils";

interface Props {
  stats: Stats;
  className?: string;
}

/**
 * Barre de progression en trois morceaux, aux couleurs des statuts : les
 * leçons maîtrisées (bleu), validées (vert) puis en cours (ambre). Une leçon
 * en cours compte pour moitié, comme dans le pourcentage affiché à côté :
 * la longueur totale de la barre est ce pourcentage.
 */
export function ProgressBar({ stats, className }: Props) {
  const { total, maitrisees, validees, enCours } = stats;
  const part = (n: number) => (total === 0 ? 0 : (n / total) * 100);
  const morceaux = [
    { cle: "maitrisee", couleur: "bg-master", largeur: part(maitrisees) },
    { cle: "validee", couleur: "bg-done", largeur: part(validees) },
    { cle: "en-cours", couleur: "bg-wip", largeur: part(enCours * 0.5) },
  ].filter((m) => m.largeur > 0);

  return (
    <div
      title={`${maitrisees} maîtrisée${maitrisees > 1 ? "s" : ""}, ${validees} validée${validees > 1 ? "s" : ""}, ${enCours} en cours sur ${total}`}
      className={cn(
        "flex h-2 w-full overflow-hidden rounded-full bg-raised",
        className,
      )}
    >
      {morceaux.map((m) => (
        <div
          key={m.cle}
          // Largeur minimale : un morceau reste visible même pour 1 leçon
          // sur 300.
          className={cn(
            "h-full min-w-1 transition-[width] duration-500 ease-out",
            m.couleur,
          )}
          style={{ width: `${m.largeur}%` }}
        />
      ))}
    </div>
  );
}
