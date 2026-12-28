import { useState } from 'react';
import SkillText from './SkillText.jsx';

export default function ProjectShowcase({ projects }) {
  const [openProject, setOpenProject] = useState(null);

  return (
    <div className="project-showcase">
      {projects.map((project) => (
        <article
          className={`project-row${openProject === project.title ? ' open' : ''}`}
          key={project.title}
        >
          <div className="project-row-main">
            <h3>{project.title}</h3>
          </div>
          <button
            className="project-row-toggle"
            type="button"
            aria-expanded={openProject === project.title}
            aria-controls={`project-${project.title.replaceAll(' ', '-')}`}
            onClick={() =>
              setOpenProject((current) =>
                current === project.title ? null : project.title
              )
            }
          >
            {openProject === project.title ? 'Hide details' : 'Project details'}
          </button>
          <div
            className="project-row-details"
            id={`project-${project.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')}`}
            aria-hidden={openProject !== project.title}
            inert={openProject !== project.title ? true : undefined}
          >
            <div className="project-row-detail-inner">
              <p className="project-row-description">{project.description}</p>
              <div className="project-meta">
                {project.tags.map((tag) => (
                  <SkillText key={tag}>{tag}</SkillText>
                ))}
              </div>
              <a className="project-row-action" href={project.link}>
                Discuss this project
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
