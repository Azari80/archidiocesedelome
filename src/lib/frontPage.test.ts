import { expect, it } from "vitest";
import type { Article } from "@/data/articles";
import { selectFrontPage } from "./frontPage";
const rows = Array.from(
  { length: 9 },
  (_, i) =>
    ({
      title: "Titre " + i,
      slug: "article-" + i,
      image: i === 0 ? "" : "/photo" + i,
      sliderOrder: 9 - i,
      showInSlider: true,
    }) as Article,
);
it("honore l’ordre éditorial et limite la une à quatre images", () => {
  expect(selectFrontPage(rows).slides.map((s) => s.sliderOrder)).toEqual([
    1, 2, 3, 4,
  ]);
});
it("évite la reprise des titres, photos et articles", () => {
  const { slides, news } = selectFrontPage([
    { ...rows[8], slug: "copie", image: "/autre" },
    { ...rows[2], image: "/photo7?v=1" },
    ...rows,
  ]);
  expect(new Set([...slides, ...news].map((a) => a.title)).size).toBe(7);
  expect(news.some((a) => a.image.startsWith("/photo7"))).toBe(false);
});
it("respecte la désactivation et les images absentes", () => {
  expect(
    selectFrontPage([rows[0], { ...rows[1], showInSlider: false }]).slides,
  ).toEqual([]);
});
