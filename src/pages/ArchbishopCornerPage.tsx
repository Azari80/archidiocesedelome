import { Link } from "react-router-dom";
import SectionPage from "@/components/SectionPage";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useArchbishopPosts, type ArchbishopCategory, type ArchbishopPost } from "@/hooks/useArchbishopPosts";
import { CalendarDays, BookOpen, Mic, ScrollText, FileText, MessageCircle, Download, ArrowRight } from "lucide-react";
import archbishopImg from "@/assets/mgr-gaglo-officiel.webp";

const TABS: { key: ArchbishopCategory; label: string; Icon: typeof CalendarDays }[] = [
  { key: "agenda", label: "Agenda", Icon: CalendarDays },
  { key: "catecheses", label: "Catéchèses", Icon: BookOpen },
  { key: "homelies", label: "Homélies", Icon: Mic },
  { key: "decrets", label: "Décrets", Icon: ScrollText },
  { key: "publications", label: "Publications", Icon: FileText },
  { key: "messages", label: "Messages pastoraux", Icon: MessageCircle },
];

const formatDate = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : null;

const PublicationCard = ({ p }: { p: ArchbishopPost }) => (
  <article className="group relative rounded-2xl bg-card border border-gold-light/30 shadow-[0_4px_24px_-12px_hsl(var(--gold)/0.25)] hover:shadow-[0_8px_32px_-12px_hsl(var(--gold)/0.4)] transition-all overflow-hidden">
    <div className="absolute top-0 left-0 right-0 h-0.5 gold-gradient opacity-60" />
    <div className="flex flex-col md:flex-row gap-6 md:gap-8 p-6 md:p-8">
      {/* Cover — object-contain, full visibility */}
      <div className="flex-shrink-0 mx-auto md:mx-0">
        <div className="relative w-44 md:w-52 aspect-[2/3] bg-ivory rounded-lg overflow-hidden shadow-lg ring-1 ring-gold-light/20">
          {p.cover_image_url ? (
            <img
              src={p.cover_image_url}
              alt={p.title}
              loading="lazy" decoding="async"
              className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <BookOpen className="w-12 h-12 opacity-30" />
            </div>
          )}
        </div>
      </div>

      {/* Contenu */}
      <div className="flex-1 min-w-0 text-center md:text-left">
        {p.display_date && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-3">
            {formatDate(p.display_date)}
          </p>
        )}
        <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3 leading-tight">
          {p.title}
        </h3>
        {p.excerpt && (
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5 text-justify hyphens-auto">
            {p.excerpt}
          </p>
        )}

        <div className="flex flex-wrap gap-2 md:gap-3 justify-center md:justify-start">
          <Link
            to={`/archeveque/coin/${p.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg gold-gradient text-navy-dark font-semibold text-xs md:text-sm hover:opacity-90 transition-opacity"
          >
            <BookOpen className="w-4 h-4" /> Lire la suite
          </Link>
          {p.pdf_url && (
            <a
              href={p.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-gold-dark text-navy-dark font-semibold text-xs md:text-sm hover:bg-gold/10 transition-colors"
            >
              <Download className="w-4 h-4" /> Télécharger (PDF)
            </a>
          )}
        </div>
      </div>
    </div>
  </article>
);

const PostList = ({ category }: { category: ArchbishopCategory }) => {
  const { posts, loading } = useArchbishopPosts(category);

  if (loading) return <p className="text-sm text-muted-foreground py-10 text-center">Chargement…</p>;
  if (posts.length === 0)
    return (
      <div className="text-center py-14">
        <p className="text-sm text-muted-foreground">Aucun contenu publié pour le moment.</p>
      </div>
    );

  if (category === "publications") {
    return (
      <div className="grid grid-cols-1 gap-6 md:gap-8">
        {posts.map((p) => <PublicationCard key={p.id} p={p} />)}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
      {posts.map((p: ArchbishopPost) => (
        <article key={p.id} className="rounded-2xl bg-card border border-border overflow-hidden card-hover flex flex-col">
          <Link to={`/archeveque/coin/${p.slug}`} className="block">
            {p.cover_image_url && (
              <img src={p.cover_image_url} alt={p.title} className="w-full h-44 object-cover" loading="lazy" decoding="async" />
            )}
          </Link>
          <div className="p-6 flex flex-col flex-1">
            {p.display_date && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark mb-2">
                {formatDate(p.display_date)}
              </p>
            )}
            <h3 className="font-serif text-lg font-bold text-foreground mb-2">
              <Link to={`/archeveque/coin/${p.slug}`} className="hover:text-gold-dark transition-colors">
                {p.title}
              </Link>
            </h3>
            {p.excerpt && <p className="text-sm text-muted-foreground leading-relaxed text-justify hyphens-auto mb-4 flex-1">{p.excerpt}</p>}
            <Link
              to={`/archeveque/coin/${p.slug}`}
              className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-navy-dark hover:text-gold-dark transition-colors mt-auto"
            >
              <BookOpen className="w-4 h-4" /> Lire la suite <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
};

const ArchbishopCornerPage = () => (
  <SectionPage
    title="Coin de l'Archevêque"
    subtitle="Mgr Isaac Jogues Kodjo Agbéménya Gaglo"
    intro="Retrouvez l'agenda, les enseignements, les homélies, les décrets, les publications et les messages pastoraux de notre Archevêque."
    breadcrumbs={[{ label: "Archidiocèse", href: "/archidiocese/histoire" }, { label: "Coin de l'Archevêque" }]}
  >
    <div className="flex flex-col md:flex-row items-center gap-8 mb-10 p-6 md:p-8 rounded-2xl bg-card border border-border">
      <img
        src={archbishopImg}
        alt="Portrait officiel de Mgr Isaac Jogues Kodjo Agbéménya Gaglo"
        decoding="async"
        className="w-44 md:w-56 max-w-full h-auto shrink-0 object-contain rounded-xl shadow-lg ring-1 ring-gold-light/30"
      />
      <div className="text-center md:text-left">
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-gold-dark mb-2">Archevêque métropolitain</p>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
          Son Excellence Mgr Isaac Jogues Kodjo Agbéménya Gaglo
        </h2>
        <p className="text-muted-foreground text-sm md:text-base leading-relaxed text-justify hyphens-auto">
          « Que notre Église soit un signe vivant d'espérance, de communion et de foi. »
        </p>
      </div>
    </div>

    <Tabs defaultValue="agenda" className="w-full">
      <TabsList className="flex flex-wrap h-auto justify-start gap-1 bg-muted p-1 mb-6 w-full">
        {TABS.map(({ key, label, Icon }) => (
          <TabsTrigger key={key} value={key} className="gap-1.5">
            <Icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{label}</span>
            <span className="sm:hidden">{label.split(" ")[0]}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {TABS.map(({ key }) => (
        <TabsContent key={key} value={key}>
          <PostList category={key} />
        </TabsContent>
      ))}
    </Tabs>
  </SectionPage>
);

export default ArchbishopCornerPage;
