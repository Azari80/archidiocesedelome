import { supabase } from "@/integrations/supabase/client";
import { optimizeImage, toSafeBaseName, formatBytes } from "@/lib/imageOptimize";

export const MEDIA_BUCKET = "archidiocese-media";

/** Les noms sont uniques (horodatage + aléa) : un cache d'un an est donc sans risque. */
const ONE_YEAR = "31536000";

export type UploadedImage = {
  publicUrl: string;
  path: string;
  converted: boolean;
  originalBytes: number;
  finalBytes: number;
  /** Ex. « 3,1 Mo → 180 Ko », prêt à afficher dans une notification. */
  summary: string;
};

const extensionOf = (name: string) => {
  const m = name.match(/\.([a-zA-Z0-9]{1,8})$/);
  return m ? m[1].toLowerCase() : "bin";
};

/**
 * Optimise (WebP, 1 600 px maximum) puis téléverse un fichier dans le stockage public.
 * Les fichiers qui ne sont pas des images (vidéo, PDF) sont envoyés tels quels.
 * `folder` : sous-dossier optionnel, par exemple "gallery/".
 */
export const uploadOptimizedImage = async (file: File, folder = ""): Promise<UploadedImage> => {
  const result = await optimizeImage(file);
  const final = result.file;
  const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const ext = final.type === "image/webp" ? "webp" : extensionOf(final.name);
  const path = `${folder}${unique}-${toSafeBaseName(final.name)}.${ext}`;

  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, final, {
    cacheControl: ONE_YEAR,
    upsert: false,
    contentType: final.type || undefined,
  });
  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return {
    publicUrl: data.publicUrl,
    path,
    converted: result.converted,
    originalBytes: result.originalBytes,
    finalBytes: result.finalBytes,
    summary: result.converted
      ? `${formatBytes(result.originalBytes)} → ${formatBytes(result.finalBytes)} (WebP)`
      : formatBytes(result.finalBytes),
  };
};
