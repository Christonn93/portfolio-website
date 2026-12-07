# Idea.md — Portfolio v2

## 1. Summary
Replace the existing portfolio at https://www.chrisdev.no/ with a new site built on a modern TypeScript stack. The product has two interfaces on one codebase:

1. **Public site** — guests browse my portfolio (about, skills, experience, projects, contact).
2. **Admin dashboard** — only I can log in and manage all content (projects, text, CV data, media, settings) without touching code.

Related context files: `AGENTS.md` (owner, tone, rules) and `CV.md` (source content).

## 2. Goals
- Replace chrisdev.no with a faster, more polished, easier-to-maintain site.
- Make every piece of text editable from the admin; no redeploy needed for content changes.
- Showcase my full-stack growth (React, TypeScript, API design, database, edge deployment) — the site itself is a portfolio piece.
- Support Norwegian (default) and English.
- Generate leads: recruiters and freelance clients can contact me quickly.

## 3. Non-Goals (v1)
- Multi-user / multi-tenant support (single owner only).
- Blog/CMS with comments.
- E-commerce or payments.

## 4. Users
| User | Needs |
|---|---|
| Guest (recruiter, client, peer) | Fast load, clear overview, project details, easy contact, CV download |
| Owner (me) | Secure login, edit content, reorder/publish projects, upload images, preview before publishing |

## 5. Features

### 5.1 Public site (MVP)
- Hero with name, title, tagline, CTAs
- About / Profil
- Skills (grouped by category)
- Experience timeline
- Education, courses, certifications, languages
- Projects list + project detail page (stack, description, links, screenshots)
- Contact section/form with spam protection
- Language switch (NO/EN), dark/light theme
- CV download (PDF)
- SEO: meta tags, Open Graph, sitemap, JSON-LD `Person`
- Accessibility (WCAG 2.1 AA), responsive, performance-first

### 5.2 Admin dashboard (MVP)
- Authentication (single admin, protected routes)
- CRUD: projects, skills, experience, education, certifications, languages
- Edit site text blocks (hero, about, footer, etc.) per language
- Image upload and management
- Draft / published status, manual ordering, "featured" flag
- Live preview of changes
- View contact-form messages

### 5.3 Later (v2+)
- Blog/articles, analytics dashboard, PDF CV generated from data, import projects from GitHub API, AI-assisted translation NO↔EN, version history of content.

## 6. Proposed Architecture
Preferences: strict TypeScript end to end, separated responsibilities, edge-friendly.

- **Frontend:** React + TypeScript, Vite or TanStack Start; TanStack Router/Query; one shared UI component library.
- **API:** Hono with oRPC or tRPC (end-to-end type safety), Zod validation.
- **Database:** SQLite-compatible (Cloudflare D1) or Postgres; Drizzle ORM with migrations.
- **Storage:** Cloudflare R2 for images.
- **Auth:** Better Auth or similar; single admin account, secure sessions, optional 2FA.
- **Hosting:** Cloudflare (Pages/Workers); deploy via GitHub Actions.
- **Testing:** Vitest, React Testing Library, Playwright for key flows.

Suggested monorepo layout:
```
apps/
  web/      # public site
  admin/    # admin dashboard
  api/      # Hono API
packages/
  ui/       # shared components
  db/       # schema + migrations
  shared/   # Zod schemas, types, i18n keys
```
(Alternative: a single app with `/admin` routes — simpler; decide in Section 10.)

## 7. Data Model (draft)
- `profile` — name, title, contact info, social links
- `text_block` — key, locale, content (rich text/markdown)
- `project` — slug, title, summary, description, stack[], repoUrl, liveUrl, status, featured, order
- `project_image` — projectId, url, alt, order
- `skill` — name, category, level?, order
- `experience` — role, employer, start, end, description, locale variants
- `education`, `certification`, `language`
- `message` — name, email, body, createdAt, read
- `user`/`session` — admin auth

All translatable fields stored per locale (`no`, `en`).

## 8. Milestones
1. **Audit** old site (content, URLs, SEO, what to keep) and export its content.
2. **Foundation:** repo, tooling, CI, DB schema, auth.
3. **Admin CRUD** for core content types.
4. **Public site** consuming API with seeded content from `CV.md`.
5. **i18n, SEO, a11y, performance** pass.
6. **Migrate content**, set up redirects from old URLs, launch on new domain setup.
7. Post-launch: monitor, iterate.

## 9. Success Criteria
- Lighthouse 95+ on all categories
- Any text/project editable from admin in under a minute
- No hardcoded content in components
- Old site URLs redirect properly (no broken links, SEO preserved)
- Admin area inaccessible without login

## 10. Open Questions
1. Old site (chrisdev.no) could not be read automatically — which pages/content must be preserved?
2. Domain plan: keep chrisdev.no, or use christopher-tonnesland.no, or both with redirect?
3. Monorepo with separate apps, or one app with `/admin` routes?
4. D1/SQLite vs Postgres?
5. Rich text editor or Markdown for content?
6. Which projects to feature, and are screenshots/demos available?
7. Design direction (colors, fonts, tone)?
