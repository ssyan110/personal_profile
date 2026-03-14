import { profile } from "@/data/profile";

export function SiteHeader() {
  return (
    <header className="site-header glass-panel">
      <div className="brand-lockup">
        <div className="brand-mark" aria-hidden="true">
          AY
        </div>
        <div>
          <p>{profile.name}</p>
          <span>{profile.role}</span>
        </div>
      </div>
      <nav className="top-nav" aria-label="Primary">
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
