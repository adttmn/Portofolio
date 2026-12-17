import Image from "next/image";
import {
  ArrowUpRight,
  ArrowUp,
  Github,
  Mail,
} from "lucide-react";
import Nav from "../components/Nav/Nav";
import HeroBackground from "../components/HeroBackground/HeroBackground";
import LanyardSlot from "../components/LanyardSlot/LanyardSlot";
import TypewriterName from "../components/TypewriterName/TypewriterName";
import Projects from "../components/Projects/Projects";
import Reveal from "../components/Reveal/Reveal";
import { copy, navIds, FULL_NAME, EMAIL_URL, GITHUB_URL } from "./copy";

function bi(idText: string, enText: string) {
  return (
    <>
      <span className="lang-id">{idText}</span>
      <span className="lang-en">{enText}</span>
    </>
  );
}

export default function Page() {
  const year = new Date().getFullYear();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#home">
        {bi(copy.id.skipToContent, copy.en.skipToContent)}
      </a>
      <div className="nav-scrim" aria-hidden="true" />
      <Nav />
      <Reveal />

      <main>
        <section id="home" className="hero-section section-anchor">
          <HeroBackground />
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>
                <span className="hero-hello">
                  {bi(copy.id.hello, copy.en.hello)}
                </span>
                <TypewriterName name={FULL_NAME} />
              </h1>
              <p className="hero-subhead">Full-Stack Web Developer</p>
              <p className="hero-description">
                {bi(copy.id.heroDescription, copy.en.heroDescription)}
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  {bi(copy.id.seeProjects, copy.en.seeProjects)}{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a className="button button-secondary" href={EMAIL_URL}>
                  {bi(copy.id.emailMe, copy.en.emailMe)}{" "}
                  <Mail size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <LanyardSlot />
          </div>
        </section>

        <section id="about" className="section section-anchor about-section">
          <div className="container about-layout">
            <figure className="about-photo-panel reveal">
              <Image
                src="/praditya.webp"
                alt="Foto profil Praditya Rizky Permana / Portrait of Praditya Rizky Permana"
                width={240}
                height={300}
                className="about-portrait"
              />
            </figure>
            <div className="about-content reveal">
              <span className="section-kicker">
                {bi(copy.id.aboutKicker, copy.en.aboutKicker)}
              </span>
              <p className="about-lead">
                {bi(copy.id.aboutLead, copy.en.aboutLead)}
              </p>
              <h2 className="about-statement">
                {bi(copy.id.aboutStatement, copy.en.aboutStatement)}
              </h2>
              <div className="about-detail reveal">
                <p>{bi(copy.id.aboutDetail, copy.en.aboutDetail)}</p>
                <p className="about-invite">
                  {bi(copy.id.aboutInvite, copy.en.aboutInvite)}
                  <a href="#contact">
                    {bi(copy.id.contactMe, copy.en.contactMe)}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <Projects />

        <section id="contact" className="section contact-section section-anchor">
          <div className="container contact-card reveal">
            <div className="contact-orb"></div>
            <div className="contact-grid">
              <div className="contact-copy">
                <span className="section-kicker light-kicker">
                  {bi(copy.id.contactKicker, copy.en.contactKicker)}
                </span>
                <h2>
                  {bi(copy.id.contactTitleA, copy.en.contactTitleA)}{" "}
                  {bi(copy.id.contactTitleB, copy.en.contactTitleB)}
                </h2>
                <p>{bi(copy.id.contactBody, copy.en.contactBody)}</p>
              </div>
              <div className="contact-links">
                <a className="contact-link" href={EMAIL_URL}>
                  <span className="contact-link-icon"><Mail size={20} aria-hidden="true" /></span>
                  <span className="contact-link-text">
                    <b>Email</b>
                    <small>{bi(copy.id.emailDesc, copy.en.emailDesc)}</small>
                  </span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a className="contact-link" href={GITHUB_URL} target="_blank" rel="noreferrer">
                  <span className="contact-link-icon"><Github size={20} aria-hidden="true" /></span>
                  <span className="contact-link-text">
                    <b>GitHub</b>
                    <small>{bi(copy.id.githubDesc, copy.en.githubDesc)}</small>
                  </span>
                  <ArrowUpRight size={17} aria-hidden="true" />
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
              <a className="brand footer-brand" href="#home">
                <span className="brand-mark">Portofolio<span>.</span></span>
              </a>
              <p className="footer-tagline">
                {bi(copy.id.footerTagline, copy.en.footerTagline)}
              </p>
            </div>
            <nav className="footer-nav" aria-label="Footer">
              {navIds.map((id) => (
                <a href={`#${id}`} key={id}>
                  {bi(copy.id.nav[id], copy.en.nav[id])}
                </a>
              ))}
            </nav>
          </div>
          <div className="footer-bottom">
            <p>
              {bi(copy.id.footerBuilt, copy.en.footerBuilt)}{" "}
              <b>{FULL_NAME}</b>.
            </p>
            <span>© {year} {bi(copy.id.footerRights, copy.en.footerRights)}</span>
            <a className="footer-top-button" href="#home">
              <ArrowUp size={14} aria-hidden="true" /> {bi(copy.id.backToTop, copy.en.backToTop)}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
