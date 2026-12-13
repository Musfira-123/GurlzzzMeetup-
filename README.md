# Meetup with Gurlzzz: Karachi

An application-only coffee meetup website for women startup founders and business owners in Karachi.
Founders apply through the site; the organising team reviews, shortlists and invites them
from a private admin dashboard.

- **Public site** (`/`): landing page with application form
- **Admin** (`/admin`): review desk with search, filters, ratings, private notes, status changes and CSV export

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Supabase (Postgres + Auth) · Zod · Lucide icons

---

## 1. Set up Supabase (about 5 minutes)

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste the contents of
   [`supabase/migrations/20261212000000_init.sql`](supabase/migrations/20261212000000_init.sql) and run it.
   This creates the `applications` and `admin_users` tables and their security rules.
3. **Create an admin account:** go to **Authentication → Users → Add user**, enter an email
   and password, and tick *Auto Confirm User*. Then run this in the SQL Editor:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'you@example.com';
   ```

   Repeat for every team member who should review applications.
4. Recommended: **Authentication → Sign In / Providers → Email**, turn off *Allow new users to sign up*.
   Admins are added by hand, so nobody needs to sign up.

### How the data is protected

Row level security is enabled on every table:

| Who | Can do |
| --- | --- |
| Anyone (public form) | Insert a new application only. They can't read, edit or delete anything, and can't set review fields. |
| Signed-in users who are **not** in `admin_users` | Nothing |
| Admins | Read, update and delete applications |

The database itself also enforces the important rules: city must be Karachi, the LinkedIn URL must be on
linkedin.com, one application per email (case-insensitive), and length limits on every field.

## 2. Run locally

```bash
cp .env.example .env.local   # then fill in the values
npm install
npm run dev
```

| Variable | Where to find it |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Same page: the *publishable* key (or the legacy *anon* key in `NEXT_PUBLIC_SUPABASE_ANON_KEY`) |
| `NEXT_PUBLIC_SITE_URL` | Your public URL, e.g. `https://womenfounderskarachi.com` (used for SEO and the LinkedIn share image) |

Never put the Supabase **service role / secret** key in this project. It isn't needed.

## 3. Deploy (Vercel recommended)

1. Push this folder to a GitHub repository.
2. Import it at [vercel.com/new](https://vercel.com/new); the framework is detected automatically.
3. Add the three environment variables above and deploy.
4. In Supabase → **Authentication → URL Configuration**, set the Site URL to your domain.

Any host that runs Next.js 16 on Node.js (Netlify, Render, a VPS with `npm run build && npm start`) works too.

## 4. Before you share it on LinkedIn

Edit [`src/lib/site.ts`](src/lib/site.ts):

- `contactEmail`: a real inbox
- `social.linkedin` / `social.instagram`: your real profiles
- `meetupWhen`, `meetupWhere`, `seats`, `applicationsClose`: event details and the deadline banner

Add your photos by following [`docs/image-prompts.md`](docs/image-prompts.md).

Then test the link preview with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
The share image is generated from [`src/app/opengraph-image.tsx`](src/app/opengraph-image.tsx).

## Project structure

```
src/
  app/
    page.tsx                  Landing page (statically pre-rendered)
    actions/apply.ts          Server action: validates and stores an application
    admin/                    Login, dashboard, application detail, CSV export
    opengraph-image.tsx       LinkedIn / social share image
    sitemap.ts, robots.ts     SEO
  components/site/            Landing page sections
  components/admin/           Admin UI pieces
  lib/application-schema.ts   Form fields, options and validation (shared by browser and server)
  lib/site.ts                 Editable site settings
  proxy.ts                    Refreshes the admin session and guards /admin
supabase/migrations/          Database schema and security policies
```

## Reviewing applications

1. Sign in at `/admin/login`.
2. Filter by status, search by name/business/email/industry, and sort by date, followers or rating.
3. Open an application to see everything, jump to their LinkedIn, website, email or WhatsApp,
   set a status (*New → Reviewing → Shortlisted → Invited*, or *Waitlisted* / *Declined*), give it a
   1–5 star rating, and keep private notes.
4. **Export CSV** downloads the current filtered list (e.g. all *Invited* founders) for invitations or seating.
