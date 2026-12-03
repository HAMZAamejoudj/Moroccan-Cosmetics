"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type HeroSlide = {
  src: string;
  alt: string;
  /** Short label shown above the dots. */
  caption: string;
  /** CSS object-position, e.g. "center" or "50% 70%". */
  position?: string;
};

type Props = {
  slides: HeroSlide[];
  /** Controlled index of the visible slide (the hero card follows it). */
  active: number;
  onChange: (index: number) => void;
  intervalMs?: number;
  /** Accessible names for the dot buttons: "Show slide {n}". */
  dotLabel: (n: number) => string;
};

/**
 * Full-bleed background slideshow: cross-fade + slow zoom (Ken Burns),
 * caption pill and dot navigation. Advances automatically every
 * `intervalMs` (default 5 s). Reduced-motion users get a static slide.
 */
export default function HeroSlider({ slides, active, onChange, intervalMs = 5000, dotLabel }: Props) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onMq = () => setReduced(mq.matches);
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  // Restart the timer whenever the slide changes (so a dot click gets a full 5 s).
  useEffect(() => {
    if (reduced || slides.length < 2) return;
    const id = window.setTimeout(() => {
      onChange((active + 1) % slides.length);
    }, intervalMs);
    return () => window.clearTimeout(id);
  }, [active, reduced, slides.length, intervalMs, onChange]);

  return (
    <div className="absolute inset-0 z-0">
      {slides.map((s, i) => {
        const isActive = i === active;
        return (
          <div
            key={s.src}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!isActive}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              sizes="100vw"
              style={{ objectPosition: s.position ?? "center" }}
              className={`object-cover ${isActive && !reduced ? "hero-kenburns" : ""}`}
            />
          </div>
        );
      })}

      {/* Soft vignette so the centred card stays readable on any photo */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(40,30,22,0.10)_0%,rgba(40,30,22,0.45)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#2a2018]/55 to-transparent" />

      {/* Caption + dots */}
      <div className="absolute inset-x-0 bottom-6 md:bottom-8 z-20 flex flex-col items-center gap-3 px-4">
        <p
          key={active}
          className="hero-caption-in rounded-full bg-black/35 backdrop-blur-sm px-4 py-1.5 text-xs md:text-sm font-semibold tracking-wide text-white"
          aria-live="polite"
        >
          {slides[active]?.caption}
        </p>
        <div className="flex items-center gap-2.5">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => onChange(i)}
              aria-label={dotLabel(i + 1)}
              aria-current={i === active}
              className="relative h-2.5 overflow-hidden rounded-full bg-white/45 transition-all duration-500 hover:bg-white/70"
              style={{ width: i === active ? 40 : 10 }}
            >
              {/* Progress bar on the active dot shows time until the next slide */}
              {i === active && !reduced ? (
                <span
                  key={`p-${active}`}
                  className="hero-dot-progress absolute inset-y-0 start-0 rounded-full bg-white"
                  style={{ animationDuration: `${intervalMs}ms` }}
                />
              ) : i === active ? (
                <span className="absolute inset-0 rounded-full bg-white" />
              ) : null}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
