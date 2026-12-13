import { carousel, stage, type Story } from "@/lib/editorial";
import { publicSearch } from "@/lib/publicSearch";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import type { ReactNode } from "react";

export function EditorialOverview<
  T extends Story & { category: string | null },
>({
  items,
  edit,
  children,
}: {
  items: T[];
  edit: (item: T) => void;
  children: (rows: T[]) => ReactNode;
}) {
  const [filter, setFilter] = useState("Tous");
  const [term, setTerm] = useState("");
  const now = Date.now();
  const slides = carousel(items, now);
  const matches = publicSearch(term);
  const groups = ["Tous", "Publiés", "Programmés", "Brouillons"];
  if (items.some((a) => stage(a, now) === "Sans date"))
    groups.push("Sans date");
  function inGroup(a: T, key: string) {
    return key === "Tous" || stage(a, now) === key;
  }
  const rows = items.filter(
    (a) => inGroup(a, filter) && matches(a.title, a.category, a.slug),
  );
  return (
    <>
      <div className="grid grid-cols-2 md:flex gap-2 mb-6">
        {groups.map((g) => (
          <button
            key={g}
            aria-pressed={filter === g}
            onClick={() => setFilter(g)}
            className={`flex-1 text-left rounded-xl p-4 border transition-colors ${filter === g ? "bg-navy-dark text-white border-navy-dark" : "bg-ivory hover:border-gold-dark"}`}
          >
            <span className="text-xs font-semibold">{g}</span>
            <strong className="block font-serif text-4xl">
              {items.filter((a) => inGroup(a, g)).length}
            </strong>
          </button>
        ))}
      </div>
      <section className="bg-navy-dark text-white rounded-xl p-5 mb-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-serif">Carrousel de l’accueil</h2>
          <span className="text-gold-light text-sm">{slides.length} / 4</span>
        </div>
        <p className="text-sm text-white/80 my-2">
          Choisissez une couverture pour modifier son cadrage ou sa priorité. Le
          rang le plus bas passe en premier.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {slides.map((a, i) => (
            <button
              key={a.slug}
              onClick={() => edit(a)}
              className="rounded-lg text-left overflow-hidden bg-white/10 hover:bg-white/20"
            >
              <img
                src={a.cover_image_url!}
                alt=""
                className="aspect-video w-full object-cover"
              />
              <span className="block text-gold-light text-xs px-3 pt-2">
                0{i + 1} · Rang {a.slider_order ?? 0}
              </span>
              <span className="block text-sm m-3 mt-1 line-clamp-2">
                {a.title}
              </span>
            </button>
          ))}
        </div>
        {!slides.length && <p>Aucune couverture admissible pour le moment.</p>}
      </section>
      <Input
        type="search"
        aria-label="Filtrer les actualités"
        placeholder="Titre, catégorie ou adresse…"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
      <p className="my-3 text-sm text-muted-foreground" role="status">
        {rows.length} article{rows.length !== 1 ? "s" : ""}
      </p>
      {children(rows)}
    </>
  );
}
