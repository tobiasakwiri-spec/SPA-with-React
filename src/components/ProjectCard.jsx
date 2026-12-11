export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
        <div className="project-thumbnail" aria-hidden="true">
            X
        </div>
        <div className="project-info">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <a href={project.link} target="_blank" rel="noopener noreferrer">
        View Project
      </a>
      </div>
    </article>
  );
}