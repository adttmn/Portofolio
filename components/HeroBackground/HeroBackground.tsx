"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

const Grainient = dynamic(() => import("../Grainient/Grainient"), {
  ssr: false,
});

export default function HeroBackground() {
  const [mounted, setMounted] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [heavyReady, setHeavyReady] = useState(false);
  const { resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setHeavyReady(true), {
        timeout: 1500,
      });
      return () => window.cancelIdleCallback(id);
    }
    const id = globalThis.setTimeout(() => setHeavyReady(true), 400);
    return () => globalThis.clearTimeout(id);
  }, []);

  return (
    <div
      className="hero-background"
      aria-hidden="true"
      key={isDark ? "dark" : "light"}
    >
      {reduceMotion || !heavyReady ? (
        <div className="hero-background-static" />
      ) : (
        <Grainient
          colors={
            isDark
              ? ["#0a0a0a", "#171717", "#262626", "#3f3f46", "#000000"]
              : ["#ffffff", "#dbeafe", "#bfdbfe", "#93c5fd", "#eff6ff"]
          }
          type="radial"
          speed={0.35}
          grainAmount={0}
          grainSize={1.2}
          grainAnimated={false}
          contrast={1}
        />
      )}
    </div>
  );
}
