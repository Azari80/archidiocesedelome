// Édition publique du 249a. Les mandats des conseils sont gérés séparément.
import records from "./decret249a.json";

export const institution = (place: string) => records.filter(r => r.place === place);
export const equipe = (place: string) =>
  institution(place).map(r => r.name + " · " + r.role).join(" / ");
export const formation = Array.from(new Set(records.filter(r => r.category === "Formation").map(r => r.place)))
  .map(title => ({
    title,
    lead: (title.includes("UCAO-UUT") ? "R.P. Charles KUZO · Secrétaire général / " : "") + equipe(title),
  }));
export const zones = records.filter(r => r.category === "Coordination")
  .map(r => ({ region: r.place, responsable: r.name }));
export const hopitaux = records.filter(r => /^(CHU |CHR )/.test(r.place))
  .map(r => ({name:r.name, role:r.role + " · " + r.place}));
