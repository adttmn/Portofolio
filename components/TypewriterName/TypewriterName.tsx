"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  name: string;
};

export default function TypewriterName({ name }: Props) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [showCaret, setShowCaret] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const el = textRef.current;
    if (!el) return;
    let cancelled = false;
    let timer = 0;

    // Wait for the loading screen exit (~950ms), then type the full name once
    // and settle permanently on the complete name.
    timer = window.setTimeout(() => {
      if (cancelled) return;
      setShowCaret(true);
      let index = 0;
      el.textContent = "";

      const tick = () => {
        if (cancelled) return;
        index += 1;
        el.textContent = name.slice(0, index);
        if (index < name.length) {
          timer = window.setTimeout(tick, 55);
        } else {
          timer = window.setTimeout(() => {
            if (!cancelled) setShowCaret(false);
          }, 1200);
        }
      };

      tick();
    }, 950);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [name]);

  return (
    <span className="hero-type-main">
      <span ref={textRef}>{name}</span>
      {showCaret && <span className="typing-caret" aria-hidden="true" />}
    </span>
  );
}
