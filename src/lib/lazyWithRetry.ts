import { lazy, type ComponentType } from "react";

const FLAG = "chunk-reload";

/**
 * React.lazy avec une reprise automatique : après une mise en ligne, un onglet resté ouvert
 * peut réclamer un fichier de page qui n'existe plus. On recharge alors la page une seule fois
 * pour récupérer la nouvelle version, au lieu d'afficher un écran blanc.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const lazyWithRetry = <T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) =>
  lazy(async () => {
    try {
      const mod = await factory();
      try { sessionStorage.removeItem(FLAG); } catch { /* stockage indisponible */ }
      return mod;
    } catch (error) {
      let alreadyTried = true;
      try {
        alreadyTried = sessionStorage.getItem(FLAG) === "1";
        if (!alreadyTried) sessionStorage.setItem(FLAG, "1");
      } catch { /* stockage indisponible : pas de rechargement automatique */ }
      if (!alreadyTried) {
        window.location.reload();
        return new Promise<never>(() => {});
      }
      throw error;
    }
  });
