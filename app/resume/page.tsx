export default function Resume() {
  return (
    <div className="container-page py-16 sm:py-20">
      <p className="data-label">Resume</p>
      <h1 className="mt-3 font-display text-3xl font-medium text-ink">
        Download my resume
      </h1>
      <p className="mt-3 max-w-xl text-graphite">
        Grab the latest PDF version of my resume below, covering education,
        experience, and technical skills in detail.
      </p>

      <a
        href="/resume.pdf"
        download
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-signal"
      >
        Download resume (PDF)
      </a>

      <p className="mt-3 text-xs text-graphite">
        Replace <code className="font-mono">public/resume.pdf</code> with your
        current resume to activate this link.
      </p>
    </div>
  );
}
