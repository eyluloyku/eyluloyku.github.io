# Eylül Öykü Şen — academic website

A single-page academic site built with Next.js (App Router), TypeScript and Tailwind CSS. It is exported as static HTML, so it can be hosted anywhere.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to out/
npm run lint
```

To preview the production build locally: `npx serve out` (or any static file server).

## Editing content

All text lives in `src/content/`; components never need to change for content updates.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, introduction, contact links, CV path, site URL, navigation |
| `portrait.jpg` | Photo in the introduction (4:5, about 640×800) |
| `research.ts` | Guiding question, narrative and the three research themes |
| `projects.ts` | Research projects: title, affiliation and role, keywords, links |
| `publications.ts` | Publications; your name is highlighted automatically |
| `background.ts` | Education and previous experience |
| `now.ts` | The "Now" section: reading, learning, curious about, outside research |

**Adding a project:** copy an entry in `projects.ts`. Set `ongoing: true` to list it under "Current projects" in the introduction. Reference its `id` from a theme's `relatedProjects` in `research.ts` to link the two.

**Updating "Now":** add one to three items per group in `now.ts` and change `nowUpdated`. Empty groups are hidden on the live site; if every group is empty, the section and its navigation link disappear. During `npm run dev`, empty groups show a dashed hint instead.

**Adding a publication:** add an entry at the top of `publications.ts`. Put PDFs in `public/papers/` and link them as `/papers/<file>.pdf`.

## Placeholders to fill in

Remaining placeholders are marked `PLACEHOLDER` in the source (`grep -rn PLACEHOLDER src`). On the page they appear as muted text with a dashed underline and are not clickable.

- [ ] **Now section**: fill in `now.ts` (hidden on the live site until it has content)
- [ ] Optional: `institution` / `group` for the TTAR and superquadric path-planning projects

To update the CV, replace `public/cv.pdf` (it is served as a download named `Eylul-Oyku-Sen-CV.pdf`).

## Deploying

The site is published at **https://eyluloyku.github.io** from the `eyluloyku.github.io` repository. Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages (Settings → Pages → Source must be "GitHub Actions"). To publish a change: commit and `git push`; the site updates within a minute or two.

`npm run build` writes the same static site to `out/` locally, so it can also be hosted elsewhere (Netlify, Vercel, a university server). For a sub-folder such as `username.github.io/<repo>`, build with `BASE_PATH=/<repo> npm run build`.

## Design

Colours and fonts are defined as tokens at the top of `src/app/globals.css`. The accent is a muted forest green (`--color-accent`); change that one value to switch to e.g. a muted blue or burgundy. Typefaces are Newsreader (text) and Inter (labels and navigation), self-hosted through `next/font`.
