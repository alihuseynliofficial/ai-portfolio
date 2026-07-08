import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <div className="container-page py-16 sm:py-20">
      <p className="data-label">Contact</p>
      <h1 className="mt-3 max-w-xl font-display text-3xl font-medium text-ink">
        I'm looking for AI/ML internships and entry-level roles — reach out
        directly.
      </h1>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-signal"
        >
          Email {profile.email}
        </a>

        <a
          href={profile.github}
          className="rounded-md border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal"
        >
          GitHub profile
        </a>

        <a
          href={profile.linkedin!}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal"
        >
          LinkedIn
        </a>

        <a
          href="tel:+994703089899"
          className="rounded-md border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal"
        >
          +994 70 308 98 99
        </a>
      </div>
    </div>
  );
}