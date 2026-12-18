import { IPortfolioCard } from "@/types/portfolio";
import { useStorageUrl } from "@/hooks/useStorageUrl";
import "@/SCSS/Portfolio/PortfolioCards.scss";

function ProjectImage({ filename }: { filename?: string }) {
  const { url, loading } = useStorageUrl(
    filename ? `images/portfolio-images/${filename}` : undefined
  );

  if (loading) return <div className="cardImg" />;
  return (
    <img
      className="cardImg"
      src={url ?? "/images/placeholder-project.png"}
      alt=""
      loading="lazy"
    />
  );
}

export default function Cards(project: IPortfolioCard) {
  const hasRepo = Boolean(project.gitHubRepo);
  const hasDeploy = Boolean(project.deployment);
  const comingSoon = !hasRepo || !hasDeploy;
  const tagCount = project.tags?.length ?? 0;
  const isSingleRow = tagCount <= 4;

  return (
    <article id={`proj-${project.id}`} className="card text-bg-dark" aria-labelledby={`${project.name}-title`}>
      <h5 id={`${project.name}-title`} className="cardTitle">
        {project.name}
      </h5>

      <div className={`imageWrapper ${project.image ? "" : "isPlaceholder"}`}>
        <ProjectImage filename={project.image} />
        {comingSoon && (
          <div className="comingSoonOverlay" aria-hidden="true">
            Coming&nbsp;Soon
          </div>
        )}
      </div>

      <p className="cardDescription">{project.description}</p>

      <ul className={`techList ${isSingleRow ? "techList--singleRow" : ""}`} aria-label="Technologies used">
        {project.tags?.map((t) => (
          <li key={t} className="pill">{t}</li>
        ))}
      </ul>

      <div className="linksRow">
        {hasRepo ? (
          <a className="btnLink" href={project.gitHubRepo} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fa-brands fa-github" aria-hidden="true"></i>
            <span>GitHub</span>
          </a>
        ) : (
          <span className="btnLink isDisabled" role="button" aria-disabled="true">
            <i className="fa-brands fa-github" aria-hidden="true"></i>
            <span>GitHub</span>
          </span>
        )}

        {hasDeploy ? (
          <a className="btnLink" href={project.deployment} target="_blank" rel="noopener noreferrer" aria-label="Live site">
            <i className="fa-solid fa-globe" aria-hidden="true"></i>
            <span>Live</span>
          </a>
        ) : (
          <span className="btnLink isDisabled" role="button" aria-disabled="true">
            <i className="fa-solid fa-globe" aria-hidden="true"></i>
            <span>Live</span>
          </span>
        )}
      </div>
    </article>
  );
}