import { profile, education, experience, skills } from "@/data/profile";

export default function About() {
  return (
    <div className="container-page py-16 sm:py-20">
      <p className="data-label">About</p>
      <h1 className="mt-3 max-w-2xl font-display text-3xl font-medium text-ink">
        {profile.bio}
      </h1>

      <div className="mt-14 grid gap-12 sm:grid-cols-2">
        <section>
          <h2 className="data-label">Career goal</h2>
          <p className="mt-3 text-graphite">{profile.careerGoal}</p>
        </section>

        <section>
          <h2 className="data-label">Education</h2>
          <p className="mt-3 font-display text-lg text-ink">{education.degree}</p>
          <p className="text-sm text-graphite">{education.school}</p>
          <p className="mt-1 text-sm text-graphite">
            {education.graduation} · GPA {education.gpa}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {education.coursework.map((course) => (
              <li
                key={course}
                className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-graphite"
              >
                {course}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="data-label">Experience</h2>
          <ul className="mt-3 space-y-3">
            {experience.map((role) => (
              <li key={role.title + role.org}>
                <p className="text-ink">{role.title}</p>
                <p className="text-sm text-graphite">
                  {role.org}
                  {role.period ? ` · ${role.period}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="data-label">Skills</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-graphite"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
