import { useSyncExternalStore } from "react";
import { todayISO } from "./dates";

/** L'app relit la date au retour au premier plan, et chaque minute. */
function abonner(prevenir: () => void): () => void {
  window.addEventListener("focus", prevenir);
  document.addEventListener("visibilitychange", prevenir);
  const minuterie = setInterval(prevenir, 60_000);
  return () => {
    window.removeEventListener("focus", prevenir);
    document.removeEventListener("visibilitychange", prevenir);
    clearInterval(minuterie);
  };
}

/**
 * Date du jour (ISO), tenue à jour : l'écran qui l'utilise se redessine quand
 * le jour change, même si l'app est restée ouverte depuis la veille. Sans ça,
 * les révisions et les leçons proposées resteraient celles d'hier.
 */
export function useAujourdhui(): string {
  return useSyncExternalStore(abonner, todayISO);
}
