import SkillBadge from './SkillBadge.jsx';

export default function ProjectCard({ project, index }) {
  return (
    <article
      className={`project-card reveal${project.featured ? ' featured' : ''}`}
      data-reveal
      style={{ '--reveal-delay': `${index * 90}ms` }}
    >
      <div>
        <p className="card-kicker">{project.featured ? 'Featured project' : 'Selected project'}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-meta">
          {project.tags.map((tag) => (
            <SkillBadge key={tag}>{tag}</SkillBadge>
          ))}
        </div>
      </div>
      <a className="project-link" href={project.link}>
        Discuss this project <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
