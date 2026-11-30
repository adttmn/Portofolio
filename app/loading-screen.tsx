"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import ShinyText from "../components/ShinyText/ShinyText";
import DotGrid from "../components/DotGrid/DotGrid";

const MIN_VISIBLE_MS = 1500;
const EXIT_MS = 400;

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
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
    let frame = 0;

    const tick = () => {
      const elapsed = performance.now() - startedAt;
      setProgress(Math.min(100, Math.round((elapsed / MIN_VISIBLE_MS) * 100)));
      if (elapsed < MIN_VISIBLE_MS) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const finish = () => {
      const elapsed = performance.now() - startedAt;
      const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
      exitTimer = window.setTimeout(() => {
        setProgress(100);
        setExiting(true);
        hideTimer = window.setTimeout(() => setVisible(false), EXIT_MS);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      cancelAnimationFrame(frame);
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
        intro
        mouseInteraction={false}
        clickShock={false}
      />
      <div className="loading-inner">
        {clientReady ? (
          <ShinyText
            text="Praditya Rizky Permana"
            className="loading-name"
            color={dark ? "#fafafa" : "#0f172a"}
            shineColor={dark ? "#93c5fd" : "#2563eb"}
            speed={1.2}
            trigger="loop"
          />
        ) : (
          <span className="loading-name">Praditya Rizky Permana</span>
        )}
        <span className="loading-role">FullStack Web Developer</span>
        <div className="loading-progress">
          <span className="loading-percent">{progress}%</span>
          <span className="loading-bar">
            <span
              className="loading-bar-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </span>
        </div>
      </div>
    </div>
  );
}
