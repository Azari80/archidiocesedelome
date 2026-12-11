import { ReactNode } from "react";
import { User } from "lucide-react";

export const HeroBanner = ({ image, alt }: { image: string; alt: string }) => (
  <div className="relative w-full h-64 md:h-96 lg:h-[28rem] rounded-2xl overflow-hidden mb-10 shadow-lg">
    <img src={image} alt={alt} loading="lazy" decoding="async" width={1280} height={832} className="w-full h-full object-cover object-top" />
    <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent" />
  </div>
);

export const SectionTitle = ({ children, kicker }: { children: ReactNode; kicker?: string }) => (
  <div className="mb-6">
    {kicker && (
      <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-dark mb-2">{kicker}</p>
    )}
    <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">{children}</h2>
    <div className="w-12 h-0.5 gold-gradient mt-3" />
  </div>
);

export type Person = { name: string; role: string };

export const PeopleGrid = ({ people, cols = 2 }: { people: Person[]; cols?: 2 | 3 }) => (
  <div className={`grid sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""} gap-4`}>
    {people.map((m, i) => (
      <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border card-hover">
        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
          <User className="w-5 h-5 text-gold-dark" />
        </div>
        <div className="min-w-0">
          <p className="font-serif font-semibold text-foreground text-sm leading-snug">{m.name}</p>
          <p className="text-xs text-gold-dark mt-0.5 leading-snug">{m.role}</p>
        </div>
      </div>
    ))}
  </div>
);
