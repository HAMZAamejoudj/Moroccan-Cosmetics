"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export type HeroSlideCopy = {
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  points: string[];
  primary: { label: string; href: string };
  secondary: { label: string; href: string; external?: boolean };
};

/** Card content for hero slides 2 and 3 (slide 1 keeps the main H1 block). */
export default function HeroSlideContent({ copy, flipArrow }: { copy: HeroSlideCopy; flipArrow: boolean }) {
  return (
    <>
      <p className="text-[11px] tracking-[0.18em] uppercase font-bold text-[#4a3c2e] mb-4">{copy.eyebrow}</p>
      <p
        className="text-3xl md:text-4xl lg:text-[2.75rem] font-serif font-bold tracking-tight leading-[1.15] mb-5 text-[#2a2218]"
        role="heading"
        aria-level={2}
      >
        {copy.title} <span className="hero-accent block">{copy.accent}</span>
      </p>
      <p className="text-sm md:text-base text-[#2f261d] leading-relaxed mb-5 font-medium">{copy.text}</p>
      <ul className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {copy.points.map((p) => (
          <li
            key={p}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/75 border border-[#c9b896]/60 text-xs font-semibold text-[#3d2e22] shadow-2xs"
          >
            <Check className="w-3.5 h-3.5 text-[#a8402f]" strokeWidth={2.5} />
            {p}
          </li>
        ))}
      </ul>
      <div className="flex flex-col sm:flex-row sm:justify-center gap-3 w-full">
        <Link
          href={copy.primary.href}
          className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-rose text-white hover:bg-rose-dark shadow-lg hover:shadow-rose/30 font-semibold text-sm transition-all duration-300 btn-glow"
        >
          {copy.primary.label}
          <ArrowRight className={`w-4 h-4 ${flipArrow ? "rotate-180" : ""}`} />
        </Link>
        {copy.secondary.external ? (
          <a
            href={copy.secondary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full border border-[#3d342a]/25 bg-[#3d342a]/5 text-[#2c241c] hover:bg-[#3d342a]/10 font-semibold text-sm transition-all duration-300"
          >
            {copy.secondary.label}
          </a>
        ) : (
          <Link
            href={copy.secondary.href}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full border border-[#3d342a]/25 bg-[#3d342a]/5 text-[#2c241c] hover:bg-[#3d342a]/10 font-semibold text-sm transition-all duration-300"
          >
            {copy.secondary.label}
          </Link>
        )}
      </div>
    </>
  );
}
