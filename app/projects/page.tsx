import { projects, competitions } from "@/data/profile";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <div className="container-page py-16 sm:py-20">
      <p className="data-label">Projects</p>
      <h1 className="mt-3 max-w-2xl font-display text-3xl font-medium text-ink">
        A closer look at how I take ML from idea to something people can use.
      </h1>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {rest.length > 0 && (
        <div className="mt-16">
          <p className="data-label">More work</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-16 border-t border-line pt-10">
        <p className="data-label">Competitions</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {competitions.map((c) => (
            <li
              key={c.name}
              className="flex items-center justify-between rounded-lg border border-line bg-white px-5 py-4"
            >
              <span className="text-ink">{c.name}</span>
              <span className="font-mono text-xs uppercase tracking-widest text-signal">
                {c.result}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
