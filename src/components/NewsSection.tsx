const newsItems = [
  {
    title: "Célébration solennelle d'installation",
    excerpt: "La cérémonie d'installation du nouvel Archevêque sera célébrée en la Cathédrale du Sacré-Cœur.",
    date: "À venir",
    category: "Événement",
  },
  {
    title: "Message de remerciement du clergé",
    excerpt: "Le clergé de l'Archidiocèse exprime sa gratitude au Saint-Père pour cette nomination historique.",
    date: "10 avril 2026",
    category: "Communiqué",
  },
  {
    title: "Prière pour le nouvel Archevêque",
    excerpt: "Tous les fidèles sont invités à prier pour le ministère pastoral de Mgr Gaglo.",
    date: "10 avril 2026",
    category: "Spiritualité",
  },
];

const NewsSection = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-foreground mb-3">
            Actualités
          </h2>
          <p className="text-muted-foreground">Les dernières nouvelles de l'Archidiocèse</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {newsItems.map((item, index) => (
            <article
              key={index}
              className="rounded-xl bg-card border border-border overflow-hidden card-hover group"
            >
              <div className="h-48 bg-gradient-to-br from-navy/80 to-navy-dark flex items-center justify-center">
                <span className="text-5xl opacity-30">✝</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gold/15 text-gold-dark">
                    {item.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
                <h3 className="font-serif font-semibold text-foreground mb-2 group-hover:text-gold-dark transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {item.excerpt}
                </p>
                <button className="text-sm font-medium text-gold-dark hover:text-gold transition-colors">
                  Lire →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
