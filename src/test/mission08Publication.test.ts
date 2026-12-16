import { describe, expect, it } from "vitest";
import { resolveArticlePublication } from "@/lib/articlePublication";

describe("Mission 08 — décision éditoriale", () => {
  const now = new Date("2026-12-16T18:00:00Z");
  const futureLocal = "2026-12-19T09:00";
  const previous = { status: "published", published_at: "2026-12-01T14:31:00Z" };
  it("n'autorise pas la date à transformer un brouillon en publication", () => {
    expect(resolveArticlePublication("draft", futureLocal, null, now)).toEqual({ status: "draft", published_at: null });
  });
  it("permet le retour explicite d'un article publié au brouillon", () => {
    expect(resolveArticlePublication("draft", futureLocal, previous, now)).toEqual({ status: "draft", published_at: null });
  });
  it("programme une date future uniquement si Publié est sélectionné", () => {
    expect(resolveArticlePublication("published", futureLocal, null, now)).toEqual({ status: "published", published_at: new Date(futureLocal).toISOString() });
  });
  it("publie immédiatement en l'absence de date sur un nouvel article", () => {
    expect(resolveArticlePublication("published", "", null, now).published_at).toBe(now.toISOString());
  });
  it("préserve la date d'un article déjà publié si aucune autre date n'est choisie", () => {
    expect(resolveArticlePublication("published", "", previous, now).published_at).toBe(new Date(previous.published_at).toISOString());
  });
  it("ignore une date ancienne d'un ancien brouillon si une publication immédiate est demandée", () => {
    expect(resolveArticlePublication("published", "", { ...previous, status: "draft" }, now).published_at).toBe(now.toISOString());
  });
  it("rejette les dates invalides", () => {
    expect(() => resolveArticlePublication("published", "invalide", null, now)).toThrow("Date de publication invalide");
  });
  it("rejette les statuts inconnus", () => {
    expect(() => resolveArticlePublication("pending", "", null, now)).toThrow("Statut de publication invalide");
  });
});
