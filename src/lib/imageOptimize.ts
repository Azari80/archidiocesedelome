/**
 * Optimisation automatique des images avant téléversement.
 *
 * Toute photo envoyée depuis l'espace d'administration est redimensionnée
 * (largeur maximale 1 600 px) puis convertie en WebP dans le navigateur de
 * l'administrateur. Seul le fichier allégé est publié : l'original lourd
 * (souvent 2 à 3 Mo) n'est jamais stocké.
 */

export const MAX_IMAGE_WIDTH = 1600;
export const WEBP_QUALITY = 0.82;

/** Formats qu'on ne convertit pas : animations et vectoriel perdraient leur nature. */
const PASSTHROUGH_TYPES = new Set(["image/gif", "image/svg+xml"]);

export type OptimizeResult = {
  file: File;
  converted: boolean;
  originalBytes: number;
  finalBytes: number;
};

/** Dimensions cibles : réduit seulement, ne grossit jamais, conserve le ratio. */
export const computeTargetSize = (
  width: number,
  height: number,
  maxWidth: number = MAX_IMAGE_WIDTH,
): { width: number; height: number } => {
  if (width <= 0 || height <= 0) return { width, height };
  if (width <= maxWidth) return { width, height };
  const ratio = maxWidth / width;
  return { width: maxWidth, height: Math.max(1, Math.round(height * ratio)) };
};

/** Nom de fichier propre, sans accents ni caractères spéciaux, extension remplacée. */
export const toSafeBaseName = (fileName: string): string => {
  const withoutExt = fileName.replace(/\.[^.]+$/, "");
  const cleaned = withoutExt
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9\-_]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 60);
  return cleaned || "image";
};

const loadBitmap = async (file: File): Promise<{ source: CanvasImageSource; width: number; height: number; close: () => void }> => {
  if (typeof createImageBitmap === "function") {
    try {
      // "from-image" applique l'orientation EXIF des photos de téléphone.
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
      return { source: bmp, width: bmp.width, height: bmp.height, close: () => bmp.close() };
    } catch {
      /* repli ci-dessous */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    return { source: img, width: img.naturalWidth, height: img.naturalHeight, close: () => {} };
  } finally {
    URL.revokeObjectURL(url);
  }
};

const canvasToBlob = (canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> =>
  new Promise((resolve) => canvas.toBlob(resolve, type, quality));

/**
 * Redimensionne et convertit une image en WebP.
 * En cas d'échec (format illisible, navigateur trop ancien), renvoie l'original :
 * un téléversement ne doit jamais être bloqué par l'optimisation.
 */
export const optimizeImage = async (
  file: File,
  options: { maxWidth?: number; quality?: number } = {},
): Promise<OptimizeResult> => {
  const keep: OptimizeResult = { file, converted: false, originalBytes: file.size, finalBytes: file.size };

  if (!file.type.startsWith("image/") || PASSTHROUGH_TYPES.has(file.type)) return keep;
  if (typeof document === "undefined") return keep;

  try {
    const { source, width, height, close } = await loadBitmap(file);
    const target = computeTargetSize(width, height, options.maxWidth ?? MAX_IMAGE_WIDTH);

    const canvas = document.createElement("canvas");
    canvas.width = target.width;
    canvas.height = target.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      close();
      return keep;
    }
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, 0, 0, target.width, target.height);
    close();

    const blob = await canvasToBlob(canvas, "image/webp", options.quality ?? WEBP_QUALITY);
    // Certains navigateurs anciens ignorent WebP et renvoient du PNG : on garde alors l'original.
    if (!blob || blob.type !== "image/webp") return keep;

    // Une image déjà petite et déjà en WebP peut grossir : on garde la plus légère.
    const alreadySmallerWebp = file.type === "image/webp" && file.size <= blob.size && target.width === width;
    if (alreadySmallerWebp) return keep;

    const optimized = new File([blob], `${toSafeBaseName(file.name)}.webp`, {
      type: "image/webp",
      lastModified: Date.now(),
    });
    return { file: optimized, converted: true, originalBytes: file.size, finalBytes: optimized.size };
  } catch {
    return keep;
  }
};

export const formatBytes = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} Mo`;
};
