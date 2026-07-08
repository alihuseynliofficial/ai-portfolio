import Link from "next/link";
import { profile, competitions, projects } from "@/data/profile";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <section className="container-page py-20 sm:py-28">
        <p className="data-label">{profile.role}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
          {profile.claim}
        </h1>
        <p className="mt-6 max-w-2xl text-graphite">{profile.bio}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-signal"
          >
            View projects
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="container-page py-14">
          <p className="data-label">Track record</p>
          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {competitions.map((c) => (
              <div key={c.name}>
                <p className="font-display text-2xl font-medium text-ink">
                  {c.result}
                </p>
                <p className="mt-1 text-sm text-graphite">{c.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="flex items-end justify-between">
          <p className="data-label">Flagship work</p>
          <Link href="/projects" className="text-sm text-signal hover:underline">
            All projects →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
