import { ServiceSymbol, tones } from "./ServiceSymbol";
import { useId } from "react";
import {
  BadgeCheck,
  BookOpen,
  Church,
  FileText,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  House,
  Landmark,
  Mic,
  Music,
  Scale,
  Sprout,
  Sunrise,
  Users,
  Globe2,
  type LucideIcon,
} from "lucide-react";
const icons: Record<string, LucideIcon> = {
  administratifs: Landmark,
  secretariats: FileText,
  communications: Mic,
  droit: Scale,
  catechese: BookOpen,
  famille: House,
  "jeunes-pretres": Church,
  jeunes: Users,
  sante: HeartPulse,
  liturgie: Music,
  ocdi: HeartHandshake,
  enseignement: GraduationCap,
  vocations: Sprout,
  missions: Globe2,
  oeuvres: Sunrise,
};
export function Emblem({ name }: { name: string }) {
  const Icon = icons[name] ?? BadgeCheck;
  return <Icon aria-hidden size={29} strokeWidth={1.4} />;
}

export function PastoralArt({ name }: { name: string }) {
  const id = useId().replace(/:/g, "");
  const chalice = name === "jeunes-pretres";
  return (
    <svg
      viewBox="0 0 460 320"
      className="pastoral-art"
      data-symbol={name}
      style={{ color: tones[name] }}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={id + "gold"}>
          <stop stopColor="#b2772f" />
          <stop offset=".36" stopColor="#ffeaac" />
          <stop offset=".65" stopColor="#dfa757" />
          <stop offset="1" stopColor="#ffe6a0" />
        </linearGradient>
        <radialGradient id={id + "light"}>
          <stop stopColor="#ffc35a" stopOpacity=".65" />
          <stop offset="1" stopColor="#ffb543" stopOpacity="0" />
        </radialGradient>
        <g id={id + "palm"} fill="#98b5a4" stroke="#b7c2a2" strokeWidth=".6">
          <path d="M0 0Q-75 -23 -92 -116" fill="none" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g
              key={i}
              transform={`translate(${-92 + 2.9 * i * i} ${-110 + i * 21}) rotate(${-12 + 12 * i})`}
            >
              <path d="M0 0Q-25 -8 -34 -33Q-10 -25 0 0" />
              <path d="M0 0Q2 -25 15 -37Q16 -13 0 0" fill="#759e8b" />
            </g>
          ))}
        </g>
      </defs>
      <g stroke="#efd696">
        {[116, 124, 143].map((r) => (
          <path
            key={r}
            d={`M${230 - r} 275V164a${r} ${r} 0 0 1 ${r * 2} 0V275`}
            opacity={r === 124 ? 0.75 : 0.28}
          />
        ))}
        <circle cx="230" cy="146" r="94" strokeDasharray="1 6" opacity=".8" />
        {Array.from({ length: 36 }, (_, i) => (
          <path
            key={i}
            d={i % 3 ? "M230 64v26" : "M230 57v44"}
            transform={`rotate(${i * 10} 230 146)`}
            opacity=".43"
          />
        ))}
        <path d="M26 279H434M90 288H370" opacity=".5" />
      </g>
      <g className="palms">
        <use href={"#" + id + "palm"} x="158" y="276" />
        <use
          href={"#" + id + "palm"}
          transform="translate(302 276) scale(-1 1)"
        />
      </g>
      <ellipse
        cx="230"
        cy="277"
        rx="152"
        ry="12"
        fill="#020c18"
        opacity=".42"
      />
      <g fill={"url(#" + id + "gold)"}>
        {name !== "index" && !chalice ? (
          <ServiceSymbol name={name} gold={"url(#" + id + "gold)"} />
        ) : chalice ? (
          <g>
            <circle cx="230" cy="91" r="38" fill="#fff4d7" />
            <path d="M230 67v49m-15 -34h30" stroke="#c69247" strokeWidth="4" />
            <path d="M168 139H292Q288 197 237 207V239L254 255L285 266V273H175V266L206 255L223 239V207Q172 197 168 139Z" />
            <ellipse cx="230" cy="222" rx="16" ry="9" />
            <path
              d="M174 158Q230 174 286 158"
              stroke="#8b5821"
              strokeWidth="3"
            />
          </g>
        ) : (
          <g>
            <path d="M217 210V129Q230 122 243 129V210Z" fill="#ffedc4" />
            <ellipse cx="230" cy="129" rx="13" ry="3" fill="#e2b975" />
            <g className="flame">
              <circle cx="230" cy="104" r="81" fill={"url(#" + id + "light)"} />
              <path
                d="M230 126Q208 117 231 77Q228 90 239 103Q249 119 230 126"
                fill="#ffbf47"
              />
              <path
                d="M230 125Q221 118 230 99Q241 120 230 125"
                fill="#fffbd3"
              />
            </g>
            <path
              d="M128 197Q177 181 230 205Q283 181 332 197L362 264Q284 251 230 277Q176 251 98 264Z"
              fill="#923e33"
              stroke="#eebc66"
              strokeWidth="4"
            />
            {[1, -1].map((side) => (
              <g
                key={side}
                transform={side === 1 ? "" : "translate(460 0) scale(-1 1)"}
              >
                <path d="M230 204Q189 177 133 196L109 256Q183 242 230 269Z" />
                <path
                  d="M230 204Q192 169 138 187L115 246Q189 234 230 263Z"
                  fill="#fff2d2"
                  stroke="#e5c089"
                />
                {[0, 1, 2, 3, 4].map((i) => (
                  <path
                    key={i}
                    d={`M${150 - i * 3} ${198 + i * 9}q36 -6 65 10`}
                    stroke="#bc8e52"
                    strokeWidth="1.6"
                  />
                ))}
              </g>
            ))}
            <path
              d="M228 205L228 265L216 299L226 294L235 302L233 208"
              fill="#b63c32"
            />
          </g>
        )}
        {[
          [66, 86],
          [385, 117],
          [160, 42],
          [326, 67],
          [43, 140],
          [403, 55],
        ].map(([x, y], i) => (
          <path
            key={x}
            className="glint"
            style={{ animationDelay: i * 0.22 + "s" }}
            transform={`translate(${x} ${y})`}
            d="M0 -10L2 -2L8 0L2 2L0 10L-2 2L-8 0L-2 -2Z"
          />
        ))}
      </g>
    </svg>
  );
}
