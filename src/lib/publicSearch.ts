// Only compare display text. Never use search normalization to merge identities.
function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/œ/g, "oe").replace(/æ/g, "ae")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function publicSearch(query: string) {
  const words = normalize(query).split(" ").filter(Boolean);
  return (...fields: (string | null | undefined)[]) => {
    const text = normalize(fields.join(" "));
    return words.every(word => text.includes(word));
  };
}
