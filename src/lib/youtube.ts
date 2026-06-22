/** Utilitaires pour les vidéos YouTube et locales. */

/** Extrait l'identifiant d'une URL YouTube (watch, youtu.be, embed, shorts). */
export const getYouTubeId = (url: string | null | undefined): string | null => {
  if (!url) return null;
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/,
  );
  return m ? m[1] : null;
};

export const isYouTube = (url: string | null | undefined): boolean =>
  Boolean(getYouTubeId(url));

/** Miniature YouTube haute qualité. */
export const youTubeThumb = (url: string | null | undefined): string | null => {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
};

/** URL d'intégration (iframe) YouTube. */
export const youTubeEmbed = (url: string | null | undefined): string | null => {
  const id = getYouTubeId(url);
  return id ? `https://www.youtube.com/embed/${id}` : null;
};
