"use client";

import { useEffect, useState } from "react";

type Props = {
  phrases: string[];
  className?: string;
  typeMs?: number;
  deleteMs?: number;
  holdMs?: number;
};

/**
 * Types each phrase, holds it, erases it, then moves to the next.
 * Purely visual (aria-hidden): the full accent text is rendered separately for
 * screen readers and search engines. Respects prefers-reduced-motion.
 */
export default function HeroTypewriter({
  phrases,
  className = "",
  typeMs = 70,
  deleteMs = 35,
  holdMs = 1800,
}: Props) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(phrases[0] ?? "");
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced || phrases.length === 0) return;
    const full = phrases[index % phrases.length];

    let delay: number;
    if (!deleting && text === full) delay = holdMs;
    else if (deleting && text === "") delay = 400;
    else delay = deleting ? deleteMs : typeMs;

    const id = window.setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else if (deleting) {
        setText(full.slice(0, text.length - 1));
      } else {
        setText(full.slice(0, text.length + 1));
      }
    }, delay);
    return () => window.clearTimeout(id);
  }, [text, deleting, index, phrases, reduced, typeMs, deleteMs, holdMs]);

  const shown = reduced ? phrases[0] : text;

  return (
    <span className={`hero-typewriter ${className}`} aria-hidden="true">
      {shown}
      <span className="hero-typewriter-caret" />
    </span>
  );
}
