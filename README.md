# BlackBee Solutions — Marketing Site

The marketing + portfolio site for BlackBee Solutions. Built with Next.js 16,
TypeScript, Tailwind CSS v4, and shadcn/ui. Single-route SPA with client-side
view switching. Contact form submissions persist to a database via Prisma when
configured, and gracefully degrade to console logging when not.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 + shadcn/ui (New York)
- **Database:** Prisma ORM (SQLite for local dev, Postgres for Vercel)
- **Fonts:** Space Grotesk (display), Inter (body), JetBrains Mono (mono)

## Deploy to Vercel (no local install required)

You do **not** need to install Node, Bun, or anything locally. The entire
build happens on Vercel.

1. **Push to GitHub.** Extract the tar, create a new GitHub repo, and push:
   ```bash
   tar -xzf blackbee-solutions.tar.gz
   cd blackbee-solutions
   git remote add origin https://github.com/<your-user>/blackbee-solutions.git
   git push -u origin main
   ```
   (No `git`? Drag-and-drop the extracted files into a new GitHub repo via
   the web UI.)

2. **Import in Vercel.** Go to [vercel.com/new](https://vercel.com/new),
   select your GitHub repo, and click Deploy. Vercel auto-detects Next.js,
   installs dependencies, runs `prisma generate` (via the `postinstall`
   script), and builds the site — all in the cloud.

3. **(Optional) Set up a database.** The contact form works immediately
   without a database — submissions are logged to the Vercel function
   console. For persistent storage:
   - Create a Vercel Postgres database in the Vercel dashboard
   - Update `prisma/schema.prisma`: change `provider = "sqlite"` to
     `provider = "postgresql"`
   - Set `DATABASE_URL` in Vercel Project Settings → Environment Variables
   - Run `npx prisma db push` locally (or use Vercel's CLI) to create the
     table

4. **(Optional) Set environment variables** in Vercel Project Settings:
   | Variable | Purpose | Required |
   |---|---|---|
   | `DATABASE_URL` | Postgres connection string for the contact form | no |
   | `CONTACT_ADMIN_TOKEN` | Bearer token to view submissions via GET API | no |

5. **Replace placeholders before launch:**
   - Email: `you@blackbee.example` → your real email (in `src/lib/site/content.ts`)
   - Phone: `+1 (555) 000-0000` → your real phone
   - Social links: LinkedIn + X (in `src/lib/site/content.ts`)
   - Domain: `blackbee.example` → your real domain (in `public/sitemap.xml`,
     `public/robots.txt`, `src/app/layout.tsx`)
   - Legal pages: Privacy Policy + Terms are stubs — write real ones

## Local development (optional)

If you want to run it locally:

```bash
bun install          # or: npm install
bun run db:push      # creates the SQLite database
bun run dev          # starts on http://localhost:3000
```

## Project structure

```
prisma/
  schema.prisma              # ContactSubmission model
public/
  logo.svg, robots.txt, sitemap.xml
src/
  app/
    api/contact/route.ts     # POST (create) + GET (admin list)
    api/contact/[id]/route.ts  # PATCH (status update)
    globals.css              # design tokens + component classes
    layout.tsx               # fonts, metadata, root layout
    page.tsx                 # single route → SiteShell
  components/
    site/                    # BlackBee-specific components
      pages/                 # Home, Services, Work, About, Contact, Legal
      sections/              # Hero, TrustStrip, ServicesOverview, FAQ, etc.
      ui/                    # BBButton, AbstractVisual, CanvasHero, Logo, etc.
      Header.tsx, Footer.tsx, SiteShell.tsx
    ui/                      # shadcn/ui primitives
  hooks/site/                # use-reveal, use-magnetic, use-card-tilt
  lib/
    db.ts                    # Prisma client
    site/content.ts          # all copy, services, case studies, FAQs
    site/store.ts            # zustand client router
```

## Content

All on-page copy lives in `src/lib/site/content.ts`. Edit that file to update
services, case studies, FAQs, contact details, and footer links.
