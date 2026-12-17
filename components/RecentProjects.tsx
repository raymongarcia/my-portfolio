import { featured, others, type Project } from "@/data";
import { asset } from "@/lib/asset";

const Work = ({ project }: { project: Project }) => (
  <article className={`work work--${project.slug}`} id={project.slug}>
    <div className="work__shots">
      {project.shots.map((shot) => (
        <a key={shot.src} className="shot" href={asset(shot.src)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(shot.src)}
            width={shot.width}
            height={shot.height}
            alt={`${shot.alt}. Opens the full-size screenshot.`}
            loading="lazy"
          />
        </a>
      ))}
    </div>
    <div className="work__text">
      <h3>{project.title}</h3>
      <p>{project.des}</p>
      <p className="work__stack">{project.stack}</p>
      {project.link && (
        <a className="btn--secondary" href={project.link}>
          Visit {project.title}
        </a>
      )}
    </div>
  </article>
);

const RecentProjects = () => (
  <section id="projects" className="projects">
    <div className="container">
      <h2 className="visually-hidden">Projects</h2>
      <ul className="index" aria-label="All projects">
        {[...featured, ...others].map((project) => (
          <li key={project.slug}>
            <a href={`#${project.slug}`}>{project.title}</a>
          </li>
        ))}
      </ul>
      <div className="works">
        {featured.map((project) => (
          <Work key={project.slug} project={project} />
        ))}
      </div>
      <div className="works works--small">
        {others.map((project) => (
          <Work key={project.slug} project={project} />
        ))}
      </div>
    </div>
  </section>
);

export default RecentProjects;
