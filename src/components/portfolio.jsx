import { studies } from '../data/studies';
import { useState, useEffect, useRef } from "react";
import ProjectSlideshow from './ProjectSlideshow';

import { t as translations } from '../data/translations';

// ─── Styles ────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:wght@400;500&family=DM+Mono:wght@400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #F8F6F1;
    --text:      #1A1814;
    --muted:     #615D55;
    --accent:    #AC401E;
    --honey:     #F6D986;
    --powder:    #DCE6EF;
    --pine:      #183F35;
    --sage:      #DCE5D8;
    --sand:      #EDE3D5;
    --surface:   #EDEAE3;
    --border:    #D9D5CC;
    --serif:     'Cormorant Garamond', Georgia, serif;
    --sans:      'DM Sans', sans-serif;
    --mono:      'DM Mono', monospace;
    --max-w:     1080px;
    --pad-x:     clamp(24px, 5vw, 80px);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  /* ── Nav ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    padding: 20px var(--pad-x);
    display: flex; align-items: center; justify-content: space-between;
    transition: background 0.3s, backdrop-filter 0.3s, border-bottom 0.3s;
  }
  .nav.scrolled {
    background: rgba(248,246,241,0.88);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .nav-mono {
    font-family: var(--serif); font-size: 22px; font-weight: 400;
    letter-spacing: -0.02em; color: var(--text); text-decoration: none;
  }
  .nav-mono span { color: var(--accent); }
  .nav-links { display: flex; gap: 32px; list-style: none; }
  .nav-links a {
    font-family: var(--sans); font-size: 13px; font-weight: 500;
    letter-spacing: 0.08em; text-transform: uppercase;
    color: var(--muted); text-decoration: none;
    position: relative; transition: color 0.2s;
  }
  .nav-links a::after {
    content: ''; position: absolute; bottom: -2px; left: 0;
    width: 0; height: 1px; background: var(--accent);
    transition: width 0.25s ease;
  }
  .nav-links a:hover { color: var(--text); }
  .nav-links a:hover::after { width: 100%; }

  /* ── Hero ── */
  .hero {
    min-height: 94svh; padding: 112px var(--pad-x) 32px;
    display: grid; align-content: center; gap: clamp(44px, 8vh, 96px);
  }
  .hero-inner, .hero-footer {
    width: 100%; max-width: var(--max-w); margin: auto;
    display: flex; align-items: center; justify-content: space-between;
  }
  .hero-label, .hero-footer {
    font: 11px/1.6 var(--mono); letter-spacing: .12em;
    text-transform: uppercase; color: var(--muted);
  }
  .hero-name {
    font: 400 clamp(80px, 10.5vw, 144px)/.83 var(--serif);
    letter-spacing: -.055em; margin: 30px 0;
    animation: fadeUp .65s ease;
  }
  .hero-name em { display: block; font-weight: 300; }
  .hero-name span { color: var(--accent); }
  .hero-tagline { font-size: clamp(16px, 1.5vw, 20px); color: var(--muted); max-width: 35ch; }
  .work-link {
    display: inline-flex; gap: 30px; align-items: center; margin-top: 26px;
    background: var(--accent); color: white; text-decoration: none; padding: 13px 22px;
    border-radius: 30px; font-size: 15px; transition: background .2s;
  }
  .work-link:hover { background: var(--text); }
  .portrait { position: relative; width: 39%; margin-right: 3%; flex: none; }
  .portrait img {
    display: block; width: 100%; aspect-ratio: 4/5; object-fit: cover;
    border-radius: 50% 50% 3px 3px;
  }
  .portrait::before {
    content: ''; position: absolute; inset: 4% -5% -4% 5%;
    border: 1px solid var(--accent); border-radius: 50% 50% 3px 3px;
    z-index: -1; transition: transform .4s;
  }
  .portrait:hover::before { transform: translate(5px, 5px); }
  .hero-footer { border-top: 1px solid var(--border); padding-top: 20px; }
  .availability::before {
    content: ''; display: inline-block; width: 8px; height: 8px;
    border-radius: 50%; background: #39805b; margin-right: 10px;
  }
  @media (max-width: 680px) {
    .hero { padding-top: 94px; }
    .hero-inner { flex-direction: column; align-items: start; gap: 34px; }
    .portrait { width: min(80%, 320px); align-self: end; margin-right: 5%; }
    .portrait img { aspect-ratio: 1; }
    .hero-footer { flex-wrap: wrap; gap: 10px; font-size: 10px; }
  }
  /* ── Sections ── */
  .section { padding: 120px var(--pad-x); }
  .section-inner { max-width: var(--max-w); margin: 0 auto; }
  .section-label {
    font-family: var(--mono); font-size: 11px; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--accent); margin-bottom: 16px;
  }
  .section-title {
    font-family: var(--serif); font-size: clamp(32px, 4vw, 48px);
    font-weight: 400; letter-spacing: -0.02em; line-height: 1.1;
    margin-bottom: 48px;
  }
  .section-divider {
    width: 100%; height: 1px; background: var(--border); margin-bottom: 80px;
  }

  /* ── About ── */
  .about-grid {
    display: grid; grid-template-columns: 1fr 1.4fr; gap: 80px; align-items: start;
  }
  #about { padding-bottom: 48px; }
  #about .section-title { font-size: clamp(44px, 5vw, 68px); margin: 0; }
  .about-body { font-size: clamp(16px, 1.4vw, 18px); line-height: 1.75; color: var(--muted); }
  .about-body p + p { margin-top: 18px; }
  .about-body p:first-child { color: var(--text); }
  .nav-mono { margin-right: auto; }
  .language, .menu-toggle {
    cursor: pointer; font: 13px var(--mono); color: var(--text);
    border: 1px solid var(--border); border-radius: 24px;
    min-height: 44px; padding: 0 14px; margin-left: 12px;
  }
  .language { order: 2; margin-left: 32px; }
  .menu-toggle { display: none; }
  .nav button:hover { background: var(--sand); }
  /* ── Work ── */
  #work { padding-top: 80px; }
  #work .section-divider { display: none; }
  .project-list { display: grid; gap: clamp(60px, 9vw, 112px); }
  .project-card { min-width: 0; scroll-margin-top: 90px; }
  .study-link {
    display: inline-block; color: var(--accent); font-weight: 500;
    padding: 12px 0; margin-top: 12px; text-underline-offset: 6px;
  }
  .study-link:hover { color: var(--text); }
  .project-actions { display: flex; flex-wrap: wrap; column-gap: 24px; }
  .study { max-width: 960px; margin: auto; padding: 100px var(--pad-x); }
  .study h1 { font: 400 clamp(44px, 6vw, 82px)/1 var(--serif); letter-spacing: -.035em; margin: 20px 0; }
  .study p { max-width: 62ch; font-size: 18px; color: var(--muted); margin-bottom: 24px; }
  .study section { margin: 64px 0; padding-top: 20px; border-top: 1px solid var(--border); }
  .study img { display: block; max-width: 100%; margin: auto; cursor: zoom-in; }
  .study .mobile-shot { background: var(--honey); padding: 5%; display: block; }
  .study .mobile-shot img { width: min(100%, 440px); }
  .study-next { display: block; color: inherit; text-decoration: none; }
  .study-next:hover { color: var(--accent); }
  .project-title {
    font: 400 clamp(32px, 4vw, 52px)/1.08 var(--serif);
    letter-spacing: -.025em; margin: 20px 0 12px;
  }
  .project-desc { max-width: 65ch; color: var(--muted); margin-bottom: 20px; }
  .gallery { display: flex; align-items: center; justify-content: center; gap: 3%; }
  .gallery img {
    max-height: 84%; max-width: 88%; border-radius: 6px;
    box-shadow: 0 12px 30px #15212b30;
  }
  .desktop { background: var(--powder); aspect-ratio: 1.55; }
  .desktop img { border: clamp(3px, .7vw, 9px) solid #24272b; }
  .mobile { background: var(--honey); aspect-ratio: 1.7; overflow: hidden; }
  .mobile img { max-width: 36%; border-radius: 5% / 4%; }
  .mobile .preview { max-width: 25%; max-height: 64%; transform: translateY(10%); }
  .charts { background: var(--pine); aspect-ratio: 1.6; }
  .gallery-controls {
    display: flex; align-items: center; gap: 14px; padding-top: 14px;
    font: 12px var(--mono); color: var(--muted);
  }
  .gallery-controls span:first-child { margin-right: auto; }
  .gallery-controls button {
    background: transparent; border: 1px solid var(--border); border-radius: 50%;
    cursor: pointer; color: var(--text); width: 44px; height: 44px; font-size: 20px;
  }
  .gallery-controls button:hover { color: white; background: var(--text); }
  @media (max-width: 680px) {
    .mobile, .charts { aspect-ratio: 1; }
    .mobile .preview { display: none; }
    .mobile img { max-width: 84%; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation-duration: .01ms !important; transition: none !important; }
  }
  .tag-list { display: flex; flex-wrap: wrap; gap: 8px; }
  .tag {
    font-family: var(--mono); font-size: 11px; letter-spacing: 0.06em;
    color: var(--muted); border: 1px solid var(--border);
    padding: 4px 10px; border-radius: 2px;
  }

  /* ── Skills ── */
  .skills-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 60px;
  }
  .skill-group-label {
    font-family: var(--mono); font-size: 11px; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--accent); margin-bottom: 24px;
  }
  .skill-list { list-style: none; display: flex; flex-direction: column; gap: 12px; }
  .skill-item {
    display: flex; align-items: center; gap: 14px;
    font-size: 15px; color: var(--text); line-height: 1;
  }
  .skill-item::before {
    content: ''; width: 4px; height: 4px;
    background: var(--accent); border-radius: 50%; flex-shrink: 0;
  }

  /* ── Contact ── */
  .contact-section { background: var(--sage);
    padding: 120px var(--pad-x);
    text-align: center;
    border-top: 1px solid var(--border);
  }
  .contact-heading {
    font-family: var(--serif); font-size: clamp(40px, 6vw, 72px);
    font-weight: 300; font-style: italic; letter-spacing: -0.03em;
    margin-bottom: 32px;
  }
  .contact-email {
    font-family: var(--serif); font-size: clamp(18px, 2.5vw, 24px);
    font-weight: 400; color: var(--accent); text-decoration: none;
    border-bottom: 1px solid transparent; transition: border-color 0.2s;
  }
  .contact-email:hover { border-color: var(--accent); }
  .contact-links {
    display: flex; justify-content: center; gap: 32px;
    margin-top: 48px; list-style: none;
  }
  .contact-links a {
    font-family: var(--mono); font-size: 12px; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--muted); text-decoration: none;
    transition: color 0.2s;
  }
  .contact-links a:hover { color: var(--text); }
  .footer-copy {
    font-family: var(--mono); font-size: 11px; letter-spacing: 0.08em;
    color: var(--muted); margin-top: 64px;
  }

  /* ── Reveal animation ── */
  .reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  /* ── Keyframes ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  ::selection { background: var(--sand); color: var(--text); }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 4px; }
  .reveal:focus-within { opacity: 1; transform: none; transition: none; }
  .nav-links a[aria-current] { color: var(--text); }
  .nav-links a[aria-current]::after { width: 100%; }
  .nav-links button { background: transparent; }
  .nav-links button:hover, .tag { background: var(--sand); }
  .tag { border-color: transparent; color: var(--text); }
  .gallery { touch-action: pan-y pinch-zoom; overflow: hidden; }
  .gallery img { user-select: none; }
  .study section a { display: block; }
  @keyframes reading { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes slide-in { from { opacity: .55; translate: 0 5px; } }
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: scroll()) {
      .nav::after {
        content: ''; position: absolute; inset: auto 0 0; height: 2px;
        background: var(--accent); transform-origin: left;
        animation: reading linear both; animation-timeline: scroll(root);
      }
    }
    .gallery img:not(.preview) { animation: slide-in .25s ease-out; }
    .gallery-controls button, .gallery img, .study img, .work-link span, .arrow {
      transition: transform .28s ease, background-color .2s, color .2s;
    }
    .arrow { display: inline-block; }
    .gallery-controls button:active { transform: scale(.92); }
    @media (hover: hover) {
      .gallery:hover img:not(.preview), .study section a:hover img { transform: scale(1.018); }
      .work-link:hover span { transform: translateY(3px); }
      a:hover .arrow { transform: translate(3px, -3px); }
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .reveal { opacity: 1; transform: none; }
    .portrait:hover::before { transform: none; }
  }
  /* ── Responsive ── */
  @media (max-width: 768px) {
    .about-grid, .skills-grid { grid-template-columns: 1fr; gap: 28px; }
    .nav { padding-block: 12px; }
    .language { order: initial; margin-left: 0; }
    .menu-toggle { display: flex; align-items: center; gap: 10px; }
    .menu-toggle span { font-size: 19px; }
    .nav-links { display: none; }
    .nav.open { background: var(--bg); }
    .nav.open .nav-links {
      display: grid; position: absolute; top: 100%; left: 0; right: 0;
      background: var(--bg); padding: 8px var(--pad-x) 22px; gap: 0;
      max-height: calc(100dvh - 68px); overflow: auto;
      border-bottom: 1px solid var(--border); box-shadow: 0 18px 24px #1a181410;
      animation: fadeUp .2s ease-out;
    }
    .nav-links a {
      display: block; padding: 14px 0; font: 400 28px var(--serif);
      text-transform: none; letter-spacing: 0; border-top: 1px solid var(--border);
    }
    .nav-links a[aria-current] { color: var(--accent); }
    .nav-links a::after { display: none; }
    .section { padding: 80px var(--pad-x); }
  }
`;

// ─── Data ──────────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    num: "01", slug: "seinajoki",
    layout: "desktop",
    title: { en: "Seinäjoki — Maintenance ERP", fi: "Seinäjoki — Huoltokorjaamon ERP" },
    year: "2026",
    desc: {
      en: "I designed the interface and built the Dataverse tables for a maintenance system our team developed for the City of Seinäjoki.",
      fi: "Suunnittelin käyttöliittymän ja rakensin Dataverse-taulut tiimimme kehittämään Seinäjoen kaupungin huoltokorjaamon toiminnanohjausjärjestelmään."
    },
    tags: ["UI/UX", "Power Apps", "Dataverse"],
    images: ["/images/Aloitusnäyttö.png", "/images/Laiterekisteri.png", "/images/Huoltotapahtumat.png"]
  
  },
  {
    num: "02", slug: "lego",
    prototypeUrl: "https://www.figma.com/proto/9yeneVcK6IoYmNH9QeyL0Q/LEGO-redesign-Desktop?node-id=361-374&starting-point-node-id=361%3A374&t=8EBwjV5DphYOKHn1-1",
    layout: "mobile",
    title: { en: "LEGO — The Collector’s Shelf", fi: "LEGO — Keräilijän hylly" },
    year: "2026",
    desc: {
      en: "Our student team redesigned LEGO for Adults in Figma and prototyped Your Shelf, a feature that lets collectors track the sets they own.",
      fi: "Uudistimme opiskelijatiimissä LEGO for Adults -palvelun Figmassa ja suunnittelimme Your Shelf -prototyypin, jonka avulla keräilijät voivat seurata omaa kokoelmaansa."
    },
    tags: ["Figma", "UI/UX", "Prototyping"],
    images: ["/images/LEGOLP.png", "/images/LEGOCA.png", "/images/LEGOPR.png", "/images/LEGORO.png", "/images/LEGOSH.png"]
  },
  {
    num: "03", slug: "nfl",
    layout: "charts",
    title: { en: "NFL — Predicting Performance", fi: "NFL — Menestyksen ennustaminen" },
    year: "2025",
    desc: {
      en: "I used Python to visualize the 2018 NFL season, group teams by similar statistics and build a regression model to predict performance.",
      fi: "Visualisoin NFL-kauden 2018 tilastoja Pythonilla, ryhmittelin joukkueita tilastojen perusteella ja rakensin regressiomallin suorituskyvyn ennustamiseen."
    },
    tags: ["Python", "Pandas", "Seaborn", "scikit-learn"],
    images: ["/images/Datapic1.png", "/images/DataPic2.png", "/images/DataPic3.png"]
    
  },
];


// ─── Hooks ─────────────────────────────────────────────────────────────────
function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, [threshold]);
  return scrolled;
}

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── Components ────────────────────────────────────────────────────────────
import { useLang } from '../context/LanguageContext';

function Nav({ scrolled, inStudy }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (inStudy) return;
    const sections = [...document.querySelectorAll("main > section[id]")];
    const update = () => {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.findLast(section => section.getBoundingClientRect().top <= window.innerHeight * .35);
      setActive(bottom ? "contact" : current?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [inStudy]);
  const selected = inStudy ? "work" : active;
  const { lang, toggle } = useLang();
  const txt = translations[lang];
  const [open, setOpen] = useState(false);
  const nav = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 769px)");
    const close = () => setOpen(false);
    const outside = event => {
      if (!nav.current?.contains(event.target)) close();
    };
    const escape = event => {
      if (event.key === "Escape") {
        close();
        trigger.current?.focus();
      }
    };
    desktop.addEventListener("change", close);
    window.addEventListener("hashchange", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("hashchange", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <nav ref={nav} className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <a href="#" className="nav-mono" onClick={() => setOpen(false)}>V<span>.</span></a>
      <button className="language" onClick={toggle} aria-label={lang === "en" ? "Suomeksi" : "In English"}>
        {lang === "en" ? "FI" : "EN"}
      </button>
      <button className="menu-toggle" ref={trigger} aria-expanded={open}
        aria-controls="section-links" onClick={() => setOpen(value => !value)}>
        {open ? txt.closeMenu : txt.menu}
        <span aria-hidden="true">{open ? "×" : "☰"}</span>
      </button>
      <ul className="nav-links" id="section-links">
        {["work", "skills", "about", "contact"].map((anchor, i) => (
          <li key={anchor}>
            <a href={`#${anchor}`} onClick={() => setOpen(false)}
              aria-current={selected === anchor ? "location" : undefined}>{txt.nav[i]}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Hero() {
  const { lang } = useLang();
  const txt = translations[lang];
  return (
    <section className="hero">
      <div className="hero-inner">
        <div>
          <p className="hero-label">{txt.heroLabel}</p>
          <h1 className="hero-name">Valtteri <em>Vartio<span>.</span></em></h1>
          <p className="hero-tagline">{txt.heroTagline}</p>
          <a className="work-link" href="#work">{txt.viewWork} <span aria-hidden="true">↓</span></a>
        </div>
        <div className="portrait">
          <img src="/images/cvkuva.jpg" alt="Valtteri Vartio" />
        </div>
      </div>
      <div className="hero-footer">
        <span className="availability">{txt.availability}</span>
        <span>{txt.heroLocation}</span>
      </div>
    </section>
  );
}

function About() {
  const ref = useReveal();
  const { lang } = useLang();
  const txt = translations[lang];
  return (
    <section className="section" id="about">
      <div className="section-inner">
        <div className="section-divider" />
        <div className="about-grid reveal" ref={ref}>
          <div>
            <p className="section-label">{txt.aboutLabel}</p>
            <h2 className="section-title">{txt.aboutTitle}</h2>
          </div>
          <div className="about-body">
            <p>{txt.aboutBody}</p>
            <p>{txt.aboutDetail}</p>
            <a className="study-link" href="/CV 2026.pdf" download>
              {txt.downloadCV} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PrototypeLink({ project }) {
  const { lang } = useLang();
  if (!project.prototypeUrl) return null;
  return (
    <a className="study-link" href={project.prototypeUrl} target="_blank" rel="noopener noreferrer">
      {translations[lang].viewPrototype} <span className="arrow" aria-hidden="true">↗</span>
    </a>
  );
}

function ProjectCard({ project, index}) {
  const ref = useReveal();
  const { lang } = useLang();
  return (
    <article
      id={project.slug} className="project-card reveal"
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <ProjectSlideshow project={project} lang={lang} />
      <h3 className="project-title">{project.title[lang]}</h3>
      <p className="project-desc">{project.desc[lang]}</p>
      <div className="tag-list">
        {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
      </div>
      <div className="project-actions">
        <a className="study-link" href={`#work/${project.slug}`}>{translations[lang].caseStudy} <span className="arrow" aria-hidden="true">↗</span></a>
        <PrototypeLink project={project} />
      </div>
    </article>
  );
}

function Work() {
  const ref = useReveal();
  const { lang } = useLang();
  const txt = translations[lang];
  return (
    <section className="section" id="work">
      <div className="section-inner">
        <div className="section-divider" />
        <p className="section-label">{txt.workLabel}</p>
        <h2 className="section-title reveal" ref={ref}>{txt.workTitle}</h2>
        <div className="project-list">
          {PROJECTS.map((p, i) => <ProjectCard key={p.num} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const ref = useReveal();
  const { lang } = useLang();
  const txt = translations[lang];
  console.log('lang:', lang);
  console.log('txt:', txt);
  console.log('designSkills:', txt?.designSkills);
  return (
    <section className="section" id="skills">
      <div className="section-inner">
        <div className="section-divider" />
        <p className="section-label">{txt.skillsLabel}</p>
        <h2 className="section-title">{txt.skillsTitle}</h2>
        <div className="skills-grid reveal" ref={ref}>
          <div>
            <p className="skill-group-label">{txt.designSkillsLabel}</p>
            <ul className="skill-list">
              {txt.designSkills.map(s => <li key={s} className="skill-item">{s}</li>)}
            </ul>
          </div>
          <div>
            <p className="skill-group-label">{txt.technicalSkillsLabel}</p>
            <ul className="skill-list">
              {txt.technicalSkills.map(s => <li key={s} className="skill-item">{s}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const ref = useReveal();
  const { lang } = useLang();
  const txt = translations[lang];
  return (
    <section className="contact-section" id="contact">
      <div className="reveal" ref={ref}>
        <h2 className="contact-heading">{txt.contactHeading}</h2>
        <a href="mailto:valtterivartio@gmail.com" className="contact-email">valtterivartio@gmail.com</a>
        <ul className="contact-links">
          <li>
            <a href="https://github.com/valvart1/Portfolio/tree/main" target="_blank" rel="noopener noreferrer">
            GitHub
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/valtteri-vartio-a060921ab/" target="_blank" rel="noopener noreferrer">
            Linked In
            </a>
          </li>
          <li>
            <a href="/CV 2026.pdf" target="_blank" rel="noopener noreferrer">
            Read.cv</a>
          </li>
        </ul>
        <p className="footer-copy">© 2026 Valtteri Vartio</p>
      </div>
    </section>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────
function CaseStudy({ project, next }) {
  const { lang } = useLang();
  const txt = translations[lang];
  return (
    <article className="study">
      <a className="study-link" href={`#${project.slug}`}>← {txt.back}</a>
      <div className="hero-label">{project.year} / {project.tags.join(" · ")}</div>
      <h1>{project.title[lang]}</h1>
      <p>{project.desc[lang]}</p>
      <PrototypeLink project={project} />
      {studies[project.slug].map((step, index) => {
        const [heading, body] = step[lang];
        const src = project.images[step.image];
        return (
          <section key={src}>
            <span className="hero-label">0{index + 1} / 03</span>
            <h2 className="project-title">{heading}</h2>
            <p>{body}</p>
            <a href={src} target="_blank" rel="noreferrer"
              className={project.layout === "mobile" ? "mobile-shot" : undefined}>
              <img src={src} alt={heading} loading={index ? "lazy" : "eager"} />
            </a>
          </section>
        );
      })}
      <a className="study-next" href={`#work/${next.slug}`}>
        <span className="hero-label">{txt.next} <span className="arrow" aria-hidden="true">↗</span></span>
        <div className="project-title">{next.title[lang]}</div>
      </a>
    </article>
  );
}

export default function Portfolio() {
  const scrolled = useScrolled();
  const { lang } = useLang();
  const [hash, setHash] = useState(window.location.hash);
  const index = PROJECTS.findIndex(p => hash === `#work/${p.slug}`);
  const project = PROJECTS[index];

  useEffect(() => {
    const navigate = () => setHash(window.location.hash);
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = (project ? project.title[lang] : "Portfolio") + " | Valtteri Vartio";
  }, [project, lang]);

  useEffect(() => {
    if (project || !hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, project]);

  return (
    <>
      <style>{css}</style>
      <Nav scrolled={scrolled} inStudy={Boolean(project)} />
      <main>
        {project ? (
          <CaseStudy key={project.slug} project={project} next={PROJECTS[(index + 1) % PROJECTS.length]} />
        ) : (
          <>
            <Hero />
            <About />
            <Work />
            <Skills />
            <Contact />
          </>
        )}
      </main>
    </>
  );
}
