import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Heart, HandHeart, Users, GraduationCap, Church, Stethoscope, Sprout, Mail, Phone, CreditCard, Smartphone } from "lucide-react";

const oeuvres = [
  { icon: Church, title: "Construction et entretien des églises", desc: "Soutenez la construction, la rénovation et l'entretien des lieux de culte de l'Archidiocèse." },
  { icon: GraduationCap, title: "Enseignement catholique", desc: "Aidez les écoles catholiques à offrir une éducation de qualité aux enfants du Togo." },
  { icon: Stethoscope, title: "Pastorale de la santé & OCDI", desc: "Contribuez aux actions de santé et de développement humain intégral menées par l'OCDI." },
  { icon: Users, title: "Pastorale des jeunes & vocations", desc: "Accompagnez la formation des séminaristes et l'animation des jeunes du diocèse." },
  { icon: Sprout, title: "Caritas & œuvres sociales", desc: "Apportez votre aide aux plus démunis à travers Caritas et les œuvres caritatives." },
  { icon: HandHeart, title: "Don libre à l'Archidiocèse", desc: "Faire un don général au service de la mission de l'Église à Lomé." },
];

const ContribuerPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo title="Contribuer — Archidiocèse de Lomé" description="Découvrez comment soutenir les projets et les œuvres de l’Archidiocèse de Lomé." />
      <Navbar />

      <section className="relative pt-32 md:pt-36 pb-12 md:pb-16 px-4 bg-navy-dark text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 gold-gradient mx-auto mb-6" />
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Contribuer à la mission</h1>
          <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Votre générosité soutient l'évangélisation, la formation, l'éducation, la santé et la solidarité
            au service de l'Archidiocèse de Lomé.
          </p>
        </div>
      </section>

      {/* Œuvres */}
      <section className="py-16 md:py-20 px-4 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy-dark">À quelle œuvre voulez-vous contribuer ?</h2>
            <div className="w-12 h-0.5 gold-gradient mx-auto mt-3" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {oeuvres.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl bg-card border border-gold-light/30 p-6 card-hover flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-gold-dark" />
                </div>
                <h3 className="font-serif font-bold text-navy-dark mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">{desc}</p>
                <a
                  href={`mailto:archlom@yahoo.fr?subject=${encodeURIComponent("Don pour : " + title)}`}
                  className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg gold-gradient text-navy-dark font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  <Heart className="w-4 h-4" /> Faire un don
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Moyens de paiement */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy-dark">Moyens pour faire votre don</h2>
            <div className="w-12 h-0.5 gold-gradient mx-auto mt-3" />
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-card border border-border p-6">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                <Smartphone className="w-5 h-5 text-gold-dark" />
              </div>
              <h3 className="font-serif font-bold text-navy-dark mb-2">Mobile Money</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                T-Money / Flooz : <span className="font-semibold text-foreground">+228 97 02 50 10</span><br />
                Précisez le motif du don au moment du transfert.
              </p>
            </div>

            <div className="rounded-2xl bg-card border border-border p-6">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                <CreditCard className="w-5 h-5 text-gold-dark" />
              </div>
              <h3 className="font-serif font-bold text-navy-dark mb-2">Virement bancaire</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Pour les coordonnées bancaires de l'Archevêché, contactez l'économat diocésain par courriel.
              </p>
            </div>

            <div className="rounded-2xl bg-card border border-border p-6">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                <Mail className="w-5 h-5 text-gold-dark" />
              </div>
              <h3 className="font-serif font-bold text-navy-dark mb-2">Sur place / par courrier</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Archevêché de Lomé, 561 rue Aniko Palako, 1 BP 348 LOMÉ — TOGO
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-navy-dark text-primary-foreground p-8 md:p-10 text-center">
            <p className="font-serif text-xl md:text-2xl italic mb-3">
              « Que chacun donne comme il l'a résolu en son cœur, sans tristesse ni contrainte ; car Dieu aime celui qui donne avec joie. »
            </p>
            <p className="text-primary-foreground/65 text-sm">— 2 Corinthiens 9, 7</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a href="mailto:archlom@yahoo.fr" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg gold-gradient text-navy-dark font-semibold text-sm">
                <Mail className="w-4 h-4" /> archlom@yahoo.fr
              </a>
              <a href="tel:+22822212272" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-primary-foreground/20 text-sm hover:bg-primary-foreground/10 transition-colors">
                <Phone className="w-4 h-4" /> +228 22 21 22 72
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContribuerPage;
