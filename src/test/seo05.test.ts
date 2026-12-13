import xml from "../../public/sitemap.xml?raw";
import { describe, it, expect } from "vitest";
import { socialImage } from "@/components/Seo";

describe("Référencement de Lomé", () => {
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]));
  it("réserve le plan aux URL publiques uniques du domaine officiel", () => {
    expect(new Set(urls.map(u => u.href)).size).toBe(urls.length);
    for (const u of urls) {
      expect(u.origin).toBe("https://archidiocesedelome.tg");
      expect(u.pathname).not.toMatch(/^\/(admin|auth|reinitialiser-mot-de-passe|mediatheque)(\/|$)/);
      expect(u.search + u.hash).toBe("");
    }
  });
  it("référence l’annuaire, les structures et les articles historiques", () => {
    expect(urls.some(u => u.pathname === "/organisation/annuaire")).toBe(true);
    expect(urls.filter(u => u.pathname.startsWith("/paroisses/")).length).toBeGreaterThanOrEqual(138);
    expect(urls.some(u => u.pathname === "/actualites/prise-de-possession-canonique-2026")).toBe(true);
  });
  it("résout les images relatives et utilise une image de repli", () => {
    expect(socialImage("/assets/test.webp")).toBe("https://archidiocesedelome.tg/assets/test.webp");
    expect(socialImage("https://[")).toBe(socialImage());
    expect(socialImage("data:,")).toBe(socialImage());
  });
});
