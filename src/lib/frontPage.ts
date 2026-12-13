import type { Article } from "@/data/articles";

export function selectFrontPage<
  T extends Pick<
    Article,
    | "slug"
    | "title"
    | "image"
    | "showInSlider"
    | "sliderOrder"
    | "isFeatured"
    | "featuredOrder"
  >,
>(rows: T[]) {
  const seen = new Set<string>();
  function take(items: T[], limit: number) {
    const result: T[] = [];
    for (const item of items) {
      const keys = [
        item.slug,
        item.title.trim().toLocaleLowerCase("fr"),
        item.image?.split(/[?#]/)[0],
      ].filter(Boolean);
      if (keys.some((key) => seen.has(key))) continue;
      keys.forEach((key) => seen.add(key));
      result.push(item);
      if (result.length === limit) break;
    }
    return result;
  }
  const slides = take(
    rows
      .filter((a) => a.showInSlider && a.image)
      .sort((a, b) => (a.sliderOrder ?? 0) - (b.sliderOrder ?? 0)),
    4,
  );
  const news = take(
    [...rows].sort(
      (a, b) =>
        Number(!!b.isFeatured) - Number(!!a.isFeatured) ||
        (a.isFeatured && b.isFeatured
          ? (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0)
          : 0),
    ),
    3,
  );
  return { slides, news };
}
