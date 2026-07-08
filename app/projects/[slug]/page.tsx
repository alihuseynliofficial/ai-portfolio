import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/profile";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  return (
    <div className="container-page py-16 sm:py-20">
      <Link href="/projects" className="text-sm text-signal hover:underline">
        ← All projects
      </Link>

      <p className="data-label mt-6">{project.role}</p>
      <h1 className="mt-3 font-display text-4xl font-medium text-ink">
        {project.name}
      </h1>
      <p className="mt-3 max-w-2xl text-graphite">{project.tagline}</p>

      <div className="mt-10 grid gap-10 sm:grid-cols-3">
        <section className="sm:col-span-2">
          <h2 className="data-label">Problem &amp; approach</h2>
          <p className="mt-3 text-ink">{project.problem}</p>
        </section>

        <aside className="space-y-6">
          <div>
            <h2 className="data-label">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-graphite"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            {project.github ? (
              <a href={project.github} className="text-signal hover:underline">
                View source →
              </a>
            ) : (
              <span className="text-graphite">Source: coming soon</span>
            )}
            {project.demo && (
              <a href={project.demo} className="text-signal hover:underline">
                Live demo →
              </a>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
