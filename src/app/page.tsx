import { SectionShell } from "@/components/section-shell";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="page-frame">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <SiteHeader />

      <section className="hero glass-panel">
        <div className="hero-copy">
          <span className="eyebrow">Apple-inspired liquid glass aesthetic</span>
          <h1>
            Modern software products with a clean technical core and a premium,
            deliberate surface.
          </h1>
          <p>{profile.intro}</p>
          <div className="hero-actions">
            <a className="primary-action" href="#contact">
              Start a conversation
            </a>
            <a className="secondary-action" href="#work">
              View selected work
            </a>
          </div>
        </div>

        <div className="hero-aside">
          <div className="hero-card prism-card">
            <span className="status-pill">{profile.availability}</span>
            <div className="hero-meta">
              <p>{profile.name}</p>
              <span>{profile.role}</span>
            </div>
            <dl>
              <div>
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{profile.email}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="metrics-grid">
        {profile.metrics.map((metric) => (
          <article key={metric.label} className="glass-panel metric-card">
            <strong>{metric.value}</strong>
            <p>{metric.label}</p>
          </article>
        ))}
      </section>

      <SectionShell
        eyebrow="Selected Work"
        title="Projects built around clarity, utility, and strong presentation."
        description={profile.summary}
      >
        <div id="work" className="project-grid">
          {profile.projects.map((project) => (
            <article key={project.title} className="glass-panel project-card">
              <div className="project-heading">
                <span>{project.year}</span>
                <h3>{project.title}</h3>
              </div>
              <p>{project.description}</p>
              <ul className="tag-list" aria-label={`${project.title} stack`}>
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="project-outcome">{project.outcome}</p>
              {project.href ? (
                <a href={project.href} target="_blank" rel="noreferrer">
                  Open repository
                </a>
              ) : (
                <span className="muted-link">Private or local project</span>
              )}
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Core Focus"
        title="A professional profile that combines technical delivery with product taste."
      >
        <div id="focus" className="focus-grid">
          <div className="glass-panel narrative-card">
            <h3>What I optimize for</h3>
            <p>{profile.summary}</p>
            <ul className="highlight-list">
              {profile.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="capability-column">
            {profile.capabilities.map((capability) => (
              <article key={capability.title} className="glass-panel capability-card">
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Professional Story"
        title="Recent direction and working rhythm."
      >
        <div id="story" className="timeline">
          {profile.timeline.map((item) => (
            <article key={item.title} className="glass-panel timeline-card">
              <span>{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Contact"
        title="Open to product discussions, freelance work, and focused collaborations."
      >
        <div id="contact" className="contact-panel glass-panel">
          <div>
            <h3>{profile.name}</h3>
            <p>
              If you want a clean, modern web presence or a product interface with
              stronger visual and structural discipline, reach out directly.
            </p>
          </div>
          <div className="contact-links">
            {profile.contacts.map((contact) => (
              <a key={contact.label} href={contact.href} target="_blank" rel="noreferrer">
                {contact.label}
              </a>
            ))}
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
