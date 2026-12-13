// Génération explicite hors compilation. N'utilise que l'API publique, sans compte.
import { readFile, writeFile, rename } from "node:fs/promises";
import { loadEnv } from "vite";
const env = loadEnv("production", process.cwd(), "VITE_");
const site = "https://archidiocesedelome.tg";
const app = await readFile("src/App.tsx", "utf8");
const paths = new Set([...app.matchAll(/<Route path="(\/[^":]*)"/g)].map(m => m[1])
  .filter(p => !/^\/(admin|auth|reinitialiser-mot-de-passe|mediatheque)(\/|$)/.test(p)));
async function published(table, prefix) {
  const endpoint = new URL("/rest/v1/" + table, env.VITE_SUPABASE_URL);
  endpoint.searchParams.set("select", "slug");
  endpoint.searchParams.set("status", "eq.published");
  endpoint.searchParams.set("order", "slug.asc");
  if (table === "articles") endpoint.searchParams.set("published_at", "lte." + new Date().toISOString());
  const response = await fetch(endpoint, { headers: { apikey: env.VITE_SUPABASE_PUBLISHABLE_KEY, Prefer: "count=exact" } });
  if (!response.ok) throw Error(table + " HTTP " + response.status);
  const rows = await response.json();
  if (!rows.length || rows.length !== Number(response.headers.get("content-range")?.split("/")[1])) {
    throw Error("Réponse vide ou partielle pour " + table);
  }
  for (const { slug } of rows) {
    if (typeof slug !== "string" || !slug.trim() || /[/\\?#]|^\.{1,2}$/.test(slug)) throw Error("Adresse invalide");
    paths.add(prefix + encodeURIComponent(slug));
  }
}
// Les cinq articles historiques ont aussi une page locale, même sans enregistrement distant.
const archives = await readFile("src/data/articles.ts", "utf8");
for (const [, slug] of archives.matchAll(/slug:\s*"([^"]+)"/g)) paths.add("/actualites/" + encodeURIComponent(slug));
await published("paroisses", "/paroisses/");
await published("articles", "/actualites/");
const xml = ['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...[...paths].sort().map(p => '  <url><loc>' + site + p.replaceAll("&", "&amp;") + '</loc></url>'), '</urlset>', ''].join("\n");
await writeFile("public/sitemap.xml.tmp", xml);
await rename("public/sitemap.xml.tmp", "public/sitemap.xml");
console.log(paths.size, "URL publiques");
