# Mahira Sharma — Portfolio & IronWise

A two-page website built with **React, TypeScript, Tailwind CSS and Vite**:

| Page | Route | Purpose |
| --- | --- | --- |
| Personal portfolio | `#/` | Hero, About, Academics, Activities, Research, Internships, Online Learning, Writing, Contact |
| Essay reader | `#/writing/<slug>` | One page per blog post, with previous/next links |
| IronWise | `#/ironwise` | Dedicated anaemia-awareness initiative: problem, education, digital hub, ambassadors, toolkit, impact, gallery, founder |

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm run preview  # preview the build
```

The build uses relative paths and hash routing, so `dist/` can be hosted anywhere
(GitHub Pages, Netlify, Vercel or a plain folder) without server configuration.

## Editing content (no React knowledge needed)

All text, scores, links and images live in **`src/content/`**:

| File | What it controls |
| --- | --- |
| `site.ts` | Name, **resume link**, **LinkedIn URL**, optional public email, portrait photos, navigation |
| `portfolio.ts` | Hero text, About, interests, CBSE & IB scores, activities, research, internships, courses |
| `blogs.ts` | The essays shown under Writing; each opens at `#/writing/<slug>` |
| `ironwise.ts` | Every section of the IronWise page, including toolkit files and impact metrics |

### Photos and certificates
1. Put the image in `public/images/` (e.g. `public/images/portrait.jpg`).
2. Set the matching `src` in the content file: `src: 'images/portrait.jpg'`.

An empty `src: ''` shows an elegant labelled placeholder.

### Documents (resume, certificates, research PDFs, toolkit downloads)
1. Put the file in `public/documents/` (e.g. `public/documents/Mahira-Sharma-Resume.pdf`).
2. Set the link: `resumeUrl: 'documents/Mahira-Sharma-Resume.pdf'`, or paste a full `https://` URL.

An empty link (`''`) renders as a muted **"… · soon"** button, so there are never broken links.

### Blog posts
Essays live in `src/content/blogs.ts`. To add one, copy an existing entry and give it a
unique `slug`, a `title`, a `topic` and its `paragraphs` (one string per paragraph).
The first post in the list is featured as "Start here". Topics become the filter tabs automatically.

### IronWise impact metrics
In `ironwise.ts → impact.metrics`, set `value` (e.g. `'450'` or `'+32%'`) only once an
outcome has actually been measured. Empty values show *"To be updated as the project progresses."*

### Scores
- CBSE marks: `portfolio.ts → academics.cbse`
- IB scores: `portfolio.ts → academics.ib`. Use `null` for scores not yet available.

## Privacy
Do not add phone numbers, home addresses, family details or a personal email to the
content files. The contact section uses LinkedIn by default.
