import { publicSearch } from "@/lib/publicSearch";
import records from "./decret249a.json";
import { curieDiocesaine, officeLiturgie } from "./diocese";

export type Entry = {
  name:string; place:string; category:string; role:string; page?:number; slug?:string;
};
export const appointments: Entry[] = [
  ...records,
  ...curieDiocesaine.flatMap(section => (section.members ?? []).map(member => ({
    name: member.name, role: member.role, place: section.title, category: "Curie", page: 2,
  }))),
  ...officeLiturgie.members.map(member => ({
    name: member.name, role: member.role.split(" — ").pop()!,
    place: "Office de la liturgie", category: "Curie", page: 3,
  })),
];
const roles: Record<string,string> = {
  cure:"Curé", administrateur:"Administrateur", pretre:"Prêtre",
  vicaire:"Vicaire", diacre:"Diacre", religieux:"Religieux",
};
type Parish = { name:string; slug:string; paroisse_clergy:{
  full_name:string; role:string; fonction_canonique:string|null;
}[] };
export function localEntries(rows: Parish[]): Entry[] {
  return rows.flatMap(p => p.paroisse_clergy.map(m => ({
    name: m.full_name, role: m.fonction_canonique || roles[m.role] || m.role,
    category: "Paroisses", place:p.name, slug:p.slug,
  })));
}

export function searchEntries(entries:Entry[], query:string, category:string) {
  const matches = publicSearch(query);
  return entries.filter(e => {
    if (category && e.category !== category) return false;
    return matches(e.name, e.role, e.place, e.category);
  }).sort((a,b) => a.name.replace(/^(T\.R\.P\.|R\.P\.|Abbé|Mgr) /,"")
    .localeCompare(b.name.replace(/^(T\.R\.P\.|R\.P\.|Abbé|Mgr) /,""),"fr"));
}
