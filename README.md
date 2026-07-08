# Ali Huseynli — AI Engineer Portfolio

A minimal, fast, recruiter-facing portfolio built to showcase machine learning
projects, competition results, and career goals as an AI Engineer.

**Live focus:** deployable ML systems, not just notebooks — every project page
states the problem, my role, the stack, and where to see the code or demo.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS
- No backend, no API keys, no database — fully static, safe to deploy publicly

## Structure

```
app/
  page.tsx              Home — claim, track record, flagship projects
  about/page.tsx         Bio, education, career goal, skills, experience
  projects/page.tsx      All projects + competitions
  projects/[slug]/       Individual project case studies
  resume/page.tsx        Resume download
  contact/page.tsx       Direct contact links
components/               Nav, Footer, ProjectCard
data/profile.ts           All content lives here — edit this file to update the site
public/                   Static assets (add resume.pdf here)
```

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Editing content

All personal content — bio, education, projects, competitions, skills, contact
info — lives in a single file: `data/profile.ts`. Update that file and every
page that references it updates automatically.

To activate the resume download, add your PDF at `public/resume.pdf`.

## Deployment

This project is a static Next.js app with no server-side requirements, so it
deploys cleanly to [Vercel](https://vercel.com):

1. Push this repository to GitHub.
2. Import it in Vercel.
3. Deploy — no environment variables required.

## License

Personal portfolio — content and copy belong to Ali Huseynli. Code structure
may be reused freely.
