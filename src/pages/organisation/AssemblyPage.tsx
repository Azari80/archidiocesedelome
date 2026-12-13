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

function Communion() {
  return <svg viewBox="0 0 340 320" className="w-48 min-[761px]:w-full" role="img" aria-label="Une seule vigne autour de la croix, symbole de communion dans le Christ">
    <defs>
      <linearGradient id="orCep" x2="0" y2="1"><stop stopColor="#fff3ba"/><stop offset="1" stopColor="#e9a644"/></linearGradient>
      <linearGradient id="feuilleCep" x2=".7" y2="1"><stop stopColor="#b8e7ae"/><stop offset="1" stopColor="#3fb69e"/></linearGradient>
      <g id="feuille">
        <path fill="url(#feuilleCep)" d="M0 0 Q-27 3 -34 -20 L-23 -19 L-32 -39 L-14 -34 L-8 -59 L5 -37 L19 -47 L16 -28 L29 -31 Q27 -9 0 0Z"/>
        <path d="M0 0L-7 -44M-2 -14L-22 -28M-2 -14L13 -30" stroke="#146054" fill="none" strokeWidth="1.7"/>
      </g>
      <g id="sarment">
        <path d="M170 276 C168 211 50 237 55 143 Q56 115 78 101 M97 209 Q73 185 98 152 M61 178 Q42 158 30 158 M128 222 Q104 244 65 232 C42 224 55 205 66 216" stroke="#f7d48c" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <use href="#feuille" transform="translate(75 108) rotate(-12) scale(.93)"/>
        <use href="#feuille" transform="translate(55 152) rotate(-34) scale(.86)"/>
        <use href="#feuille" transform="translate(92 163) rotate(34) scale(.85)"/>
        <use href="#feuille" transform="translate(128 222) rotate(205) scale(.9)"/>
        <path d="M115 216 Q138 199 130 170" stroke="#ffda89" strokeWidth="3" fill="none"/>
        {[[118,165],[136,165],[109,179],[126,179],[143,179],[118,193],[135,193],[127,207]].map(([x,y],i)=>
          <circle key={i} cx={x} cy={y} r="8.5" fill={i%2 ? "#d8b4ed":"#b996d8"} stroke="#103844" strokeWidth="1.6"/>)}
      </g>
    </defs>
    <circle cx="170" cy="85" r="54" fill="none" stroke="#f8d790" opacity=".5"/>
    <path fill="url(#orCep)" d="M158 17 H182 L179 76 L232 73 V97 L179 94 L175 260 L170 285 L165 260 L161 94 L108 97 V73 L161 76Z"/>
    <use href="#sarment"/><use href="#sarment" transform="translate(340 0) scale(-1 1)"/>
    <path fill="#fff9dc" d="M170 65 Q172 83 190 85 Q172 87 170 105 Q168 87 150 85 Q168 83 170 65Z"/>
    <text x="170" y="311" textAnchor="middle" fill="#ffe4ac" fontSize="14" letterSpacing="2">Jn 15, 5</text>
  </svg>;
}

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
        {index === 0 ? <Communion/> : <Rose index={index}/>}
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