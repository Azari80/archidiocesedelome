/** Le statut explicite prime toujours sur la date de publication. */
export function resolveArticlePublication(
  status: string,
  localDate: string,
  previous: { status: string; published_at: string | null } | null,
  now = new Date(),
): { status: "draft" | "published"; published_at: string | null } {
  if (status === "draft") return { status, published_at: null };
  if (status !== "published") throw new Error("Statut de publication invalide.");
  let date: Date;
  if (localDate) {
    date = new Date(localDate);
  } else if (previous?.status === "published" && previous.published_at) {
    date = new Date(previous.published_at);
  } else {
    date = now;
  }
  if (!Number.isFinite(date.getTime())) throw new Error("Date de publication invalide.");
  return { status, published_at: date.toISOString() };
}
