"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  Github,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Eye,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import SpotlightCard from "../SpotlightCard/SpotlightCard";
import GlareHover from "../GlareHover/GlareHover";
import { copy, projects } from "../../app/copy";

export default function Projects() {
  const [mounted, setMounted] = useState(false);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [previewPhoto, setPreviewPhoto] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [projectVtActive, setProjectVtActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const vtIdRef = useRef(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const featuredVideoRef = useRef<HTMLVideoElement>(null);
  const { resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
    if ("startViewTransition" in document) {
      document.documentElement.classList.add("vt-cards");
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMotionChange = (event: MediaQueryListEvent) =>
      setReducedMotion(event.matches);
    mq.addEventListener("change", onMotionChange);
    return () => mq.removeEventListener("change", onMotionChange);
  }, []);

  useEffect(() => {
    const video = featuredVideoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    if (expandedProject === null) return;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }, [expandedProject, reducedMotion]);

  useEffect(() => {
    if (previewIndex === null) return;
    featuredVideoRef.current?.pause();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewIndex(null);
      const current = projects[previewIndex];
      if (!current || current.video) return;
      const count = current.images.length;
      if (count <= 1) return;
      if (event.key === "ArrowLeft") {
        setSlideDir(-1);
        setPreviewPhoto((i) => (i - 1 + count) % count);
      }
      if (event.key === "ArrowRight") {
        setSlideDir(1);
        setPreviewPhoto((i) => (i + 1) % count);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewIndex]);

  function toggleProject(index: number | null) {
    const next = expandedProject === index ? null : index;
    if (
      !("startViewTransition" in document) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setExpandedProject(next);
      return;
    }
    const root = document.documentElement;
    const id = ++vtIdRef.current;
    root.classList.add("project-transitioning");
    flushSync(() => setProjectVtActive(true));
    const transition = document.startViewTransition(() => {
      flushSync(() => setExpandedProject(next));
    });
    transition.finished.finally(() => {
      if (id !== vtIdRef.current) return;
      root.classList.remove("project-transitioning");
      setProjectVtActive(false);
    });
  }

  const bilingual = (idText: string, enText: string) => (
    <>
      <span className="lang-id">{idText}</span>
      <span className="lang-en">{enText}</span>
    </>
  );

  const totalCount = String(projects.length).padStart(2, "0");
  const videoCount = projects.filter((project) => project.video).length;

  return (
    <section id="projects" className="section projects-section section-anchor">
      <div className="container">
        <div className="section-topline reveal">
          <div className="section-heading">
            <span className="section-kicker">
              {bilingual(copy.id.projectsKicker, copy.en.projectsKicker)}
            </span>
            <h2>
              {bilingual(copy.id.projectsTitleA, copy.en.projectsTitleA)}
              <br />
              {bilingual(copy.id.projectsTitleB, copy.en.projectsTitleB)}
            </h2>
          </div>
          <div className="projects-meta-summary">
            <span className="projects-meta-item">
              <strong>{totalCount}</strong>{" "}
              {bilingual(copy.id.projectsUnit, copy.en.projectsUnit)}
            </span>
            {videoCount > 0 && (
              <>
                <span className="projects-meta-sep" aria-hidden="true">·</span>
                <span className="projects-meta-item">
                  <strong>{videoCount}</strong>{" "}
                  {bilingual(copy.id.videoDemosUnit, copy.en.videoDemosUnit)}
                </span>
              </>
            )}
          </div>
        </div>
        <div className="project-grid featured-layout">
          {projects.map((project, index) => {
            const idMeta = copy.id.projectsMeta[index];
            const enMeta = copy.en.projectsMeta[index];
            const featured = index === expandedProject;
            const vtName = projectVtActive
              ? `project-${project.number}`
              : undefined;

            if (featured) {
              return (
                <SpotlightCard
                  key={project.number}
                  className="project-card featured"
                  role="button"
                  tabIndex={0}
                  aria-expanded={true}
                  onClick={() => toggleProject(null)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      toggleProject(null);
                    }
                  }}
                  style={{ viewTransitionName: vtName }}
                  theme={isDark ? "dark" : "light"}
                  spotlightColor={isDark ? "#ffffff" : "#2563eb"}
                  intensity={0.12}
                  spotlightSize={300}
                  borderGlow={0.5}
                >
                  <div className="featured-body">
                    {project.video ? (
                      <div className="project-image featured-image featured-video">
                        <video
                          ref={featuredVideoRef}
                          className="project-video"
                          src={project.video}
                          poster={project.image}
                          controls
                          playsInline
                          autoPlay={!reducedMotion}
                          preload="metadata"
                          width={1600}
                          height={900}
                          onClick={(event) => event.stopPropagation()}
                          onKeyDown={(event) => event.stopPropagation()}
                          aria-label={`${idMeta.name} — ${copy.id.watchDemo} / ${enMeta.name} — ${copy.en.watchDemo}`}
                        />
                        <button
                          type="button"
                          className="project-video-expand"
                          aria-label={`${idMeta.name} — ${copy.id.fullPreview} / ${enMeta.name} — ${copy.en.fullPreview}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            featuredVideoRef.current?.pause();
                            setPreviewPhoto(0);
                            setSlideDir(1);
                            setPreviewIndex(index);
                          }}
                          onKeyDown={(event) => event.stopPropagation()}
                        >
                          <Maximize2 size={14} aria-hidden="true" />
                          <span>
                            {bilingual(copy.id.fullPreview, copy.en.fullPreview)}
                          </span>
                        </button>
                      </div>
                    ) : (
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
                          alt={`${idMeta.name} / ${enMeta.name}`}
                          fill
                          sizes="(max-width: 900px) 100vw, 55vw"
                        />
                        <button
                          type="button"
                          className="project-preview-trigger"
                          aria-label={`${idMeta.name} — ${copy.id.viewPreview} / ${enMeta.name} — ${copy.en.viewPreview}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            setPreviewPhoto(0);
                            setSlideDir(1);
                            setPreviewIndex(index);
                          }}
                          onKeyDown={(event) => event.stopPropagation()}
                        >
                          <Eye size={16} aria-hidden="true" />
                          <span className="project-preview-label">
                            {bilingual(copy.id.viewPreview, copy.en.viewPreview)}
                          </span>
                        </button>
                      </GlareHover>
                    )}
                    <div className="project-info">
                      <div className="project-topline">
                        <span className="project-category">
                          {bilingual(idMeta.category, enMeta.category)}
                        </span>
                        <span className="project-topright">
                          <span className="project-number">{project.number}</span>
                          <ChevronUp size={15} className="project-chevron" aria-hidden="true" />
                        </span>
                      </div>
                      <h3>{bilingual(idMeta.name, enMeta.name)}</h3>
                      <p>{bilingual(idMeta.description, enMeta.description)}</p>
                      <div className="tag-list">
                        {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                      <div className="project-bottom">
                        <small>{bilingual(idMeta.status, enMeta.status)}</small>
                        <a
                          className="project-repo"
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          onKeyDown={(event) => event.stopPropagation()}
                        >
                          <Github size={13} aria-hidden="true" />{" "}
                          {bilingual(copy.id.viewCode, copy.en.viewCode)}
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              );
            }

            return (
              <article
                key={project.number}
                className="project-card compact"
                role="button"
                tabIndex={0}
                aria-expanded={false}
                onClick={() => toggleProject(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleProject(index);
                  }
                }}
                style={{ viewTransitionName: vtName }}
              >
                <div className="compact-image">
                  <Image
                    src={project.image}
                    alt={`${idMeta.name} / ${enMeta.name}`}
                    fill
                    sizes="(max-width: 900px) 110px, 248px"
                  />
                  <button
                    type="button"
                    className={`project-preview-trigger${project.video ? " is-video" : ""}`}
                    aria-label={
                      project.video
                        ? `${idMeta.name} — ${copy.id.watchDemo} / ${enMeta.name} — ${copy.en.watchDemo}`
                        : `${idMeta.name} — ${copy.id.viewPreview} / ${enMeta.name} — ${copy.en.viewPreview}`
                    }
                    onClick={(event) => {
                      event.stopPropagation();
                      setPreviewPhoto(0);
                      setSlideDir(1);
                      setPreviewIndex(index);
                    }}
                    onKeyDown={(event) => event.stopPropagation()}
                  >
                    {project.video ? (
                      <>
                        <span className="project-video-badge" aria-hidden="true">
                          <Play size={15} fill="currentColor" />
                        </span>
                        <span className="project-preview-label">
                          {bilingual(copy.id.watchDemo, copy.en.watchDemo)}
                        </span>
                      </>
                    ) : (
                      <>
                        <Eye size={15} aria-hidden="true" />
                        <span className="project-preview-label">
                          {bilingual(copy.id.viewPreview, copy.en.viewPreview)}
                        </span>
                      </>
                    )}
                  </button>
                </div>
                <div className="compact-info">
                  <div className="project-topline">
                    <span className="project-topleft">
                      <span className="project-category">
                        {bilingual(idMeta.category, enMeta.category)}
                      </span>
                      {project.video && (
                        <span className="project-demo-pill">
                          <Play size={9} fill="currentColor" aria-hidden="true" />
                          Video Demo
                        </span>
                      )}
                    </span>
                    <span className="project-topright">
                      <span className="project-number">{project.number}</span>
                      <ChevronDown size={15} className="project-chevron" aria-hidden="true" />
                    </span>
                  </div>
                  <h3>{bilingual(idMeta.name, enMeta.name)}</h3>
                  <p>{bilingual(idMeta.description, enMeta.description)}</p>
                  <div className="tag-list">
                    {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-bottom">
                    <small>{bilingual(idMeta.status, enMeta.status)}</small>
                    <div className="project-actions">
                      {project.video && (
                        <button
                          type="button"
                          className="project-demo-action"
                          onClick={(event) => {
                            event.stopPropagation();
                            toggleProject(index);
                          }}
                          onKeyDown={(event) => event.stopPropagation()}
                        >
                          <Play size={11} fill="currentColor" aria-hidden="true" />
                          {bilingual(copy.id.watchDemo, copy.en.watchDemo)}
                        </button>
                      )}
                      <a
                        className="project-repo"
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        onKeyDown={(event) => event.stopPropagation()}
                      >
                        <Github size={13} aria-hidden="true" />{" "}
                        {bilingual(copy.id.viewCode, copy.en.viewCode)}
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {previewIndex !== null && (() => {
        const project = projects[previewIndex];
        const idMeta = copy.id.projectsMeta[previewIndex];
        const enMeta = copy.en.projectsMeta[previewIndex];
        return (
          <div
            className="project-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${idMeta.name} / ${enMeta.name}`}
            onClick={() => setPreviewIndex(null)}
          >
            <button
              ref={closeRef}
              type="button"
              className="project-lightbox-close"
              aria-label={`${copy.id.closePreview} / ${copy.en.closePreview}`}
              onClick={() => setPreviewIndex(null)}
            >
              <X size={20} aria-hidden="true" />
            </button>
            <div
              className="project-lightbox-body"
              onClick={(event) => event.stopPropagation()}
            >
              {project.video ? (
                <video
                  key={`video-${previewIndex}`}
                  className="project-lightbox-video"
                  src={project.video}
                  poster={project.image}
                  controls
                  playsInline
                  autoPlay={!reducedMotion}
                  preload="metadata"
                  width={1600}
                  height={900}
                  aria-label={`${idMeta.name} — ${copy.id.watchDemo} / ${enMeta.name} — ${copy.en.watchDemo}`}
                />
              ) : (
                <>
                  <Image
                    key={`${previewIndex}-${previewPhoto}`}
                    src={project.images[previewPhoto]}
                    alt={`${idMeta.name} / ${enMeta.name} — ${previewPhoto + 1}/${project.images.length}`}
                    width={1600}
                    height={900}
                    className={`project-lightbox-image ${slideDir > 0 ? "from-right" : "from-left"}`}
                    sizes="100vw"
                    priority
                  />
                  {project.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="project-lightbox-nav project-lightbox-prev"
                        aria-label={`${copy.id.prevImage} / ${copy.en.prevImage}`}
                        onClick={() => {
                          setSlideDir(-1);
                          setPreviewPhoto((i) => (i - 1 + project.images.length) % project.images.length);
                        }}
                      >
                        <ChevronLeft size={22} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="project-lightbox-nav project-lightbox-next"
                        aria-label={`${copy.id.nextImage} / ${copy.en.nextImage}`}
                        onClick={() => {
                          setSlideDir(1);
                          setPreviewPhoto((i) => (i + 1) % project.images.length);
                        }}
                      >
                        <ChevronRight size={22} aria-hidden="true" />
                      </button>
                      <span className="project-lightbox-count">
                        {previewPhoto + 1} / {project.images.length}
                      </span>
                    </>
                  )}
                </>
              )}
              <p className="project-lightbox-caption">
                {bilingual(idMeta.name, enMeta.name)}
              </p>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
