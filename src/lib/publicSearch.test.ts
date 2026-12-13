import { expect, it } from "vitest";
import { publicSearch } from "./publicSearch";

it("reconnaît accents, ligatures, apostrophes et traits d’union", () => {
  expect(publicSearch("oeuvres de l'eglise")("Œuvres de l’Église")).toBe(true);
  expect(publicSearch("saint paul")("Saint-Paul")).toBe(true);
});
it("cherche les mots dans plusieurs champs indépendamment de leur ordre", () => {
  expect(publicSearch(" tove   michel ")("Saint Michel", null, "Mission Tové")).toBe(true);
  expect(publicSearch("tove pierre")("Saint Michel", "Mission Tové")).toBe(false);
});
it("conserve les caractères éwé et les recherches vides", () => {
  expect(publicSearch("ɛ")("é")).toBe(false);
  expect(publicSearch("  ")("Paroisse")).toBe(true);
});
