# Seeking Zima

Personal portfolio site for [Anilkumar Panda](https://anilpanda.com).

Built with Astro, Tailwind CSS, and MDX. The Tokyo Tōji print is in `public/images/tokyo-toji.webp`. Writing and Lab covers use a fixed seed per entry. The About page generates a new composition on each visit.

## Adding Content

### Add a thought

Create `src/content/notes/YYYY-MM-DD.mdx`:

```mdx
---
date: 2026-03-19
---

Your note content here.
```

### Add an article

Create `src/content/writing/your-slug.mdx`:

```mdx
---
title: "Article Title"
date: 2026-03-19
description: "A short description."
tags: ["tag1", "tag2"]
artSeed: 42
---

Article content in MDX.
```

Set `favorite: true` in the frontmatter to pin an article above the latest posts on the homepage and Writing page. The RSS feed stays in date order. Set `cover: "/images/example.webp"` to use an illustration in place of the seeded cover.

### Add a project

Create `src/content/lab/your-slug.mdx`:

```mdx
---
title: "Project Name"
date: 2026-03-19
description: "What it does."
tech: ["Python", "FastAPI"]
status: "live"
demoUrl: "https://example.com"
githubUrl: "https://github.com/..."
artSeed: 42
---

Project description in MDX.
```

## Development

```sh
npm install
npm run dev
```

## Deploy

Push to [github.com/anilkumarpanda/seekingzima](https://github.com/anilkumarpanda/seekingzima) and Vercel auto-deploys.

### Custom domain

1. Add `anilpanda.com` in Vercel dashboard (Settings > Domains)
2. Copy the DNS records Vercel provides
3. Paste them into Porkbun DNS settings
