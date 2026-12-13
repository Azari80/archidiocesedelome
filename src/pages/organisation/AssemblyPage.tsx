import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { BookOpen, Church, Landmark, Scale, UsersRound, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import BackButton from "@/components/BackButton";
import "./assembly.css";

const organs = [
  ["conseil-presbyteral","Conseil presbytéral",UsersRound,"#0d6769","Communion et discernement"],
  ["cdae","Affaires économiques",Scale,"#205746","Administration des biens"],
  ["curie","Curie diocésaine",Landmark,"#284c86","Gouvernement pastoral"],
  ["office-liturgie","Office de la liturgie",BookOpen,"#753763","Vie liturgique"],
  ["annuaire","Annuaire du clergé",Church,"#324e64","Annuaire"],
] as const;

function Rose({ index }: { index: number }) {
  const Icon = organs[index][2];
  const colors = ["#f7bc52","#eb7756","#37b7ab","#72cddd","#f8dc88","#718dd5"];
  return <svg className="rose-window" aria-hidden="true" viewBox="-190 -190 380 380" fill="none" stroke="#ffe3a0" strokeWidth="1.3">
    <circle r="175" strokeDasharray="1 7" strokeWidth="3"/>
    <circle r="164"/><circle r="158" fill="#0d2840"/>
    {Array.from({length:12},(_,i)=><g key={i} transform={"rotate("+i*30+")"}>
      <path d="M0 -54 Q-55 -106 0 -154 Q55 -106 0 -54Z" fill={colors[(i+index)%6]} />
      <path d="M0 -54 L-13 -107 0 -138 13 -107Z" fill="#092640" fillOpacity=".42"/>
      <path d="M0 -54 V-154 M-13 -107 H13"/>
      <path d="M0 -110 Q-19 -135 0 -156 Q19 -135 0 -110Z" transform="rotate(15) scale(.54 1)" fill={colors[(i+index+3)%6]} fillOpacity=".8"/>
      <circle cy="-148" r="3.2" fill="#fff9d6" className="rose-jewel" style={{animationDelay:(i%4)*.22+"s"}}/>
    </g>)}
    <circle r="56" fill="#102f49" strokeWidth="4"/>
    <circle r="49" strokeDasharray="2 4"/>
    <Icon x="-29" y="-29" size={58} stroke="#ffdf93" strokeWidth={1.35}/>
  </svg>;
}

type Props = {title:string; subtitle?:string; intro?:string; children:ReactNode; breadcrumbs?:{label:string;href?:string}[]};
export default function AssemblyPage({title,subtitle,intro,children,breadcrumbs}:Props) {
  const {pathname}=useLocation();
  const index=Math.max(0,organs.findIndex(([slug])=>pathname.split("/").filter(Boolean).pop()===slug));
  const current=organs[index];
  return <div className="bg-ivory">
    <Seo title={title+" — Archidiocèse de Lomé"} description={intro || subtitle || current[4]}/>
    <Navbar/>
    <header className="assembly-head" style={{backgroundImage:"linear-gradient(112deg,#091e37 10%, "+current[3]+" 100%)"}}>
      <div className="assembly-inner">
        <div>
          <nav aria-label="Fil d’Ariane" className="flex flex-wrap gap-2 text-sm text-white/85 mb-7">
            {breadcrumbs?.map(c=>c.href?<Link className="hover:underline" key={c.href} to={c.href}>{c.label} <span aria-hidden> ›</span></Link>:<span key={c.label}>{c.label}</span>)}
          </nav>
          <p className="assembly-label">{subtitle || current[4]}</p>
          <h1 className="font-serif font-semibold">{title}</h1>
          {intro && <p className="mt-4 leading-relaxed text-white/90 max-w-2xl">{intro}</p>}
        </div>
        <Rose index={index}/>
      </div>
    </header>
    <main id="contenu" className="assembly-body">
      <div className="flex flex-wrap justify-between gap-3 items-center mb-7">
        <BackButton/>
        <Link className="text-sm font-semibold text-navy-dark underline underline-offset-4" to="/archidiocese/organisation">Organisation diocésaine</Link>
      </div>
      {children}
      <nav aria-label="Autres instances diocésaines" className="mt-14 pt-8 border-t border-gold/40">
        <h2 className="font-serif text-3xl font-bold mb-5">Dans la même rubrique</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {organs.filter(item=>item!==current).map(([slug,label,Icon,color])=>
            <Link key={slug} to={"/organisation/"+slug} className="flex items-center gap-3 bg-white p-4 rounded-xl border hover:shadow-md font-semibold text-sm">
              <Icon aria-hidden size={23} color={color} className="shrink-0"/>{label}<ArrowUpRight aria-hidden size={16} className="ml-auto shrink-0"/>
            </Link>)}
        </div>
      </nav>
    </main>
    <Footer/>
  </div>;
}