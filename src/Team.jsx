import React from "react";
import "./team.css";

const people = [
  {
    "name": "Réka Csáki",
    "role": "Port Operations Workflow Lead",
    "bio": "Maps how operations teams identify an exception, find the right owner, and hand it off with the necessary context.",
    "image": "/team-portraits/reka-csaki.jpg"
  },
  {
    "name": "Bálint Zágoni",
    "role": "Evidence Systems Lead",
    "bio": "Defines how timestamps, documents, and conflicting records stay attached to an exception during review.",
    "image": "/team-portraits/balint-zagoni.jpg"
  },
  {
    "name": "Lili Vũ",
    "role": "Product Design Lead",
    "bio": "Designs review views that put the next action alongside the reason for it.",
    "image": "/team-portraits/lili-vu.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-porttriage" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Budapest, Hungary</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the PortTriage team</Heading>
          <p>The perspectives behind PortTriage’s work on traceable exceptions and operational handoffs.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
