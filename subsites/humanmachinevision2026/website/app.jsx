import { useState } from "react";
import { renderPage } from "../../../src/render-page.jsx";
import { navItems, site } from "./content.js";
import "./styles.css";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-intro">{description}</p>}
    </div>
  );
}

function SpeakerCard({ speaker }) {
  const [isOpen, setIsOpen] = useState(true);
  const cardClasses = ["speaker-card", speaker.cardClass, isOpen && "is-open"];

  return (
    <article className={cardClasses.filter(Boolean).join(" ")}>
      <button
        className="speaker-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-controls={speaker.id}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="speaker-portrait">
          <img
            src={speaker.photo}
            alt={`Portrait of ${speaker.name}`}
            style={{
              objectPosition: speaker.photoPosition,
              transform: `translateY(${speaker.photoOffsetY}) scale(${speaker.photoScale})`,
              transformOrigin: "center top",
            }}
          />
        </span>
        <span className="speaker-summary">
          <span className="speaker-name">{speaker.name}</span>
          <span className="speaker-role">{speaker.role}</span>
        </span>
      </button>
      <div className="speaker-bio" id={speaker.id} hidden={!isOpen}>
        <p>{speaker.bio}</p>
      </div>
    </article>
  );
}

function Poster() {
  return (
    <section className="poster-shell">
      <div className="container">
        <div className="poster">
          <div className="poster-topline">
            <div>
              <h1>{site.title}</h1>
              <p className="poster-eventline"><em>{site.event}</em> @ {site.eventLine}</p>
              <p className="poster-room">{site.venue} • {site.room}</p>
            </div>
            <div className="poster-badge" aria-label="Conference details">
              <span className="poster-badge-mark">SIGGRAPH 2026</span>
              <span>Los Angeles</span>
              <span>Technical Workshop</span>
            </div>
          </div>

          <div className="poster-stage">
            <div className="poster-visual" aria-hidden="true">
              <div className="poster-visual-copy">
                <p className="poster-kicker">{site.venue}</p>
                <p>{site.posterNote}</p>
              </div>
            </div>

            <aside className="poster-sidecard">
              <p className="eyebrow">Workshop at a glance</p>
              <p>{site.overview}</p>
              <ul>
                {site.overviewBullets.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="meta-pills">
                {site.meta.map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="poster-actions">
                <a className="button button-secondary" href="./workshop_doc.pdf">Workshop PDF</a>
              </div>
            </aside>

            <div className="speaker-strip" id="speakers">
              {site.speakers.map((speaker) => <SpeakerCard key={speaker.id} speaker={speaker} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Workshop() {
  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#poster">{site.shortTitle}</a>
          <nav className="nav" aria-label="Primary">
            {navItems.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </div>
      </header>

      <main id="poster">
        <Poster />

        <section className="section" id="agenda">
          <div className="container">
            <SectionHeading eyebrow="Agenda" title="Half-day schedule" description={site.agendaNote} />
            <div className="agenda">
              {site.agenda.map(([time, label]) => (
                <div className="agenda-row" key={time}>
                  <span>{time}</span>
                  <strong>{label}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <SectionHeading eyebrow="About" title="Why connect human and machine vision?" description={site.subtitle} />
            <div className="panel-grid panel-grid-wide">
              {site.about.map((paragraph) => (
                <article className="panel panel-prose" key={paragraph}>
                  <p>{paragraph}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-tinted" id="topics">
          <div className="container">
            <SectionHeading eyebrow="Topics" title="Discussion themes" />
            <div className="topic-grid">
              {site.topics.map(({ title, body }) => (
                <article className="topic-card" key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-tinted" id="organizers">
          <div className="container">
            <SectionHeading eyebrow="Organizers" title="Workshop team" />
            <div className="organizer-grid">
              {site.organizers.map(({ name, role, body }) => (
                <article className="person-card" key={name}>
                  <h3>{name}</h3>
                  <p className="person-role">{role}</p>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <div className="contact-panel">
              <div className="contact-copy">
                <p className="eyebrow">Contact</p>
                <h2>Get in touch</h2>
                <p>Primary contact: Kenneth Chen, <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
                <p>Keywords: {site.contact.keywords}</p>
                <ul className="contact-list">
                  {site.organizers.map(({ name, email }) => (
                    <li key={email}>{name}: <a href={`mailto:${email}`}>{email}</a></li>
                  ))}
                </ul>
              </div>
              <div className="contact-actions">
                <a className="button button-primary" href={`mailto:${site.contact.email}`}>Email Organizer</a>
                <a className="button button-secondary" href="./workshop_doc.pdf">Open Proposal PDF</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

renderPage(<Workshop />);
