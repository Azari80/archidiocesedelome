import { selectFrontPage } from "./frontPage";

export type Story = {
  title: string;
  slug: string;
  status: string;
  published_at: string | null;
  cover_image_url: string | null;
  show_in_slider?: boolean;
  slider_order?: number;
};

export function publication(status: string, local: string, now = new Date()) {
  const date = local ? new Date(local) : null;
  if (date && !Number.isFinite(date.getTime()))
    throw new Error("Date invalide");
  return {
    status,
    published_at:
      date?.toISOString() ??
      (status === "published" ? now.toISOString() : null),
  };
}

export function stage(
  item: Pick<Story, "status" | "published_at">,
  now = Date.now(),
) {
  if (item.status !== "published") return "Brouillons";
  if (!item.published_at) return "Sans date";
  return Date.parse(item.published_at) > now ? "Programmés" : "Publiés";
}

// Même fenêtre et priorités que useHomeArticlesQuery. Les entrées sont déjà
// triées par ordre décroissant de création pour départager les dates égales.
export function carousel<T extends Story>(items: T[], now = Date.now()) {
  const candidates = items
    .filter((a) => stage(a, now) === "Publiés")
    .sort((a, b) => Date.parse(b.published_at!) - Date.parse(a.published_at!))
    .slice(0, 60)
    .map((item) => ({
      item,
      title: item.title,
      slug: item.slug,
      image: item.cover_image_url || "",
      showInSlider: item.show_in_slider,
      sliderOrder: item.slider_order,
    }));
  return selectFrontPage(candidates).slides.map((a) => a.item);
}
