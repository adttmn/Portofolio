"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Github,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import SpotlightCard from "../SpotlightCard/SpotlightCard";
import GlareHover from "../GlareHover/GlareHover";
import { copy, projects } from "../../app/copy";

export default function Projects() {
  const [mounted, setMounted] = useState(false);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const [projectVtActive, setProjectVtActive] = useState(false);
  const vtIdRef = useRef(0);
  const { resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
    if ("startViewTransition" in document) {
      document.documentElement.classList.add("vt-cards");
    }
  }, []);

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
          <p className="section-aside">
            {bilingual(copy.id.projectsAside, copy.en.projectsAside)}
          </p>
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
                    </GlareHover>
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
                    sizes="160px"
                  />
                </div>
                <div className="compact-info">
                  <div className="project-topline">
                    <span className="project-category">
                      {bilingual(idMeta.category, enMeta.category)}
                    </span>
                    <span className="project-topright">
                      <small className="compact-status">
                        {bilingual(idMeta.status, enMeta.status)}
                      </small>
                      <span className="project-number">{project.number}</span>
                      <ChevronDown size={15} className="project-chevron" aria-hidden="true" />
                    </span>
                  </div>
                  <h3>{bilingual(idMeta.name, enMeta.name)}</h3>
                  <p>{bilingual(idMeta.description, enMeta.description)}</p>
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
                    <Github size={13} aria-hidden="true" />{" "}
                    {bilingual(copy.id.viewCode, copy.en.viewCode)}
                  </a>
                </div>
                <div className="project-bottom">
                  <small>{bilingual(idMeta.status, enMeta.status)}</small>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
