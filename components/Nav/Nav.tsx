"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Menu, X, Moon, Sun } from "lucide-react";
import { copy, navIds, type Lang } from "../../app/copy";
import { isLanyardMoving } from "../../lib/lanyard-motion";

export default function Nav() {
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("id");
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    const saved = window.localStorage.getItem("portfolio-lang");
    if (saved === "id" || saved === "en") {
      setLang(saved);
      root.dataset.lang = saved;
      root.lang = saved;
    } else {
      root.dataset.lang = "id";
    }

    const updateActiveSection = () => {
      let current: (typeof navIds)[number] = "home";
      for (const id of navIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 100) current = id;
      }
      setActiveSection(current);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  function navigateTo(id: string, event?: MouseEvent) {
    event?.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  }

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const next = isDark ? "light" : "dark";
    const root = document.documentElement;
    if (
      !("startViewTransition" in document) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      isLanyardMoving()
    ) {
      setTheme(next);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius =
      Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      ) + 4;
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-radius", `${radius}px`);
    root.classList.add("theme-transitioning");
    const transition = document.startViewTransition(() => {
      root.classList.toggle("dark", next === "dark");
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
    });
    transition.finished.finally(() => root.classList.remove("theme-transitioning"));
  }

  function changeLang(next: Lang) {
    const root = document.documentElement;
    if (
      !("startViewTransition" in document) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setLangValue(next);
      return;
    }
    root.classList.add("lang-transitioning");
    const transition = document.startViewTransition(() => {
      flushSync(() => setLangValue(next));
    });
    transition.finished.finally(() => root.classList.remove("lang-transitioning"));
  }

  function setLangValue(next: Lang) {
    const root = document.documentElement;
    root.dataset.lang = next;
    root.lang = next;
    window.localStorage.setItem("portfolio-lang", next);
    setLang(next);
  }

  const t = copy[lang];

  return (
    <header className="site-header">
      <nav className="nav-pill" aria-label="Primary">
        {navIds.map((id) => (
          <button
            type="button"
            key={id}
            className={`nav-pill-link${activeSection === id ? " active" : ""}`}
            aria-current={activeSection === id ? "location" : undefined}
            aria-label={t.nav[id]}
            onClick={() => navigateTo(id)}
          >
            <span className="lang-id">{copy.id.nav[id]}</span>
            <span className="lang-en">{copy.en.nav[id]}</span>
          </button>
        ))}
        <button
          type="button"
          className="lang-toggle"
          aria-label={
            lang === "id"
              ? "EN — Switch to English"
              : "ID — Ganti ke bahasa Indonesia"
          }
          onClick={() => changeLang(lang === "id" ? "en" : "id")}
        >
          {lang === "id" ? "EN" : "ID"}
        </button>
        <button
          type="button"
          className="theme-toggle"
          aria-label={isDark ? t.themeLight : t.themeDark}
          onClick={toggleTheme}
        >
          {mounted && isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          type="button"
          className={`mobile-menu${menuOpen ? " open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-nav">
          {navIds.map((id) => (
            <button type="button" key={id} onClick={() => navigateTo(id)}>
              <span className="lang-id">{copy.id.nav[id]}</span>
              <span className="lang-en">{copy.en.nav[id]}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
