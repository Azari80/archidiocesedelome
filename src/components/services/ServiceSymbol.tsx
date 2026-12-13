import {
  Feather,
  ScrollText,
  Radio,
  Mic,
  BookOpen,
  Cross,
  House,
  Heart,
  Compass,
  Star,
  HeartPulse,
  HandHeart,
  Sun,
  GraduationCap,
  Book,
  Sprout,
  Earth,
  Plane,
  Church,
  Flame,
  Wheat,
  Footprints,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

export const tones: Record<string, string> = {
  administratifs: "#254969",
  secretariats: "#62462d",
  communications: "#135c68",
  droit: "#56375c",
  catechese: "#754233",
  famille: "#7b3450",
  "jeunes-pretres": "#573769",
  jeunes: "#155976",
  sante: "#15615a",
  liturgie: "#7b293c",
  ocdi: "#415935",
  enseignement: "#2c457c",
  vocations: "#245841",
  missions: "#18557a",
  oeuvres: "#754732",
  caritas: "#852f37",
  pastorales: "#40557a",
};
const pairs: Record<string, [LucideIcon, LucideIcon]> = {
  secretariats: [ScrollText, Feather],
  communications: [Mic, Radio],
  catechese: [BookOpen, Cross],
  famille: [House, Heart],
  jeunes: [Compass, Star],
  sante: [HeartPulse, Cross],
  ocdi: [Wheat, Sun],
  enseignement: [GraduationCap, Book],
  vocations: [Sprout, Cross],
  missions: [Earth, Plane],
  oeuvres: [Church, Sun],
  caritas: [HandHeart, Flame],
  pastorales: [Footprints, Waypoints],
};
export function ServiceSymbol({ name, gold }: { name: string; gold: string }) {
  if (name === "droit")
    return (
      <g fill={gold}>
        <path d="M154 273v-8l50-12 19-19V87l-6-12 13-26 13 26-6 12v147l19 19 50 12v8Z" />
        <g className="justice">
          <path d="M126 123Q132 93 173 102Q207 110 230 86Q253 110 287 102Q328 93 334 123Q319 107 285 115Q253 123 230 104Q207 123 175 115Q141 107 126 123Z" />
          {[135, 325].map((x) => (
            <g key={x} transform={"translate(" + x + " 113)"}>
              <path
                d="M-46 85L0 0 46 85M0 0V85"
                stroke="#ffe7aa"
                strokeWidth="2"
                fill="none"
              />
              <circle r="6" />
              <path d="M-50 84H50C43 124 -43 124 -50 84Z" />
              <path d="M-46 91H46" stroke="#976326" strokeWidth="2" />
            </g>
          ))}
        </g>
        <circle cx="230" cy="96" r="12" stroke="#91521a" strokeWidth="3" />
      </g>
    );
  if (name === "liturgie")
    return (
      <g fill={gold}>
        <path d="M145 267Q210 245 250 126L281 90L199 261Z" />
        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            className="string"
            style={{ animationDelay: i * 0.12 + "s" }}
            stroke="#fff2c9"
            strokeWidth="2"
            d={`M${161 + i * 12} ${124 + 28 * Math.sin(i * 0.51)}V252`}
          />
        ))}
        <path d="M139 114Q182 164 229 124T289 82L301 108Q277 85 244 130T142 140Z" />
        <path d="M134 256V115Q115 99 142 88Q169 99 151 115L158 252H265L279 95H304L313 253L328 271H118Z" />
        <path
          d="M292 60V98M277 73H307M128 116H158M268 245H319"
          stroke="#ffdc85"
          strokeWidth="7"
        />
        <g className="accent">
          <path d="M323 154L365 143V186a12 8 -20 1 1 -4 -5V155L327 164V196a12 8 -20 1 1 -4 -5Z" />
        </g>
      </g>
    );
  if (name === "administratifs")
    return (
      <g fill={gold}>
        <path d="M230 44V85M215 57H245" stroke="#ffdf93" strokeWidth="7" />
        <path d="M106 130L230 74 354 130V140H106ZM120 146H340V153H120ZM121 244H339V254H121ZM103 260H357V273H103Z" />
        <path d="M143 126L230 87 317 126Z" fill="currentColor" />
        <circle cx="230" cy="111" r="10" fill="#fff2cd" />
        {[145, 202, 258, 315].map((x) => (
          <path
            key={x}
            transform={"translate(" + x + " 157)"}
            d="M-19 0H19L11 10 13 72 19 82H-19L-13 72 -11 10Z"
          />
        ))}
      </g>
    );
  const pair = pairs[name];
  if (!pair) return null;
  const [Main, Detail] = pair;
  return (
    <g>
      <circle
        cx="230"
        cy="163"
        r="106"
        fill="currentColor"
        stroke={gold}
        strokeWidth="2"
      />
      <circle cx="230" cy="163" r="99" stroke="#ffdf95" strokeDasharray="2 5" />
      <Main
        x="145"
        y="78"
        width="170"
        height="170"
        stroke="#15273d"
        fill="none"
        strokeWidth={1.45}
      />
      <g className="accent">
        <circle
          cx="310"
          cy="229"
          r="48"
          fill="#102339"
          stroke={gold}
          strokeWidth="4"
        />
        <Detail
          x="280"
          y="199"
          width="60"
          height="60"
          stroke="#ffdf95"
          strokeWidth={1.5}
        />
      </g>
    </g>
  );
}
