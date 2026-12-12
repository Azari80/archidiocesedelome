import { expect,it } from "vitest";
import { appointments, localEntries, searchEntries } from "../data/annuaire";
import { formation, hopitaux, zones } from "../data/responsabilites";
it("sépare les rubriques du décret",()=>{
  for(const [cat,n] of Object.entries({"Études":45,"Missions à l’étranger":49,"Formation":18,"Coordination":5,"Curie":15,"Autres situations":9}))
    expect(searchEntries(appointments,"",cat)).toHaveLength(n);
  expect(zones).toHaveLength(5);
});
it("conserve les cumuls et accepte les accents et mots inversés",()=>{
  expect(searchEntries(appointments,"adjangba","")).toHaveLength(2);
  expect(searchEntries(appointments,"canada droit","Études")[0].name).toContain("DEWORNU");
  expect(searchEntries(appointments,"EDEH tove","Études")).toHaveLength(1);
  expect(searchEntries(appointments,"LOSSOU","").filter(x=>x.name.endsWith(" LOSSOU"))).toHaveLength(2);
});
it("harmonise le collège et les aumôneries",()=>{
  const school = formation.find(x=>x.title==="Collège Saint Joseph")!;
  for(const n of ["ADJANGBA","ATTISSO","AJAVON"]) expect(school.lead).toContain(n);
  expect(hopitaux.some(r=>r.name.includes("AMEGAN-AHO"))).toBe(true);
});
it("privilégie le titre canonique et ne crée aucune affectation",()=>{
  const rows = localEntries([{name:"Test",slug:"test",paroisse_clergy:[{full_name:"A",role:"cure",fonction_canonique:"Quasi-curé"}]},{name:"B",slug:"b",paroisse_clergy:[]}]);
  expect(rows).toHaveLength(1);
  expect(rows[0].role).toEqual("Quasi-curé");
});
