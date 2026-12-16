import { describe, expect, it } from "vitest";
import { isMission08GooglePreview } from "@/lib/mission08GooglePreview";

const branch = "webgeny/mission-08-final";
const branchHost = "archidiocesedelome-git-webgeny-mission-844c8b-azari80s-projects.vercel.app";
const generatedHost = "archidiocesedelome-ksx2ckgua-azari80s-projects.vercel.app";
const env = { VITE_VERCEL_ENV: "preview", VITE_VERCEL_GIT_COMMIT_REF: branch, VITE_VERCEL_URL: generatedHost };

describe("Mission 08 — sélection du fournisseur Google limitée à la préproduction", () => {
  it("accepte l'alias Git de préproduction confirmé avec ou sans les variables automatiques", () => {
    expect(isMission08GooglePreview("https://" + branchHost, env)).toBe(true);
    expect(isMission08GooglePreview("https://" + branchHost, {})).toBe(true);
  });
  it("accepte l'URL immuable uniquement avec les métadonnées de la mission", () => {
    expect(isMission08GooglePreview("https://" + generatedHost, env)).toBe(true);
    expect(isMission08GooglePreview("https://" + generatedHost, {})).toBe(false);
    expect(isMission08GooglePreview("https://archidiocesedelome-another-azari80s-projects.vercel.app", env)).toBe(false);
  });
  it.each(["https://archidiocesedelome.tg", "https://www.archidiocesedelome.tg", "https://archidiocesedelome.vercel.app", "https://archidiocesedelome-azari80s-projects.vercel.app", "https://id-preview--0b869da4-c3b2-48f2-a210-9c3175a73a68.lovable.app", "http://localhost:8080", "https://" + branchHost + ".example.invalid", "http://" + branchHost])("préserve le parcours Lovable sur %s", (origin) => {
    expect(isMission08GooglePreview(origin, env)).toBe(false);
  });
  it("refuse un build de production et une autre branche, même sur l'alias", () => {
    expect(isMission08GooglePreview("https://" + branchHost, { ...env, VITE_VERCEL_ENV: "production" })).toBe(false);
    expect(isMission08GooglePreview("https://" + branchHost, { ...env, VITE_VERCEL_GIT_COMMIT_REF: "main" })).toBe(false);
  });
});
