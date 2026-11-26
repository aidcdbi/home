# DBI AI Development Centre

Public v1 website for the Digital Bridge Institute (DBI) AI Development Centre.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev`
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm test`
- `npm run test:e2e`

## Content templates

Project and publication content is held in `src/lib/content.ts`. The Zod project schema validates project data.

Copy-paste project:

```ts
projectSchema.parse({
  slug: "project-slug",
  title: "Project title",
  summary: "One-paragraph summary",
  theme: "Confirmed theme",
  status: "Ongoing",
  year: 2026,
  technology: ["Technology"],
  sample: false,
});
```

Publication:

```ts
{ slug: "publication-slug", title: "Publication title", type: "Report", year: 2026, citation: "Approved citation", sample: false }
```

News:

```ts
{ slug: "news-slug", title: "News title", category: "Latest", date: "DD.MM.YYYY", excerpt: "Approved summary" }
```

Team:

```ts
{ name: "Approved person name", role: "Approved role", group: "Leadership", area: "Approved area" }
```

Keep `sample: true` and clearly marked placeholder copy until approved.

## Brand assets

Do not download or hotlink DBI logos. Place officially supplied assets in `public/brand/` using `dbi-logo.svg` and `aidc-logo.svg`. The text wordmark is an interim stand-in.

## Form provider stubs

The contact and newsletter API routes intentionally do not send data. Configure `CONTACT_FORM_ENDPOINT`, `CONTACT_FORM_API_KEY`, `NEWSLETTER_ENDPOINT`, and `NEWSLETTER_API_KEY`.

## Deploy

Deploy to Vercel or a Node-compatible Next.js host. No database is required.
