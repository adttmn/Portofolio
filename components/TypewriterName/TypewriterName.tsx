"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  name: string;
};

export default function TypewriterName({ name }: Props) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduceMotion(reduced);
    if (reduced) return;

    const el = textRef.current;
    if (!el) return;
    let cancelled = false;
    let timer = 0;
    let index = name.length;
    let deleting = true;

    const tick = () => {
      if (cancelled) return;
      // Mutate the text node directly: no React state update (and no full
      // component re-render) on every 70ms step.
      el.textContent = name.slice(0, index);
      let delay = 70;
      if (deleting) {
        if (index === 0) {
          deleting = false;
          delay = 600;
        } else index -= 1;
      } else if (index === name.length) {
        deleting = true;
        delay = 1800;
      } else {
        index += 1;
      }
      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, 2200);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [name]);

  return (
    <span className="hero-type-main">
      <span ref={textRef}>{name}</span>
      {!reduceMotion && <span className="typing-caret" aria-hidden="true" />}
    </span>
  );
}
