import { useEffect, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import ContactForm from './components/ContactForm.jsx';
import HairlineTerrain from './components/HairlineTerrain.jsx';
import Icon from './components/Icon.jsx';
import ProjectShowcase from './components/ProjectShowcase.jsx';
import SectionHeading from './components/SectionHeading.jsx';
import SkillText from './components/SkillText.jsx';
import {
  education,
  experience,
  navigation,
  profile,
  projects,
  skillGroups
} from './data/portfolio.js';

const sectionIds = navigation.map((item) => item.id);

function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-18% 0px -58%', threshold: [0, 0.2, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia('(max-width: 760px)').matches
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 16);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 760px)');
    const updateMobile = () => setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateMobile);
    return () => mediaQuery.removeEventListener('change', updateMobile);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <nav className="container nav" aria-label="Primary navigation">
          <a className="brand" href="#top" onClick={closeMenu}>
            Rishabh Rathore
          </a>
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-icon menu-icon-open" aria-hidden="true">
              ≡
            </span>
            <span className="menu-icon menu-icon-close" aria-hidden="true">
              ×
            </span>
          </button>
          <ul
            id="nav-links"
            className={`nav-links${menuOpen ? ' open' : ''}`}
            inert={isMobile && !menuOpen ? true : undefined}
          >
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  className={`nav-link${activeSection === item.id ? ' active' : ''}`}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="container hero-grid">
            <div>
              <h1>
                Rishabh
                <span>Rathore.</span>
              </h1>
              <p className="hero-summary">{profile.intro}</p>
              <div className="hero-actions">
                <Button
                  label="View selected work"
                  href="#work"
                  variant="primary"
                  className="button button-primary"
                />
                <Button
                  label="Email Rishabh"
                  href={`mailto:${profile.email}`}
                  variant="secondary"
                  className="button button-secondary"
                />
              </div>
              <nav className="hero-socials" aria-label="Professional profiles">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <span className="social-icon">
                    <Icon name="linkedin" size={22} />
                  </span>
                  <span>LinkedIn</span>
                  <Icon name="external" size={16} />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <span className="social-icon">
                    <Icon name="github" size={22} />
                  </span>
                  <span>GitHub</span>
                  <Icon name="external" size={16} />
                </a>
              </nav>
            </div>
            <div className="hero-visual">
              <HairlineTerrain />
              <aside className="hero-aside" aria-label="Profile summary">
                <dl>
                  <div>
                    <dt>Speciality</dt>
                    <dd>{profile.role}</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{profile.location}</dd>
                  </div>
                  <div>
                    <dt>Availability</dt>
                    <dd>{profile.availability}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        <section className="section surface" id="about">
          <div className="container">
            <SectionHeading
              title="Computer science postgraduate"
            />
            <div className="about-grid">
              <div className="about-copy">
                <p>{profile.about}</p>
                <p>{profile.aboutSecond}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="container">
            <SectionHeading
              title="Selected projects"
            />
            <ProjectShowcase projects={projects} />
          </div>
        </section>

        <section className="section surface" id="skills">
          <div className="container">
            <SectionHeading
              title="Data science skills"
            />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul className="skill-list">
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <SkillText>{skill}</SkillText>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container">
            <SectionHeading
              title="Work experience"
            />
            <ol className="timeline">
              {experience.map((item) => (
                <li className="timeline-item" key={item.period}>
                  <span className="timeline-period">{item.period}</span>
                  <div className="timeline-content">
                    <h3>{item.role}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section surface" id="education">
          <div className="container">
            <SectionHeading
              title="Education and certifications"
            />
            <ol className="timeline">
              {education.map((item) => (
                <li className="timeline-item" key={`${item.period}-${item.role}`}>
                  <span className="timeline-period">{item.period}</span>
                  <div className="timeline-content">
                    <h3>{item.role}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section surface" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <h2>Data science opportunities</h2>
              <div className="contact-links">
                <a className="email-link" href={`mailto:${profile.email}`}>
                  <span className="contact-icon">
                    <Icon name="mail" size={21} />
                  </span>
                  <strong>{profile.email}</strong>
                </a>
                <a className="email-link" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                  <span className="contact-icon">
                    <Icon name="phone" size={21} />
                  </span>
                  <strong>{profile.phone}</strong>
                </a>
                <a className="email-link" href={profile.resume} download>
                  <span className="contact-icon">
                    <Icon name="document" size={21} />
                  </span>
                  <strong>Download resume</strong>
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Rishabh Rathore</span>
          <div className="footer-links">
            <a href="#top">Back to top</a>
            <a href={`mailto:${profile.email}`}>
              <Icon name="mail" size={15} /> Email
            </a>
            <a href={profile.resume} download>
              <Icon name="document" size={15} /> Resume
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
