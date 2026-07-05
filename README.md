# Deo Siatah Portfolio

Personal portfolio site for Deo Siatah, built with TanStack Start and Supabase. The site presents a polished landing page, a project archive with detail pages, a skills visualization, and an authenticated admin area for managing content.

## Features

- Public home page with hero, about, skills, and featured projects sections.
- Full projects archive with category filtering and individual project detail pages.
- Skills chart backed by Supabase data.
- Authenticated admin dashboard for managing projects, skills, and profile content.
- File-based routing with TanStack Router.

## Tech Stack

- React 19
- TanStack Start
- TanStack Router
- TanStack Query
- Vite
- Tailwind CSS 4
- Supabase
- Recharts

## Getting Started

### Prerequisites

- Bun or Node.js installed locally
- A Supabase project with the required tables, auth, and storage configured

### Install dependencies

```bash
bun install
```

### Run the development server

```bash
bun dev
```

### Build for production

```bash
bun run build
```

### Preview the production build

```bash
bun run preview
```

### Lint the project

```bash
bun run lint
```

## Environment Variables

The app reads Supabase credentials from either Vite variables on the client or standard environment variables on the server.

Required values:

- `VITE_SUPABASE_URL` or `SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY` or `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` for server-side admin operations

If these are missing, the app will fail fast during startup.

## Project Structure

- `src/routes/` contains the file-based routes.
- `src/components/site/` contains the public-facing sections and shared site UI.
- `src/components/ui/` contains reusable UI primitives.
- `src/integrations/supabase/` contains the Supabase client and auth helpers.
- `src/lib/` contains data queries, server functions, and utility helpers.
- `supabase/migrations/` contains the database schema and data migrations.

## Main Routes

- `/` home page
- `/projects` project archive
- `/projects/:slug` project detail page
- `/_authenticated/admin` admin dashboard

## Notes

- `src/routeTree.gen.ts` is generated and should not be edited manually.
- The project uses file-based routing, so new pages should be added under `src/routes/`.
- Project images are stored in Supabase storage under the `deorepo_images` bucket.