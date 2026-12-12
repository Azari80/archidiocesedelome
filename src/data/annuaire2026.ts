export const aliases: Record<string,string> = {
  "quasi-paroisse-saint-michel-archange-koudassi": "qp-st-michel-koudassi",
  "quasi-paroisse-christ-roi-apessito": "qp-christ-roi-apessito",
  "quasi-paroisse-sainte-therese-de-l-enfant-jesus-et-de-la-sainte-face-akepe": "qp-ste-therese-akepe",
  "communaute-chretienne-saint-jean-baptiste-tedo-ananissime": "cc-st-jean-baptiste-tedo"
};
type Member = { full_name:string; fonction_canonique?:string|null; role?:string; id?:string|number };
export function publishedTeam(rows:Member[]):Member[] {
  const rank = (m:Member) => /^(Curé|Quasi-curé|Administrateur)/i.test(m.fonction_canonique || m.role || "") ||
    (!m.fonction_canonique && m.role==="cure") ? 0 : 1;
  return [...rows].sort((a,b)=>rank(a)-rank(b));
}
