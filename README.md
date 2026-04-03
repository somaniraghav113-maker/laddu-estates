# Laddu Estates - Real Estate Agency Website

A full-stack real estate agency website built with Next.js 14, TypeScript, Tailwind CSS, and Prisma with Neon PostgreSQL.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui components
- **Auth:** NextAuth.js v5 (credentials provider)
- **Database:** Neon PostgreSQL via Prisma ORM
- **Validation:** Zod

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- A [Neon](https://neon.tech) database (free tier available)

### Setup

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a Neon database at [console.neon.tech](https://console.neon.tech) and copy the connection string.

3. Copy the environment file and fill in your Neon connection string:

```bash
cp .env.example .env
```

Update `DATABASE_URL` and `DIRECT_URL` with your Neon connection string.

4. Push the schema and seed the database:

```bash
npx prisma db push
npm run seed
```

5. Start the development server:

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
- User registration and login (email + password) at `/register`
- Register interest in projects (authenticated users)
- User dashboard with interest tracking
- Profile management
- Responsive design (mobile-first)
- Server-side rendering and Server Actions

## Deploying to Vercel

1. Push your code to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add these environment variables:
   - `DATABASE_URL` — your Neon pooled connection string
   - `DIRECT_URL` — your Neon direct (non-pooled) connection string
   - `AUTH_SECRET` — generate with `openssl rand -base64 32`
4. Deploy

The build script automatically runs `prisma generate` and `prisma db push`.

After deploying, run `npm run seed` locally (with the same `DATABASE_URL`) to populate the database.

### Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Neon pooled connection string |
| `DIRECT_URL` | Neon direct connection string |
| `AUTH_SECRET` | NextAuth secret (generate with `openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Your app URL (not needed on Vercel) |

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run seed` | Seed the database |
| `npm run lint` | Run ESLint |
