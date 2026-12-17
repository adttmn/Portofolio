"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import ShinyText from "../components/ShinyText/ShinyText";
import DotGrid from "../components/DotGrid/DotGrid";

const MIN_VISIBLE_MS = 800;
const EXIT_MS = 400;

// Kept separate so its 50ms updates never re-render DotGrid/ShinyText.
function LoadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      const next = Math.min(
        100,
        Math.round(((performance.now() - startedAt) / MIN_VISIBLE_MS) * 100),
      );
      setProgress(next);
      if (next >= 100) window.clearInterval(timer);
    }, 50);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="loading-progress">
      <span className="loading-percent">{progress}%</span>
      <span className="loading-bar">
        <span
          className="loading-bar-fill"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </span>
    </div>
  );
}

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [clientReady, setClientReady] = useState(false);
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";

  useEffect(() => {
    setClientReady(true);
  }, []);

  useEffect(() => {
    const startedAt = performance.now();
    let exitTimer = 0;
    let hideTimer = 0;

    const finish = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - startedAt));
      exitTimer = window.setTimeout(() => {
        setExiting(true);
        hideTimer = window.setTimeout(() => setVisible(false), EXIT_MS);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`loading-screen${exiting ? " exiting" : ""}`}
      aria-hidden="true"
    >
      <DotGrid
        className="loading-glow"
        dotSize={3}
        gap={22}
        baseColor={dark ? "#3f3f46" : "#bfdbfe"}
        activeColor={dark ? "#fafafa" : "#2563eb"}
        glow={0.3}
        opacity={0.7}
        intro={false}
        mouseInteraction={false}
        clickShock={false}
        dpr={1}
      />
      <div className="loading-inner">
        {clientReady ? (
          <ShinyText
            text="Praditya Rizky Permana"
            className="loading-name"
            color={dark ? "#fafafa" : "#0f172a"}
            shineColor={dark ? "#93c5fd" : "#2563eb"}
            speed={1.2}
            trigger="view"
          />
        ) : (
          <span className="loading-name">Praditya Rizky Permana</span>
        )}
        <span className="loading-role">Full-Stack Web Developer</span>
        <LoadingProgress />
      </div>
    </div>
  );
}
