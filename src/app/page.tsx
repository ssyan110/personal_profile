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
          <span className="eyebrow">Live Resume</span>
          <h1>
            AI transformation, machine learning, and growth strategy with
            business-level execution.
          </h1>
          <p>{profile.intro}</p>
          <div className="hero-actions">
            <a className="primary-action" href="/adam-yan-profile.pdf" target="_blank" rel="noreferrer">
              Download resume
            </a>
            <a className="secondary-action" href="#experience">
              Explore experience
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
                <dt>Phone</dt>
                <dd>{profile.phone}</dd>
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
        eyebrow="Profile Summary"
        title="A hybrid background spanning AI delivery, data science, and audience growth."
        description={profile.summary}
      >
        <div className="focus-grid">
          <div className="glass-panel narrative-card animated-card">
            <h3>What I bring</h3>
            <p>{profile.summary}</p>
            <ul className="highlight-list">
              {profile.coreFocus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="glass-panel narrative-card animated-card achievement-card">
            <h3>Publication</h3>
            <p>{profile.publication}</p>
            <div className="callout-block">
              <span>Career direction</span>
              <p>
                Strongly positioned at the intersection of AI implementation,
                marketing intelligence, stakeholder management, and digital growth.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Experience"
        title="Expandable role history with direct responsibilities and measurable outcomes."
      >
        <div id="experience" className="accordion-stack">
          {profile.experiences.map((experience, index) => (
            <details
              key={`${experience.company}-${experience.role}`}
              className="glass-panel resume-accordion"
              open={index === 0}
            >
              <summary>
                <div className="accordion-heading">
                  <span>{experience.period}</span>
                  <h3>{experience.role}</h3>
                  <p>{experience.company}</p>
                </div>
                <div className="accordion-meta">
                  <strong>{experience.location}</strong>
                  <em>View details</em>
                </div>
              </summary>
              <div className="accordion-body">
                <p>{experience.summary}</p>
                {experience.bullets.length ? (
                  <ul className="resume-list">
                    {experience.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Skills & Credentials"
        title="Core strengths, working languages, and formal learning."
      >
        <div id="skills" className="skills-layout">
          <article className="glass-panel skill-card animated-card">
            <span>Top skills</span>
            <h3>Technical and strategic toolkit</h3>
            <ul className="tag-list">
              {profile.topSkills.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="glass-panel skill-card animated-card">
            <span>Languages</span>
            <h3>Cross-cultural communication range</h3>
            <ul className="resume-list compact-list">
              {profile.languages.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="glass-panel skill-card animated-card">
            <span>Certifications</span>
            <h3>Recent technical upskilling</h3>
            <ul className="resume-list compact-list">
              {profile.certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Education"
        title="Academic background supporting the current transition into AI and data science."
      >
        <div id="education" className="timeline">
          {profile.education.map((item) => (
            <article key={`${item.institution}-${item.period}`} className="glass-panel timeline-card">
              <span>{item.period}</span>
              <h3>{item.institution}</h3>
              <p>{item.credential}</p>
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
              For AI strategy, machine learning delivery, marketing transformation,
              or data-driven growth conversations, reach out directly.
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
