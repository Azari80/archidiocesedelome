import { expect, it } from "vitest";
import { formation, equipe } from "@/data/responsabilites";
import { servicesIndex } from "@/data/servicesIndex";

it("reprend l’équipe de l’UCAO-UUT sans ajouter de fonction manuellement", () => {
  const university = formation.find(item => item.title.includes("UCAO-UUT"));
  expect(university).toBeDefined();
  expect(university!.lead).toBe(equipe(university!.title));
  expect(university!.lead).not.toMatch(/KUZO\s*·\s*Secrétaire général/i);
});
it("associe chaque fiche du répertoire à une route distincte", () => {
  expect(new Set(servicesIndex.map(s => s.href)).size).toBe(servicesIndex.length);
});
