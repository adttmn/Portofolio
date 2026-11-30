"use client";

import { useEffect, useState } from "react";

const copy = {
  id: {
    title: "Halaman tidak ditemukan",
    body: "Tautannya mungkin salah atau halamannya sudah dipindahkan. Kembali ke beranda untuk melanjutkan.",
    cta: "Kembali ke beranda",
  },
  en: {
    title: "Page not found",
    body: "The link may be incorrect or the page has moved. Head back home to keep exploring.",
    cta: "Back to home",
  },
};

export default function NotFound() {
  const [lang, setLang] = useState<"id" | "en">("id");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-lang");
    if (saved === "id" || saved === "en") setLang(saved);
  }, []);

  const t = copy[lang];

  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <span className="section-kicker">404</span>
        <h1>{t.title}</h1>
        <p>{t.body}</p>
        <a className="button button-primary" href="/">
          {t.cta}
        </a>
      </div>
    </main>
  );
}
