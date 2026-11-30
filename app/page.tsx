"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import SpotlightCard from "../components/SpotlightCard/SpotlightCard";
import GlareHover from "../components/GlareHover/GlareHover";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

const Lanyard = dynamic(() => import("../components/Lanyard/Lanyard"), {
  ssr: false,
});
const Grainient = dynamic(() => import("../components/Grainient/Grainient"), {
  ssr: false,
});
import {
  ArrowUpRight,
  ArrowUp,
  Github,
  Mail,
  Menu,
  X,
  Moon,
  Sun,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

type Lang = "id" | "en";

const copy = {
  id: {
    nav: { home: "Beranda", about: "Tentang", projects: "Proyek", contact: "Kontak" },
    langToggle: "EN",
    skipToContent: "Lewati ke konten",
    openProject: "Buka proyek",
    closeProject: "Tutup proyek",
    viewCode: "Lihat GitHub",
    themeLight: "Ganti ke tema terang",
    themeDark: "Ganti ke tema gelap",
    hello: "Halo, Saya",
    role: "FullStack Web Developer",
    heroDescription: "Mahasiswa S1 Rekayasa Perangkat Lunak di Universitas Bina Sarana Informatika. Fokus utama saya adalah merancang arsitektur database dan membangun aplikasi web end-to-end untuk menjawab kebutuhan operasional bisnis secara nyata.",
    seeProjects: "Lihat proyek saya",
    emailMe: "Email saya",
    lanyardAlt: "Kartu identitas Praditya Rizky Permana, FullStack Web Developer.",
    lanyardHint: "Tarik atau klik kartunya",
    portraitAlt: "Foto profil Praditya Rizky Permana",
    aboutKicker: "Tentang Saya",
    aboutLead: "Berangkat dari latar belakang Rekayasa Perangkat Lunak di Universitas Bina Sarana Informatika, saya melihat teknologi dari sisi paling praktisnya: bagaimana sebuah sistem benar-benar dipakai oleh tim di lapangan untuk memangkas pekerjaan manual dan meminimalkan kesalahan pencatatan.",
    aboutStatement: "Bagi saya, software development bukan sekadar menulis baris kode, melainkan memahami kebutuhan di lapangan dan menerjemahkan alur bisnis yang kompleks menjadi solusi digital yang efektif, terstruktur, dan mudah digunakan.",
    aboutDetail: "Fokus tersebut saya wujudkan melalui berbagai proyek sistem operasional, mulai dari POS coffee shop, manajemen inventory (grosir, material, dan spare part), hingga ERP Distributor. Di setiap proyek, saya terlibat penuh mulai dari memetakan alur bisnis, merancang struktur database yang akurat, sampai membangun aplikasi web end-to-end yang siap digunakan.",
    aboutInvite: "Tertarik berdiskusi soal sistem atau kolaborasi proyek?",
    contactMe: "Hubungi saya",
    projectsKicker: "Karya pilihan",
    projectsTitleA: "Project yang dibangun",
    projectsTitleB: "untuk operasional harian.",
    projectsAside: "POS coffee shop, inventory grosir dan sparepart, serta ERP distributor — semuanya sistem yang benar-benar berjalan.",
    contactKicker: "Hubungi saya",
    contactTitleA: "Mari bangun sistem",
    contactTitleB: "yang benar-benar dipakai.",
    contactBody: "Ceritakan alur bisnismu — saya bantu petakan jadi aplikasi yang jelas dan mudah dipakai tim.",
    contactButton: "Email Praditya",
    contactEmailDesc: "Untuk diskusi proyek, kolaborasi, atau pertanyaan.",
    contactGithubDesc: "Lihat kode dan proyek yang sudah saya bangun.",
    footerBuilt: "Dibangun oleh",
    footerRights: "Seluruh hak cipta dilindungi.",
    footerTagline: "Sistem operasional yang rapi, dari ide sampai dipakai tim.",
    backToTop: "Ke atas",
    projects: [
      { name: "POS Coffee Shop", category: "Point of Sale", description: "Mempercepat pencatatan pesanan kasir dan rekap penjualan harian kedai kopi secara real-time, lengkap dengan manajemen menu dan laporan keuangan otomatis.", status: "Selesai" },
      { name: "Management Inventory Grosir & POS", category: "Grosir & Retail", description: "Mengintegrasikan transaksi kasir grosir dengan kontrol mutasi stok dan pembelian barang sehingga selisih pencatatan gudang dapat diminimalkan.", status: "Selesai" },
      { name: "Inventory Stok Sparepart", category: "Manajemen Inventaris", description: "Mempermudah pelacakan ribuan SKU suku cadang, riwayat barang masuk-keluar, serta pemantauan stok menipis untuk operasional toko harian.", status: "Selesai" },
      { name: "Sistem ERP Distributor", category: "Manajemen Bisnis", description: "Menyatukan alur pengadaan barang, inventaris gudang, penjualan tunai, hingga pengiriman distributor dalam satu platform terpusat.", status: "Selesai" },
    ],
  },
  en: {
    nav: { home: "Home", about: "About", projects: "Projects", contact: "Contact" },
    langToggle: "ID",
    skipToContent: "Skip to content",
    openProject: "Open project",
    closeProject: "Close project",
    viewCode: "View on GitHub",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    hello: "Hi, I am",
    role: "FullStack Web Developer",
    heroDescription: "I am an undergraduate Software Engineering student at Universitas Bina Sarana Informatika. My main focus is architecting databases and building end-to-end web applications to support real-world business operations.",
    seeProjects: "See my projects",
    emailMe: "Email me",
    lanyardAlt: "Praditya Rizky Permana's ID card, FullStack Web Developer.",
    lanyardHint: "Drag or click the card",
    portraitAlt: "Portrait of Praditya Rizky Permana",
    aboutKicker: "About Me",
    aboutLead: "Coming from a Software Engineering background at Universitas Bina Sarana Informatika, I approach technology from its most practical side: how a system is actually used on the ground to cut manual work and reduce operational errors.",
    aboutStatement: "To me, software development goes beyond writing code—it’s about understanding real-world workflows and translating complex business processes into structured, effective, and user-friendly digital solutions.",
    aboutDetail: "I’ve applied this mindset across real operational systems, including Coffee Shop POS, Inventory Management (wholesale, hardware, and spare parts), and Distributor ERP. In every project, I handle the full lifecycle—from business workflow analysis and database architecture to end-to-end web development.",
    aboutInvite: "Interested in discussing systems or collaborating on a project?",
    contactMe: "Contact me",
    projectsKicker: "Selected work",
    projectsTitleA: "Projects built",
    projectsTitleB: "for daily operations.",
    projectsAside: "A coffee shop POS, wholesale and sparepart inventory, and a distributor ERP — all working systems.",
    contactKicker: "Get in touch",
    contactTitleA: "Let's build systems",
    contactTitleB: "your team actually uses.",
    contactBody: "Tell me about your business flow — I'll help turn it into a clear, easy-to-use application.",
    contactButton: "Email Praditya",
    contactEmailDesc: "For project discussions, collaboration, or questions.",
    contactGithubDesc: "Browse the code and projects I have built.",
    footerBuilt: "Built by",
    footerRights: "All rights reserved.",
    footerTagline: "Practical systems, from idea to everyday use.",
    backToTop: "Back to top",
    projects: [
      { name: "Coffee Shop POS", category: "Point of Sale", description: "Speeds up daily coffee shop order processing and real-time sales tracking, complete with menu management and automated financial reports.", status: "Completed" },
      { name: "Wholesale Inventory", category: "Inventory & POS", description: "Integrates wholesale cashier transactions with stock movement and purchasing controls to minimize warehouse inventory discrepancies.", status: "Completed" },
      { name: "Sparepart Inventory", category: "Inventory Management", description: "Simplifies tracking thousands of spare part SKUs, inbound-outbound stock history, and low-stock monitoring for daily store operations.", status: "Completed" },
      { name: "Distributor ERP", category: "Business Management", description: "Unifies procurement, warehouse inventory, cash sales, and distributor delivery workflows into a single centralized platform.", status: "Completed" },
    ],
  },
};

const navIds = ["home", "about", "projects", "contact"] as const;
const FULL_NAME = "Praditya Rizky Permana";

const GITHUB_URL = "https://github.com/adttmn";
const projects = [
  { number: "01", image: "/Coffeeshop.webp", repo: GITHUB_URL, stack: ["Laravel", "Vue 3", "MySQL", "Tailwind CSS"] },
  { number: "02", image: "/Grosir.webp", repo: GITHUB_URL, stack: ["Laravel", "Vue 3", "MySQL"] },
  { number: "03", image: "/Sparepart.webp", repo: GITHUB_URL, stack: ["Laravel", "Vue 3", "MySQL"] },
  { number: "04", image: "/Distributor.webp", repo: GITHUB_URL, stack: ["Laravel", "Inertia.js", "Vue 3", "MySQL"] },
];

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mounted, setMounted] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isPhone, setIsPhone] = useState(false);
  const [typedName, setTypedName] = useState(FULL_NAME);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const [projectVtActive, setProjectVtActive] = useState(false);
  const [lang, setLang] = useState<Lang>("id");
  const lenisRef = useRef<Lenis | null>(null);
  const lanyardMovingRef = useRef(false);
  const projectVtIdRef = useRef(0);
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";
  const t = copy[lang];

  useEffect(() => {
    setMounted(true);
    // CSS card intro animations would replay after the view transition ends.
    // Disable them for good where the morph handles the animation instead.
    if ("startViewTransition" in document) {
      document.documentElement.classList.add("vt-cards");
    }
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    setIsMobile(window.matchMedia("(max-width: 900px)").matches);
    setIsPhone(window.matchMedia("(max-width: 650px)").matches);
    const savedLang = window.localStorage.getItem("portfolio-lang");
    if (savedLang === "id" || savedLang === "en") setLang(savedLang);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    window.localStorage.setItem("portfolio-lang", lang);
    document.documentElement.lang = lang;
  }, [lang, mounted]);

  useEffect(() => {
    if (!mounted || reduceMotion) return;
    let cancelled = false;
    let timer = 0;
    let index = FULL_NAME.length;
    let deleting = true;
    const tick = () => {
      if (cancelled) return;
      setTypedName(FULL_NAME.slice(0, index));
      let delay = 70;
      if (deleting) {
        if (index === 0) {
          deleting = false;
          delay = 600;
        } else index -= 1;
      } else if (index === FULL_NAME.length) {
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
  }, [mounted, reduceMotion]);

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const next = isDark ? "light" : "dark";
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const supportsViewTransition =
      "startViewTransition" in document;
    // A view transition freezes the live DOM (WebGL included) and shows a snapshot.
    // While the card is swinging, use plain CSS transitions so the drag keeps running.
    if (!supportsViewTransition || prefersReducedMotion || lanyardMovingRef.current) {
      setTheme(next);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    // Reach the farthest viewport corner exactly, so the full easing curve is visible.
    const radius =
      Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      ) + 4;
    const root = document.documentElement;
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-radius", `${radius}px`);
    root.classList.add("theme-transitioning");
    const transition = document.startViewTransition(() => {
      root.classList.toggle("dark", next === "dark");
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
    });
    transition.finished.finally(() => {
      root.classList.remove("theme-transitioning");
    });
  }

  function changeLang(next: Lang) {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!("startViewTransition" in document) || prefersReducedMotion) {
      setLang(next);
      return;
    }
    document.documentElement.classList.add("lang-transitioning");
    const transition = document.startViewTransition(() => {
      flushSync(() => setLang(next));
    });
    transition.finished.finally(() => {
      document.documentElement.classList.remove("lang-transitioning");
    });
  }

  function toggleProject(index: number | null) {
    const next = expandedProject === index ? null : index;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!("startViewTransition" in document) || prefersReducedMotion) {
      setExpandedProject(next);
      return;
    }
    const root = document.documentElement;
    const id = ++projectVtIdRef.current;
    root.classList.add("project-transitioning");
    // Name the cards only for this transition so the theme wipe isn't affected.
    flushSync(() => setProjectVtActive(true));
    const transition = document.startViewTransition(() => {
      flushSync(() => setExpandedProject(next));
    });
    transition.finished.finally(() => {
      // A newer click cancels the previous transition; don't clear its state.
      if (id !== projectVtIdRef.current) return;
      root.classList.remove("project-transitioning");
      setProjectVtActive(false);
    });
  }

  function navigateTo(id: string, event?: MouseEvent) {
    event?.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (lenisRef.current && !prefersReducedMotion) {
      // Lenis already subtracts CSS scroll-margin-top; adding an offset double-counts it.
      lenisRef.current.scrollTo(target);
      return;
    }
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  useEffect(() => {
    // Nav follows the section whose top has reached the fixed pill, not a
    // mid-viewport band (which lit "About" while the hero was still on screen).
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

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("scroll", updateActiveSection);
    }

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenisRef.current = lenis;
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const animationContext = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      });
      gsap.from(".lanyard-shell", {
        x: 35,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.35,
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 42,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        });
      });
      gsap.utils
        .toArray<HTMLElement>(".project-card")
        .forEach((element, index) => {
          gsap.from(element, {
            y: 36,
            opacity: 0,
            duration: 0.75,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          });
        });
    });

    return () => {
      cancelAnimationFrame(rafId);
      animationContext.revert();
      lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener("scroll", updateActiveSection);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#home">
        {t.skipToContent}
      </a>
      <div className="nav-scrim" aria-hidden="true" />
      <header className="site-header">
        <nav className="nav-pill" aria-label="Primary">
          {navIds.map((id) => (
            <button
              type="button"
              key={id}
              className={`nav-pill-link${activeSection === id ? " active" : ""}`}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={() => navigateTo(id)}
            >
              {t.nav[id]}
            </button>
          ))}
          <button
            type="button"
            className="lang-toggle"
            aria-label={lang === "id" ? "Switch to English" : "Ganti ke bahasa Indonesia"}
            onClick={() => changeLang(lang === "id" ? "en" : "id")}
          >
            {t.langToggle}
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
                {t.nav[id]}
              </button>
            ))}
          </div>
        )}
      </header>
      <main>
        <section id="home" className="hero-section section-anchor">
          <div className="hero-background" aria-hidden="true" key={isDark ? "dark" : "light"}>
            {reduceMotion ? (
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
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>
                <span className="hero-hello">{t.hello}</span>
                <span className="hero-type-main">
                  {typedName}
                  {!reduceMotion && <span className="typing-caret" aria-hidden="true" />}
                </span>
              </h1>
              <p className="hero-subhead">{t.role}</p>
              <p className="hero-description">{t.heroDescription}</p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => navigateTo("projects")}
                >
                  {t.seeProjects} <ArrowUpRight size={17} />
                </button>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => navigateTo("contact")}
                >
                  {t.emailMe} <Mail size={16} />
                </button>
              </div>
            </div>

            <div className="lanyard-shell">
              <div className="lanyard">
                <div className="lanyard-fallback" aria-hidden="true">
                  <Image
                    src="/praditya.webp"
                    alt=""
                    width={240}
                    height={290}
                    priority
                  />
                </div>
                <Lanyard
                  frontImage="/praditya.webp"
                  backImage="/lanyard-back.webp"
                  strapImage="/lanyard-strap.webp"
                  size={isPhone ? 0.24 : isMobile ? 0.6 : 0.38}
                  strapLength={isMobile ? 3 : 1}
                  anchor="center"
                  strapColor="#000000"
                  cardColor="#ffffff"
                  metal="silver"
                  breeze={0}
                  intro
                  onMotionChange={(moving) => {
                    lanyardMovingRef.current = moving;
                  }}
                />
              </div>
              <span className="sr-only">{t.lanyardAlt}</span>
              <span className="lanyard-hint">{t.lanyardHint}</span>
            </div>
          </div>
        </section>

        <section id="about" className="section section-anchor about-section">
          <div className="container about-layout">
            <figure className="about-photo-panel reveal">
              <Image
                src="/praditya.webp"
                alt={t.portraitAlt}
                width={240}
                height={300}
                className="about-portrait"
              />
            </figure>

            <div className="about-content reveal">
              <span className="section-kicker">{t.aboutKicker}</span>
              <p className="about-lead">{t.aboutLead}</p>

              <h2 className="about-statement">{t.aboutStatement}</h2>

            <div className="about-detail reveal">
              <p>{t.aboutDetail}</p>
              <p className="about-invite">
                {t.aboutInvite}
                <a href="#contact" onClick={(event) => navigateTo("contact", event)}>
                  {t.contactMe}
                </a>
              </p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section projects-section section-anchor">
          <div className="container">
            <div className="section-topline reveal">
              <div className="section-heading">
                <span className="section-kicker">{t.projectsKicker}</span>
                <h2>{t.projectsTitleA}<br />{t.projectsTitleB}</h2>
              </div>
              <p className="section-aside">{t.projectsAside}</p>
            </div>
            <div className="project-grid featured-layout">
              {projects.map((project, index) =>
                index === expandedProject ? (
                  <SpotlightCard
                    key={project.number}
                    className="project-card featured"
                    role="button"
                    tabIndex={0}
                    aria-expanded={true}
                    aria-label={`${t.closeProject} ${t.projects[index].name}`}
                    onClick={() => toggleProject(null)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        toggleProject(null);
                      }
                    }}
                    style={{
                      viewTransitionName: projectVtActive
                        ? `project-${project.number}`
                        : undefined,
                    }}
                    theme={isDark ? "dark" : "light"}
                    spotlightColor={isDark ? "#ffffff" : "#2563eb"}
                    intensity={0.12}
                    spotlightSize={300}
                    borderGlow={0.5}
                  >
                    <div className="featured-body">
                      <GlareHover
                        className="project-image featured-image"
                        width="100%"
                        height="auto"
                        borderRadius="12px"
                        glareColor={isDark ? "#ffffff" : "#2563eb"}
                        glareOpacity={0.35}
                        variant="sheen"
                      >
                        <Image
                          src={project.image}
                          alt={t.projects[index].name}
                          fill
                          sizes="(max-width: 900px) 100vw, 55vw"
                        />
                      </GlareHover>
                      <div className="project-info">
                        <div className="project-topline">
                          <span className="project-category">{t.projects[index].category}</span>
                          <span className="project-topright">
                            <span className="project-number">{project.number}</span>
                            <ChevronUp size={15} className="project-chevron" aria-hidden="true" />
                          </span>
                        </div>
                        <h3>{t.projects[index].name}</h3>
                        <p>{t.projects[index].description}</p>
                        <div className="tag-list">
                          {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                        </div>
                        <div className="project-bottom">
                          <small>{t.projects[index].status}</small>
                          <a
                            className="project-repo"
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(event) => event.stopPropagation()}
                            onKeyDown={(event) => event.stopPropagation()}
                          >
                            <Github size={13} aria-hidden="true" /> {t.viewCode}
                          </a>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                ) : (
                  <article
                    key={project.number}
                    className="project-card compact"
                    role="button"
                    tabIndex={0}
                    aria-expanded={false}
                    aria-label={`${t.openProject} ${t.projects[index].name}`}
                    onClick={() => toggleProject(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        toggleProject(index);
                      }
                    }}
                    style={{
                      viewTransitionName: projectVtActive
                        ? `project-${project.number}`
                        : undefined,
                    }}
                  >
                    <div className="compact-image">
                      <Image
                        src={project.image}
                        alt={t.projects[index].name}
                        fill
                        sizes="160px"
                      />
                    </div>
                    <div className="compact-info">
                      <div className="project-topline">
                        <span className="project-category">{t.projects[index].category}</span>
                        <span className="project-topright">
                          <small className="compact-status">{t.projects[index].status}</small>
                          <span className="project-number">{project.number}</span>
                          <ChevronDown size={15} className="project-chevron" aria-hidden="true" />
                        </span>
                      </div>
                      <h3>{t.projects[index].name}</h3>
                      <p>{t.projects[index].description}</p>
                      <div className="tag-list">
                        {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                      <a
                        className="project-repo"
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        onKeyDown={(event) => event.stopPropagation()}
                      >
                        <Github size={13} aria-hidden="true" /> {t.viewCode}
                      </a>
                    </div>
                    <div className="project-bottom">
                      <small>{t.projects[index].status}</small>
                    </div>
                  </article>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section section-anchor">
          <div className="container contact-card reveal">
            <div className="contact-orb"></div>
            <div className="contact-grid">
              <div className="contact-copy">
                <span className="section-kicker light-kicker">{t.contactKicker}</span>
                <h2>{t.contactTitleA}<br />{t.contactTitleB}</h2>
                <p>{t.contactBody}</p>
              </div>
              <div className="contact-links">
                <a className="contact-link" href="mailto:adttmn@gmail.com">
                  <span className="contact-link-icon"><Mail size={20} /></span>
                  <span className="contact-link-text">
                    <b>Email</b>
                    <small>{t.contactEmailDesc}</small>
                  </span>
                  <ArrowUpRight size={17} />
                </a>
                <a className="contact-link" href="https://github.com/adttmn" target="_blank" rel="noreferrer">
                  <span className="contact-link-icon"><Github size={20} /></span>
                  <span className="contact-link-text">
                    <b>GitHub</b>
                    <small>{t.contactGithubDesc}</small>
                  </span>
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <a
                className="brand footer-brand"
                href="#home"
                onClick={(event) => navigateTo("home", event)}
              ><span className="brand-mark">Portofolio<span>.</span></span></a>
              <p className="footer-tagline">{t.footerTagline}</p>
            </div>
            <nav className="footer-nav" aria-label="Footer">
              {navIds.map((id) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => navigateTo(id)}
                >
                  {t.nav[id]}
                </button>
              ))}
            </nav>
          </div>
          <div className="footer-bottom">
            <p>{t.footerBuilt} <b>Praditya Rizky Permana</b>.</p>
            <span>© {new Date().getFullYear()} {t.footerRights}</span>
            <button
              type="button"
              className="footer-top-button"
              onClick={(event) => navigateTo("home", event)}
            >
              <ArrowUp size={14} /> {t.backToTop}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
