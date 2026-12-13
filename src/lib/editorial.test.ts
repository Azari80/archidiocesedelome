import { it, expect } from "vitest";
import { carousel, publication, stage } from "./editorial";
const now = new Date("2026-12-13T12:00Z");
it("ne publie jamais un brouillon daté", () => {
  for (const date of ["", "2026-11-30", "2027-01-01"])
    expect(publication("draft", date, now).status).toBe("draft");
});
it("programme uniquement les publications futures", () => {
  expect(stage(publication("published", "2027-01-01", now), +now)).toBe(
    "Programmés",
  );
  expect(stage(publication("published", "", now), +now)).toBe("Publiés");
  expect(() => publication("published", "invalide")).toThrow();
});
it("affiche les quatre premières couvertures publiques et distinctes", () => {
  const rows = Array.from({ length: 9 }, (_, i) => ({
    title: "Article " + i,
    slug: "s" + i,
    cover_image_url: i === 6 ? null : "image" + (i === 5 ? 4 : i),
    slider_order: 9 - i,
    show_in_slider: true,
    ...publication(
      i === 8 ? "draft" : "published",
      i === 7 ? "2027-01-01" : "",
      now,
    ),
  }));
  expect(carousel(rows, +now).map((x) => x.slug)).toEqual([
    "s5",
    "s3",
    "s2",
    "s1",
  ]);
});
