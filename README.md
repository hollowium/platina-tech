# Platina Tech — Marketing Site

Marketing and portfolio site for Platina Tech: management software, AI
solutions, process automation, custom software, and hardware. Built with
Next.js, TypeScript, Tailwind CSS v4, and shadcn/ui. Single-route SPA with
client-side view switching. Contact form submissions persist to a database via
Prisma when configured, and gracefully degrade to console logging when not.

## Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** Prisma ORM (SQLite for local dev, Postgres for Vercel)
- **Fonts:** Space Grotesk (display), Inter (body), JetBrains Mono (mono)

## Deploy to Vercel

1. **Push to GitHub.**
   ```bash
   git remote add origin https://github.com/<your-user>/<your-repo>.git
   git push -u origin main
   ```

2. **Import in Vercel.** Go to [vercel.com/new](https://vercel.com/new), select
   your repo, and click Deploy. Vercel auto-detects Next.js, installs
   dependencies, runs `prisma generate` (via the `postinstall` script), and
   builds the site.

3. **(Optional) Set up a database.** The contact form works without a database
   — submissions are logged to the Vercel function console. For persistent
   storage:
   - Create a Postgres database (Vercel Postgres, Neon, Supabase, etc.)
   - Update `prisma/schema.prisma`: change `provider = "sqlite"` to
     `provider = "postgresql"`
   - Set `DATABASE_URL` in Vercel Project Settings → Environment Variables
   - Run `npx prisma db push` to create the table

4. **(Optional) Set environment variables** in Vercel Project Settings:

   | Variable | Purpose | Required |
   |---|---|---|
   | `DATABASE_URL` | Database connection string for the contact form | no |
   | `CONTACT_ADMIN_TOKEN` | Bearer token for the submissions admin API | no |

## Local development

```bash
npm install
npm run db:push      # creates the local SQLite database
npm run dev          # starts on http://localhost:3000
```

## Project structure

```
prisma/
  schema.prisma              # ContactSubmission model
public/
  logo.svg, robots.txt, sitemap.xml, images/
src/
  app/
    api/contact/route.ts     # POST (create) + GET (admin list)
    api/contact/[id]/route.ts  # PATCH (status update)
    globals.css              # design tokens + component classes
    layout.tsx               # fonts, metadata, root layout
    page.tsx                 # single route → SiteShell
  components/
    site/                    # Platina Tech site components
      pages/                 # Home, Services, Work, About, Contact, Legal
      sections/              # Hero, TrustStrip, ServicesOverview, FAQ, etc.
      ui/                    # BBButton, Badge, Logo, StatCallout, etc.
      Header.tsx, Footer.tsx, SiteShell.tsx
    ui/                      # toast primitives
  hooks/site/                # use-reveal
  lib/
    db.ts                    # Prisma client
    site/content.ts          # all copy, services, case studies, FAQs, contact, legal
    site/store.ts            # zustand client router
```

## Content

All on-page copy lives in `src/lib/site/content.ts`: services, case studies,
FAQs, contact details, footer links, and the Privacy Policy and Terms of
Service shown on the legal pages.

Contact details currently configured:

- Email: `credulatech@gmail.com`
- Phones: `+91 63806 69869`, `+91 75388 23813`
- LinkedIn: `https://www.linkedin.com/in/blackbeetechsolutions`
- X: `https://x.com/BlackBeeTechSol`
