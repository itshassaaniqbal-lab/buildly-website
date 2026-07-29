"use client";

import { useEffect, useState } from "react";

const projects = [
  {
    id: "01",
    name: "PULSE",
    kind: "HEALTH PLATFORM / 2026",
    summary: "A calmer way for care teams and patients to stay in sync.",
    description:
      "We designed and built a connected care platform spanning patient mobile apps, clinician dashboards, smart reminders, and real-time reporting.",
    result: "42% faster patient onboarding",
    tone: "lime",
  },
  {
    id: "02",
    name: "ATLAS",
    kind: "FINTECH PRODUCT / 2026",
    summary: "Complex financial decisions, made brilliantly simple.",
    description:
      "A modular finance workspace that turns live data into confident decisions through clear dashboards, scenarios, and collaborative approvals.",
    result: "3.1× more weekly engagement",
    tone: "blue",
  },
  {
    id: "03",
    name: "ASTER",
    kind: "COMMERCE EXPERIENCE / 2025",
    summary: "A storefront that feels as considered as the products.",
    description:
      "From product strategy to launch, we created a high-converting commerce system with a flexible content engine and fast global checkout.",
    result: "+68% conversion on mobile",
    tone: "coral",
  },
  {
    id: "04",
    name: "ORBIT",
    kind: "AI WORKSPACE / 2025",
    summary: "One intelligent place for ambitious teams to move work forward.",
    description:
      "An AI-native product that connects documents, decisions, and delivery while keeping people in control of every recommendation.",
    result: "11 hours saved per team, weekly",
    tone: "violet",
  },
];

const services = [
  ["01", "Product strategy", "Research, workshops, roadmaps"],
  ["02", "UX & UI design", "Flows, systems, prototypes"],
  ["03", "Web development", "Fast, expressive digital experiences"],
  ["04", "App development", "iOS, Android, and cross-platform"],
  ["05", "AI & automation", "Useful intelligence built into the product"],
  ["06", "Growth & support", "Launch, learn, improve, scale"],
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function ProjectVisual({ tone, name }: { tone: string; name: string }) {
  return (
    <div className={`project-visual ${tone}`} aria-hidden="true">
      <div className="visual-grid" />
      <div className="device">
        <div className="device-top"><i /><i /><i /></div>
        <div className="device-brand">{name}</div>
        <div className="device-copy">MAKE THE NEXT MOVE.</div>
        <div className="device-button">EXPLORE ↗</div>
      </div>
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="project-watermark">{name}</div>
    </div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showreel, setShowreel] = useState(false);
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    const started = Date.now();
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((Date.now() - started) / 1250) * 100));
      setProgress(next);
      if (next === 100) {
        window.clearInterval(timer);
        window.setTimeout(() => setLoading(false), 260);
      }
    }, 34);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.14 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [loading]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setShowreel(false);
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || showreel || activeProject ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, showreel, activeProject]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className={`loader ${loading ? "" : "loader-done"}`} aria-hidden={!loading}>
        <div className="loader-inner">
          <span className="loader-eye">◉</span>
          <strong>{progress.toString().padStart(3, "0")}</strong>
          <span>LOADING BUILDLY</span>
        </div>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Buildly home">
          <span className="brand-mark">B</span>
          <span>BUILDLY®<small>DIGITAL PRODUCT STUDIO</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#work">WORK</a>
          <a href="#about">ABOUT</a>
          <a href="#services">SERVICES</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <span>MENU</span><i /><i />
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-index">01</div>
          <div className="hero-copy">
            <p className="eyebrow">SOFTWARE — APPS — WEBSITES</p>
            <h1>
              <span>WE CREATE</span>
              <span>SOFTWARE, APPS</span>
              <span className="outline-line">&amp; WEBSITES</span>
              <span>THAT MOVE PEOPLE.</span>
            </h1>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <button className="showreel-button" onClick={() => setShowreel(true)}>
              <span>PLAY</span>
              <small>OUR SHOWREEL</small>
            </button>
          </div>
          <div className="hero-cross" aria-hidden="true">+</div>
        </section>

        <section className="intro section-pad" data-reveal>
          <div className="section-number">02</div>
          <div className="intro-copy">
            <p className="kicker">WE BUILD WHAT&apos;S NEXT</p>
            <h2>GREAT PRODUCTS SHOULD FEEL <em>INEVITABLE.</em></h2>
            <div className="intro-details">
              <p>
                BUILDLY is an independent digital product studio. We turn ambitious ideas into useful,
                memorable software—from the first sketch to the millionth user.
              </p>
              <a className="text-link" href="#about">MEET BUILDLY <Arrow /></a>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div>STRATEGY • DESIGN • DEVELOPMENT • LAUNCH • STRATEGY • DESIGN • DEVELOPMENT • LAUNCH •&nbsp;</div>
          <div>STRATEGY • DESIGN • DEVELOPMENT • LAUNCH • STRATEGY • DESIGN • DEVELOPMENT • LAUNCH •&nbsp;</div>
        </div>

        <section className="work section-pad" id="work">
          <div className="section-heading" data-reveal>
            <div className="section-number">03</div>
            <h2>SELECTED<br /><span>WORK</span></h2>
            <p>Products designed to work hard<br />and stay memorable.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project" key={project.name} data-reveal>
                <button className="project-media" onClick={() => setActiveProject(project)} aria-label={`View ${project.name} project`}>
                  <ProjectVisual tone={project.tone} name={project.name} />
                  <span className="view-project">VIEW CASE <Arrow /></span>
                </button>
                <div className="project-meta">
                  <span>{project.id}</span>
                  <h3>{project.name}</h3>
                  <p>{project.kind}</p>
                  <button onClick={() => setActiveProject(project)} aria-label={`Open ${project.name} details`}><Arrow /></button>
                </div>
                {index === 1 && (
                  <blockquote>
                    “BUILDLY FOUND THE SIMPLE PRODUCT inside our complicated idea.”
                    <cite>— MAYA CHEN, ATLAS COO</cite>
                  </blockquote>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-panel section-pad">
            <div className="section-number">04</div>
            <div className="about-content" data-reveal>
              <p className="kicker">ABOUT BUILDLY</p>
              <h2>SMALL TEAM.<br />BIG <em>ENERGY.</em></h2>
              <div className="about-grid">
                <p className="about-lead">
                  We&apos;re designers, engineers, strategists, and curious minds who believe the best digital
                  work happens when craft and technology share the same table.
                </p>
                <div className="about-note">
                  <p>Built for collaboration. Senior people stay close from kickoff to launch.</p>
                  <a href="#contact" className="text-link">START A PROJECT <Arrow /></a>
                </div>
              </div>
              <div className="stats">
                <div><strong>24</strong><span>PRODUCTS<br />LAUNCHED</span></div>
                <div><strong>08</strong><span>COUNTRIES<br />SERVED</span></div>
                <div><strong>12</strong><span>YEARS OF<br />EXPERIENCE</span></div>
                <div><strong>4.9</strong><span>AVERAGE CLIENT<br />RATING</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading compact" data-reveal>
            <div className="section-number">05</div>
            <h2>WHAT WE<br /><span>DO</span></h2>
            <p>One focused team for the<br />whole product journey.</p>
          </div>
          <div className="service-list" data-reveal>
            {services.map(([number, title, detail]) => (
              <div className="service-row" key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
                <i><Arrow /></i>
              </div>
            ))}
          </div>
        </section>

        <section className="process section-pad">
          <div className="section-number">06</div>
          <div className="process-heading" data-reveal>
            <p className="kicker">HOW WE WORK</p>
            <h2>NO BLACK BOXES.<br />JUST <em>PROGRESS.</em></h2>
          </div>
          <div className="process-grid">
            {[
              ["01", "DISCOVER", "We align on the opportunity, your users, and what success really means."],
              ["02", "DESIGN", "We prototype fast, test early, and shape a system that can grow."],
              ["03", "BUILD", "Our designers and engineers ship together in visible weekly increments."],
              ["04", "EVOLVE", "We launch, learn from real use, and keep improving what matters."],
            ].map(([n, title, copy]) => (
              <article key={title} data-reveal>
                <span>{n}</span><h3>{title}</h3><p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-number">07</div>
          <div className="contact-copy" data-reveal>
            <p>HAVE AN IDEA?</p>
            <a href="mailto:hello@buildly.studio">LET&apos;S BUILD<br /><span>SOMETHING GREAT</span> <Arrow /></a>
          </div>
          <div className="contact-meta">
            <div><span>NEW BUSINESS</span><a href="mailto:hello@buildly.studio">HELLO@BUILDLY.STUDIO</a></div>
            <div><span>SOCIAL</span><a href="#top">LINKEDIN ↗</a><a href="#top">INSTAGRAM ↗</a></div>
            <div><span>LOCAL TIME</span><p>WORLDWIDE / REMOTE</p></div>
          </div>
          <footer><span>© BUILDLY 2026</span><a href="#top">BACK TO TOP ↑</a><span>MADE WITH CARE</span></footer>
        </section>
      </main>

      <div className={`menu-overlay ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu-top"><span>BUILDLY®</span><button onClick={closeMenu}>CLOSE ×</button></div>
        <nav aria-label="Full-screen navigation">
          <a href="#work" onClick={closeMenu}><span>01</span>WORK</a>
          <a href="#about" onClick={closeMenu}><span>02</span>ABOUT</a>
          <a href="#services" onClick={closeMenu}><span>03</span>SERVICES</a>
          <a href="#contact" onClick={closeMenu}><span>04</span>CONTACT</a>
        </nav>
        <p>WE CREATE SOFTWARE, APPS &amp; WEBSITES.</p>
      </div>

      <div className={`modal showreel-modal ${showreel ? "open" : ""}`} aria-hidden={!showreel}>
        <button className="modal-close" onClick={() => setShowreel(false)}>CLOSE ×</button>
        <div className="reel-stage">
          <div className="reel-ring" />
          <p>IDEAS INTO</p><strong>DIGITAL<br />REALITY</strong><span>BUILDLY / SHOWREEL 01:12</span>
        </div>
      </div>

      <div className={`modal project-modal ${activeProject ? "open" : ""}`} aria-hidden={!activeProject}>
        {activeProject && (
          <>
            <button className="modal-close" onClick={() => setActiveProject(null)}>CLOSE ×</button>
            <div className="project-dialog">
              <div className="project-dialog-copy">
                <span>{activeProject.id} / {activeProject.kind}</span>
                <h2>{activeProject.name}</h2>
                <p className="project-summary">{activeProject.summary}</p>
                <p>{activeProject.description}</p>
                <div className="project-result"><small>RESULT</small>{activeProject.result}</div>
              </div>
              <ProjectVisual tone={activeProject.tone} name={activeProject.name} />
            </div>
          </>
        )}
      </div>
    </>
  );
}
