# BlackBee Solutions — Marketing Site

The marketing + portfolio site for BlackBee Solutions, a small digital studio
building websites, AI chatbots, business automations, blog automation, and
other software work.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and
shadcn/ui. Single-route SPA with client-side view switching. Contact form
submissions persist to SQLite via Prisma.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 + shadcn/ui (New York)
- **Database:** Prisma ORM (SQLite for local dev — swap for Postgres on Vercel)
- **Fonts:** Space Grotesk (display), Inter (body), JetBrains Mono (mono) via `next/font`
- **State:** Zustand (client-side router)

## Local development

```bash
bun install
bun run db:push     # create/migrate the SQLite database
bun run dev         # start the dev server on http://localhost:3000
```

## Environment variables

Copy `.env.example` to `.env` and fill in:

| Variable              | Description                                              | Required |
| --------------------- | -------------------------------------------------------- | -------- |
| `DATABASE_URL`        | Prisma database connection string                        | yes      |
| `CONTACT_ADMIN_TOKEN` | Bearer token for the contact submissions admin API      | no       |

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Set the environment variables in Vercel Project Settings.
4. For the database, use Vercel Postgres (or any external Postgres) and update
   `prisma/schema.prisma` `datasource` provider from `sqlite` to `postgresql`,
   then run `bun run db:push` against the production database.
5. Deploy. Vercel detects Next.js automatically — no build config needed.

## Project structure

```
prisma/
  schema.prisma            # ContactSubmission model
public/
  logo.svg, robots.txt, sitemap.xml
src/
  app/
    api/contact/route.ts   # POST (create) + GET (admin list)
    api/contact/[id]/route.ts  # PATCH (status update)
    globals.css            # design tokens + component classes
    layout.tsx             # fonts, metadata, root layout
    page.tsx               # single route → SiteShell
  components/
    site/                  # BlackBee-specific components
      pages/               # Home, Services, Work, About, Contact, Legal
      sections/            # Hero, TrustStrip, ServicesOverview, Packages, FAQ, etc.
      ui/                  # BBButton, AbstractVisual, CanvasHero, Logo, ScrollUtils, etc.
      Header.tsx, Footer.tsx, SiteShell.tsx
    ui/                    # shadcn/ui primitives
  hooks/site/              # use-reveal, use-magnetic, use-card-tilt
  lib/
    db.ts                  # Prisma client
    site/content.ts        # all copy, services, case studies, packages, FAQs
    site/store.ts          # zustand client router
```

## Content

All on-page copy lives in `src/lib/site/content.ts`. Edit that file to update
services, case studies, packages, FAQs, contact details, and footer links.

## Before launch checklist

- [ ] Replace placeholder email (`you@blackbee.example`) and phone (`+1 (555) 000-0000`)
- [ ] Replace placeholder social links (LinkedIn, X) in `content.ts`
- [ ] Replace placeholder domain (`blackbee.example`) in `sitemap.xml`, `robots.txt`, and `layout.tsx` metadata
- [ ] Write real Privacy Policy + Terms (replace legal stubs)
- [ ] Swap SQLite for Postgres if deploying to Vercel
- [ ] Set `CONTACT_ADMIN_TOKEN` and wire the contact form to a real inbox if needed
