# Laddu Estates - Real Estate Agency Website

A full-stack real estate agency website built with Next.js 14, TypeScript, Tailwind CSS, and Prisma.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui components
- **Auth:** NextAuth.js v5 (credentials provider)
- **ORM:** Prisma with SQLite
- **Validation:** Zod

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Setup

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Copy the environment file:

```bash
cp .env.example .env
```

3. Set up the database and seed it:

```bash
npx prisma db push
npm run seed
```

4. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Account

- **Email:** demo@realestate.com
- **Password:** password123

## Features

- Browse and search real estate projects with filtering (city, type, status, price range)
- Project detail pages with image gallery, amenities, and key details
- User registration and login (email + password)
- Register interest in projects (authenticated users)
- User dashboard with interest tracking
- Profile management
- Responsive design (mobile-first)
- Server-side rendering and Server Actions

## Project Structure

```
app/
  page.tsx              # Home page
  login/page.tsx        # Login page
  register/page.tsx     # Registration page
  projects/page.tsx     # Projects listing with filters
  projects/[slug]/      # Project detail page
  dashboard/page.tsx    # User dashboard
  dashboard/profile/    # Profile edit page
  api/auth/             # NextAuth API route
components/
  ui/                   # shadcn/ui components
  layout/               # Navbar, Footer
  home/                 # Hero, Featured Projects, Why Choose Us, Stats
  projects/             # ProjectCard, Filters, Gallery, InterestButton
  auth/                 # Login/Register forms
  dashboard/            # InterestTable, ProfileForm
lib/
  auth.ts               # NextAuth configuration
  db.ts                 # Prisma client
  actions.ts            # Server Actions
  validations.ts        # Zod schemas
prisma/
  schema.prisma         # Database schema
  seed.ts               # Seed data
```

## Production Deployment

SQLite is used for local development. For production deployment on Vercel, switch to a persistent database:

- **Vercel Postgres** or **Neon** - Change Prisma provider to `postgresql`
- **PlanetScale** - Change Prisma provider to `mysql`
- **Turso** (libSQL) - Drop-in SQLite replacement for production

Update `DATABASE_URL` in your environment variables and change the provider in `prisma/schema.prisma`.

### Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Database connection string |
| `AUTH_SECRET` | NextAuth secret (generate with `openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Your app URL |

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run seed` | Seed the database |
| `npm run lint` | Run ESLint |
