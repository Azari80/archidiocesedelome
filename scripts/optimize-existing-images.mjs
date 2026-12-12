#!/usr/bin/env node
/**
 * Convertit en WebP les images DÉJÀ publiées dans le stockage Supabase (bucket archidiocese-media)
 * et met à jour les liens dans la base de données.
 *
 * - Les originaux ne sont JAMAIS supprimés : en cas de problème, il suffit de remettre l'ancien lien.
 * - Par défaut le script ne modifie rien (simulation). Ajouter --apply pour appliquer.
 *
 * Utilisation (sur votre ordinateur, jamais dans le dépôt) :
 *   npm install --no-save sharp
 *   export SUPABASE_URL="https://xxxx.supabase.co"
 *   export SUPABASE_SERVICE_ROLE_KEY="..."        # clé SECRÈTE : Supabase > Project Settings > API
 *   node scripts/optimize-existing-images.mjs            # simulation
 *   node scripts/optimize-existing-images.mjs --apply    # conversion réelle
 *
 * Sous Windows PowerShell : $env:SUPABASE_URL="..." ; $env:SUPABASE_SERVICE_ROLE_KEY="..."
 */
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";

const BUCKET = "archidiocese-media";
const MAX_WIDTH = 1600;
const QUALITY = 82;
const APPLY = process.argv.includes("--apply");

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Définissez SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY avant de lancer le script.");
  process.exit(1);
}
const supabase = createClient(url, key, { auth: { persistSession: false } });
const PUBLIC_PREFIX = `${url.replace(/\/$/, "")}/storage/v1/object/public/${BUCKET}/`;

/** table -> colonnes contenant une URL (texte) ou une liste d'URL (tableau / JSON). */
const TARGETS = {
  articles: ["cover_image_url", "gallery_urls", "content"],
  events: ["image_url", "gallery_images"],
  gallery_photos: ["image_url"],
  media: ["url", "thumbnail_url"],
  nominations: ["cover_image_url"],
  archbishop_posts: ["cover_image_url"],
  paroisses: ["image_url"],
  live_streams: ["thumbnail_url"],
};

const isConvertible = (path) => /\.(jpe?g|png)$/i.test(path);
const toOptimizedPath = (path) => `optimized/${path.replace(/\.(jpe?g|png)$/i, "")}.webp`;
const pathFromUrl = (u) => (typeof u === "string" && u.startsWith(PUBLIC_PREFIX) ? decodeURIComponent(u.slice(PUBLIC_PREFIX.length).split("?")[0]) : null);

const converted = new Map(); // ancienne URL -> nouvelle URL
let savedBytes = 0;
let failures = 0;

const convert = async (oldUrl) => {
  if (converted.has(oldUrl)) return converted.get(oldUrl);
  const path = pathFromUrl(oldUrl);
  if (!path || !isConvertible(path)) return null;
  const newPath = toOptimizedPath(path);
  const newUrl = `${PUBLIC_PREFIX}${newPath.split("/").map(encodeURIComponent).join("/")}`;
  try {
    const { data: blob, error } = await supabase.storage.from(BUCKET).download(path);
    if (error) throw error;
    const input = Buffer.from(await blob.arrayBuffer());
    const output = await sharp(input).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 5 }).toBuffer();
    if (output.length >= input.length) {
      console.log(`  = ${path} : déjà léger, ignoré`);
      converted.set(oldUrl, null);
      return null;
    }
    savedBytes += input.length - output.length;
    console.log(`  ${APPLY ? "→" : "~"} ${path}  ${(input.length / 1024) | 0} Ko → ${(output.length / 1024) | 0} Ko`);
    if (APPLY) {
      const { error: upErr } = await supabase.storage.from(BUCKET).upload(newPath, output, {
        contentType: "image/webp",
        cacheControl: "31536000",
        upsert: true,
      });
      if (upErr) throw upErr;
    }
    converted.set(oldUrl, newUrl);
    return newUrl;
  } catch (e) {
    failures++;
    console.error(`  ! ${path} : ${e.message ?? e}`);
    converted.set(oldUrl, null);
    return null;
  }
};

const URL_IN_TEXT = new RegExp(`${PUBLIC_PREFIX.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}[^\\s)"'<>\\]]+`, "g");

const rewriteValue = async (value) => {
  if (typeof value === "string") {
    const matches = value.match(URL_IN_TEXT) ?? [];
    let next = value;
    for (const m of new Set(matches)) {
      const repl = await convert(m);
      if (repl) next = next.split(m).join(repl);
    }
    return next;
  }
  if (Array.isArray(value)) return Promise.all(value.map(rewriteValue));
  return value;
};

for (const [table, columns] of Object.entries(TARGETS)) {
  const { data: rows, error } = await supabase.from(table).select(["id", ...columns].join(","));
  if (error) {
    console.error(`${table} : lecture impossible (${error.message})`);
    continue;
  }
  console.log(`\n${table} : ${rows.length} ligne(s)`);
  for (const row of rows) {
    const patch = {};
    for (const col of columns) {
      const before = row[col];
      if (before == null) continue;
      const after = await rewriteValue(before);
      if (JSON.stringify(after) !== JSON.stringify(before)) patch[col] = after;
    }
    if (APPLY && Object.keys(patch).length) {
      const { error: updErr } = await supabase.from(table).update(patch).eq("id", row.id);
      if (updErr) {
        failures++;
        console.error(`  ! ${table}#${row.id} : ${updErr.message}`);
      }
    }
  }
}

console.log(`\n${APPLY ? "Terminé" : "Simulation terminée"} : ${[...converted.values()].filter(Boolean).length} image(s) ${APPLY ? "converties" : "à convertir"}, ` +
  `${(savedBytes / 1048576).toFixed(1)} Mo ${APPLY ? "économisés" : "économisables"}, ${failures} erreur(s).`);
if (!APPLY) console.log("Relancez avec --apply pour appliquer. Les originaux restent conservés.");
