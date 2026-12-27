import { useEffect, useState } from 'react';
import ContactForm from './components/ContactForm.jsx';
import Icon from './components/Icon.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import SectionHeading from './components/SectionHeading.jsx';
import SkillBadge from './components/SkillBadge.jsx';
import {
  education,
  experience,
  navigation,
  principles,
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

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('reveal-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -12%', threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(sectionIds);
  useReveal();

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
            <span className="brand-mark" aria-hidden="true" />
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
            <span aria-hidden="true">{menuOpen ? '×' : '≡'}</span>
          </button>
          <ul id="nav-links" className={`nav-links${menuOpen ? ' open' : ''}`}>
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
              <p className="eyebrow">Data Science · Applied ML · GenAI</p>
              <h1>
                Rishabh
                <span>Rathore.</span>
              </h1>
              <p className="hero-summary">{profile.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  View Selected Work
                </a>
                <a className="button button-secondary" href={`mailto:${profile.email}`}>
                  Start a conversation
                </a>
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
            <aside className="hero-aside reveal" data-reveal aria-label="Profile summary">
              <p className="status-label">Current focus</p>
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
        </section>

        <section className="section surface" id="about">
          <div className="container">
            <SectionHeading
              kicker="About"
              title="Engineering with intent."
              description="Applied machine learning, data analytics, and generative AI with a practical approach to measurable outcomes."
            />
            <div className="about-grid">
              <div className="about-copy reveal" data-reveal>
                <p>{profile.about}</p>
                <p>{profile.aboutSecond}</p>
              </div>
              <ul className="principles">
                {principles.map((principle, index) => (
                  <li
                    className="principle reveal"
                    data-reveal
                    key={principle.number}
                    style={{ '--reveal-delay': `${index * 70}ms` }}
                  >
                    <span className="principle-number">{principle.number}</span>
                    <div>
                      <strong>{principle.title}</strong>
                      <span>{principle.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="container">
            <SectionHeading
              kicker="Selected work"
              title="Projects that turn models into products."
              description="Machine learning, generative AI, and open-source work shaped around useful outcomes."
            />
            <div className="project-grid">
              {projects.map((project, index) => (
                <ProjectCard project={project} index={index} key={project.title} />
              ))}
            </div>
          </div>
        </section>

        <section className="section surface" id="skills">
          <div className="container">
            <SectionHeading
              kicker="Capabilities"
              title="A focused data & AI toolkit."
              description="Data science, programming, quantitative finance, web tools, and the soft skills behind effective delivery."
            />
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article
                  className="skill-group reveal"
                  data-reveal
                  key={group.title}
                  style={{ '--reveal-delay': `${index * 70}ms` }}
                >
                  <h3>{group.title}</h3>
                  <ul className="skill-list">
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <SkillBadge>{skill}</SkillBadge>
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
              kicker="Experience"
              title="Leadership, analysis & delivery."
              description="Hands-on experience in MIS reporting, campaign analytics, team leadership, and client delivery."
            />
            <ol className="timeline">
              {experience.map((item, index) => (
                <li
                  className="timeline-item reveal"
                  data-reveal
                  key={item.period}
                  style={{ '--reveal-delay': `${index * 70}ms` }}
                >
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
              kicker="Education & credentials"
              title="A foundation in computer science."
              description="Academic study and focused technical training across computer science, data science, and applied AI."
            />
            <ol className="timeline">
              {education.map((item, index) => (
                <li
                  className="timeline-item reveal"
                  data-reveal
                  key={`${item.period}-${item.role}`}
                  style={{ '--reveal-delay': `${index * 70}ms` }}
                >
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
            <div className="contact-copy reveal" data-reveal>
              <p className="section-kicker">Contact</p>
              <h2>Looking for a Data Science or Analytics Role?</h2>
              <p>
                Open to opportunities in revenue optimisation, demand forecasting, pricing, and applied
                analytics. Share a role or project to start a conversation.
              </p>
              <div className="contact-links">
                <a className="email-link" href={`mailto:${profile.email}`}>
                  <span className="contact-icon">
                    <Icon name="mail" size={21} />
                  </span>
                  <span className="contact-label">Email</span>
                  <strong>{profile.email}</strong>
                  <Icon name="external" size={18} />
                </a>
                <a className="email-link" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                  <span className="contact-icon">
                    <Icon name="phone" size={21} />
                  </span>
                  <span className="contact-label">Phone</span>
                  <strong>{profile.phone}</strong>
                  <Icon name="external" size={18} />
                </a>
                <a className="email-link" href={profile.resume} download>
                  <span className="contact-icon">
                    <Icon name="document" size={21} />
                  </span>
                  <span className="contact-label">Document</span>
                  <strong>Download resume</strong>
                  <Icon name="external" size={18} />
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
