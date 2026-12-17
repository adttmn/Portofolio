"use client";

import { useEffect, useRef, useState } from "react";

const MIN_VISIBLE_MS = 800;
const EXIT_MS = 400;

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const startedAt = performance.now();
    let exitTimer = 0;
    let hideTimer = 0;

    const tick = window.setInterval(() => {
      const next = Math.min(
        100,
        Math.round(((performance.now() - startedAt) / MIN_VISIBLE_MS) * 100),
      );
      if (percentRef.current) percentRef.current.textContent = `${next}%`;
      if (next >= 100) window.clearInterval(tick);
    }, 50);

    const finish = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - startedAt));
      exitTimer = window.setTimeout(() => {
        if (percentRef.current) percentRef.current.textContent = "100%";
        setExiting(true);
        hideTimer = window.setTimeout(() => setVisible(false), EXIT_MS);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      window.clearInterval(tick);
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
      <span className="loading-glow" />
      <span className="loading-dots" />
      <div className="loading-inner">
        <span className="loading-name">Praditya Rizky Permana</span>
        <span className="loading-role">Full-Stack Web Developer</span>
        <div className="loading-progress">
          <span ref={percentRef} className="loading-percent">
            0%
          </span>
          <span className="loading-bar">
            <span className="loading-bar-fill" />
          </span>
        </div>
      </div>
    </div>
  );
}
