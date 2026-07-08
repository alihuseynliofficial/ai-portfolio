import Link from "next/link";
import type { Project } from "@/data/profile";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-lg border border-line bg-white p-6 transition-colors hover:border-signal"
    >
      <p className="data-label">{project.role}</p>
      <h3 className="mt-2 font-display text-xl font-medium text-ink group-hover:text-signal">
        {project.name}
      </h3>
      <p className="mt-2 text-sm text-graphite">{project.tagline}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-graphite"
          >
            {tech}
          </li>
        ))}
      </ul>
    </Link>
  );
}
