"use client";

import { useLocale } from "@/context/LocaleContext";
import type { SiteLocale } from "@/i18n/locale";
import {
  MOROCCO_MAP_CITIES,
  MOROCCO_MAP_PATHS,
  MOROCCO_MAP_VIEWBOX,
} from "@/components/about/moroccoMapData";

type PortKey = "casablanca" | "tangier" | "agadir";

const LABELS: Record<
  SiteLocale,
  { marrakech: string; ports: Record<PortKey, string>; atlantic: string; mediterranean: string }
> = {
  en: {
    marrakech: "Marrakech",
    ports: { casablanca: "Casablanca", tangier: "Tangier", agadir: "Agadir" },
    atlantic: "Atlantic Ocean",
    mediterranean: "Mediterranean Sea",
  },
  fr: {
    marrakech: "Marrakech",
    ports: { casablanca: "Casablanca", tangier: "Tanger", agadir: "Agadir" },
    atlantic: "Océan Atlantique",
    mediterranean: "Mer Méditerranée",
  },
  ar: {
    marrakech: "مراكش",
    ports: { casablanca: "الدار البيضاء", tangier: "طنجة", agadir: "أكادير" },
    atlantic: "المحيط الأطلسي",
    mediterranean: "البحر المتوسط",
  },
};

/** Label sits to the right of the dot, except Agadir (coast side). */
const PORTS: Array<{ key: PortKey; side: "start" | "end" }> = [
  { key: "tangier", side: "start" },
  { key: "casablanca", side: "start" },
  { key: "agadir", side: "end" },
];

export default function MoroccoFactoryMap({ ariaLabel }: { ariaLabel: string }) {
  const locale = useLocale();
  const l = LABELS[locale] ?? LABELS.en;
  const [mx, my] = MOROCCO_MAP_CITIES.marrakech;
  const pillWidth = locale === "ar" ? 150 : 210;

  return (
    <svg
      viewBox={MOROCCO_MAP_VIEWBOX}
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel}
      direction="ltr"
    >
      <defs>
        <linearGradient id="mc-morocco-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="hsl(var(--rose))" stopOpacity="0.72" />
          <stop offset="1" stopColor="hsl(var(--rose-dark))" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Neighbouring countries for context */}
      <path
        d={MOROCCO_MAP_PATHS.neighbors}
        className="fill-foreground/[0.05] stroke-foreground/15"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />

      {/* Morocco */}
      <path
        d={MOROCCO_MAP_PATHS.morocco}
        fill="url(#mc-morocco-fill)"
        stroke="#fff"
        strokeWidth={3}
        strokeLinejoin="round"
      />

      {/* Sea labels */}
      <g className="fill-foreground/40" fontStyle="italic" letterSpacing="3">
        <text x="70" y="470" fontSize="30">
          {l.atlantic}
        </text>
        <text x="990" y="40" fontSize="26" textAnchor="end">
          {l.mediterranean}
        </text>
      </g>

      {/* Export routes from Marrakech */}
      {PORTS.map(({ key }) => {
        const [x, y] = MOROCCO_MAP_CITIES[key];
        return (
          <path
            key={`route-${key}`}
            d={`M${mx} ${my} Q${(mx + x) / 2 - 30} ${(my + y) / 2 - 25} ${x} ${y}`}
            fill="none"
            stroke="hsl(var(--rose-dark))"
            strokeWidth={3}
            strokeDasharray="7 8"
            strokeLinecap="round"
            opacity={0.75}
          />
        );
      })}

      {/* Ports */}
      {PORTS.map(({ key, side }) => {
        const [x, y] = MOROCCO_MAP_CITIES[key];
        return (
          <g key={`port-${key}`}>
            <circle cx={x} cy={y} r={8} fill="#fff" stroke="hsl(var(--rose-dark))" strokeWidth={4} />
            <text
              x={side === "start" ? x + 16 : x - 16}
              y={y + 10}
              textAnchor={side}
              fontSize="30"
              fontWeight={600}
              className="fill-foreground/80"
              paintOrder="stroke"
              stroke="hsl(var(--background))"
              strokeWidth={6}
              strokeLinejoin="round"
            >
              {l.ports[key]}
            </text>
          </g>
        );
      })}

      {/* Marrakech factory */}
      <circle cx={mx} cy={my} r={34} fill="hsl(var(--rose))" opacity={0.22}>
        <animate attributeName="r" values="18;40;18" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.35;0;0.35" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx={mx} cy={my} r={14} fill="#3d2e22" stroke="#fff" strokeWidth={5} />
      <rect x={mx + 26} y={my - 27} rx={22} width={pillWidth} height={54} fill="#3d2e22" />
      <text
        x={mx + 26 + pillWidth / 2}
        y={my + 10}
        textAnchor="middle"
        fontSize="30"
        fontWeight={700}
        fill="#fff"
      >
        {l.marrakech}
      </text>
    </svg>
  );
}
