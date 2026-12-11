import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import Lightbox from "@/components/Lightbox";
import { Images, Calendar } from "lucide-react";
import { useGalleryAlbums } from "@/hooks/useMediatheque";

const formatDate = (iso: string) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "";
  }
};

const GaleriePage = () => {
  const { albums, loading } = useGalleryAlbums();
  const [activeAlbum, setActiveAlbum] = useState<string>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visibleAlbums = useMemo(
    () => (activeAlbum === "all" ? albums : albums.filter((a) => a.album === activeAlbum)),
    [albums, activeAlbum],
  );

  // Photos à plat pour la visionneuse (dans l'ordre affiché)
  const flatPhotos = useMemo(
    () =>
      visibleAlbums.flatMap((a) =>
        a.photos.map((p) => ({ url: p.image_url, title: p.title, caption: p.caption })),
      ),
    [visibleAlbums],
  );

  // Index de départ de chaque album dans la liste à plat
  const albumOffsets = useMemo(() => {
    const offsets: number[] = [];
    let acc = 0;
    for (const a of visibleAlbums) {
      offsets.push(acc);
      acc += a.photos.length;
    }
    return offsets;
  }, [visibleAlbums]);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Galerie Photos – Archidiocèse de Lomé"
        description="Albums et photographies des événements, célébrations et temps forts de l'Archidiocèse de Lomé."
      />
      <Navbar />

      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-light/40 bg-gold/10 text-gold-light text-xs font-semibold tracking-[0.2em] uppercase">
            <Images className="w-3.5 h-3.5" /> Médiathèque
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-serif font-bold mb-4">Galerie Photos</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Revivez en images les grands événements, célébrations et temps forts de
            l'Archidiocèse de Lomé.
          </p>
          <div className="w-16 h-0.5 gold-gradient mx-auto mt-6" />
        </div>
      </section>

      <section className="py-10 md:py-14 px-4 bg-ivory">
        <div className="max-w-6xl mx-auto">
          {/* Filtres par événement */}
          {albums.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              <button
                onClick={() => setActiveAlbum("all")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeAlbum === "all"
                    ? "bg-navy-dark text-primary-foreground"
                    : "bg-card border border-border text-foreground hover:border-gold-light"
                }`}
              >
                Tous les albums
              </button>
              {albums.map((a) => (
                <button
                  key={a.album}
                  onClick={() => setActiveAlbum(a.album)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeAlbum === a.album
                      ? "bg-navy-dark text-primary-foreground"
                      : "bg-card border border-border text-foreground hover:border-gold-light"
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="columns-2 md:columns-3 gap-4 [&>*]:mb-4">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="rounded-xl bg-muted animate-pulse h-48" />
              ))}
            </div>
          ) : visibleAlbums.length === 0 ? (
            <p className="text-center text-muted-foreground py-16">
              Les photos seront publiées prochainement.
            </p>
          ) : (
            <div className="space-y-14">
              {visibleAlbums.map((album, ai) => (
                <div key={album.album}>
                  <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                    <div>
                      <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-dark">
                        {album.label}
                      </h2>
                      <p className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Calendar className="w-4 h-4 text-gold-dark" />
                        {formatDate(album.date)} · {album.count} photo
                        {album.count > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>

                  {/* Masonry responsive via CSS columns */}
                  <div className="columns-2 md:columns-3 gap-4 [&>*]:mb-4">
                    {album.photos.map((p, pi) => (
                      <button
                        key={p.id}
                        onClick={() => setLightbox(albumOffsets[ai] + pi)}
                        className="group block w-full overflow-hidden rounded-xl border border-gold-light/20 bg-card break-inside-avoid focus:outline-none focus:ring-2 focus:ring-gold-dark"
                      >
                        <img
                          src={p.image_url}
                          alt={p.title ?? p.caption ?? album.label}
                          loading="lazy" decoding="async"
                          className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {(p.title || p.caption) && (
                          <span className="block px-3 py-2 text-left text-xs text-muted-foreground truncate">
                            {p.title || p.caption}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Lightbox
        slides={flatPhotos}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onIndexChange={setLightbox}
      />

      <Footer />
    </div>
  );
};

export default GaleriePage;
