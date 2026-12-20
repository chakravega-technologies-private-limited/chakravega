# Chakravega Technologies — Corporate Website

Official source repository for the **Chakravega Technologies Private Limited** website
([www.chakravega.com](https://www.chakravega.com)): a Next.js 14 corporate site with the design-system v2
interface, the JhariaWatch product story, and an Express + MongoDB contact backend.

## Repository structure

| Path | Description |
| --- | --- |
| `frontend/` | Next.js 14 (App Router) marketing site, design-system v2 styles, SEO metadata + JSON-LD, contact form, and the `/api/*` route handlers |
| `backend/` | Express API (`POST /api/contact`), MongoDB storage, Resend email notifications, Telegram alerts, cookie consent, geo-IP enrichment |
| `vercel.json` | Root Vercel multi-service configuration (`frontend` at `/`, `backend` at `/_/backend`) |
| `.vercelignore` | Files excluded from Vercel uploads |
| `README_VERCEL.md` | Deployment notes for Vercel |

## Tech stack

- **Frontend:** Next.js 14.2 (App Router), React 18, TypeScript, Tailwind CSS 3.4, `lucide-react`, `framer-motion`
- **Backend:** Node.js, Express 4, Mongoose 7 (MongoDB), Resend API, Telegram Bot API, `helmet`, `express-rate-limit`, `geoip-lite`
- **Design system:** dark cyan/indigo theme — `:root` tokens in `frontend/src/app/globals.css` (`--void`, `--surface`, `--cyan`, `--line`, …), component utilities (`pill`, `btn`, `btn-primary`, `btn-ghost`, `surface-card`, `display`, `eyebrow`, `dot-grid`, `aurora`) and scroll-reveal animations via `useReveal` (`frontend/src/components/useReveal.ts`)

## Getting started

Requirements: Node.js 18+ and npm.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_API_BASE_URL
npm run dev
```

The site runs at `http://localhost:3000`.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (Next.js config) |
| `npm run og:image` | Regenerate `public/og-image.png` from `scripts/og-image.html` |

### Backend

```bash
cd backend
npm install
cp .env.example .env.local   # fill in real credentials, never commit them
npm run dev                  # or: npm start
```

The API starts on `http://localhost:4000` and exposes health and contact endpoints.

### Environment variables

Frontend (`frontend/.env.local`):

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL of the contact backend (e.g. `http://localhost:4000`) |

Backend (`backend/.env.local`):

| Variable | Description |
| --- | --- |
| `PORT` | API port (default `4000`) |
| `MONGODB_URI` | MongoDB connection string for contact storage |
| `RESEND_API_KEY` | Resend API key used for new-inquiry emails |
| `EMAIL_FROM` / `EMAIL_TO` | Sender and recipient addresses for notifications |
| `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` | Telegram bot credentials for alert delivery |

## Features

- Corporate home page: hero, business units, industries, technology ecosystem, leadership, careers, FAQ, contact
- Company pages: `/investors`, `/reports`, `/transparency`, and the JhariaWatch product page `/products/jhariawatch`
- Legal pages: `/privacy-policy`, `/cookies-policy`, `/terms-of-service`
- SEO: per-page metadata, Open Graph image, sitemap, robots, manifest, and JSON-LD (Organization, FAQ, SoftwareApplication, Breadcrumb)
- Contact form that stores inquiries in MongoDB with visitor IP/location metadata, notifies the team by email (Resend) and Telegram
- Cookie consent banner persisted through a secure backend cookie

## Deployment

Deployment is configured for Vercel using the root `vercel.json` (`experimentalServices`): the Next.js app is served
from `/` and the Express backend from `/_/backend`. See [README_VERCEL.md](README_VERCEL.md) for details.

## Security

Never commit real credentials. All secrets belong in `backend/.env.local` / `frontend/.env.local` (git-ignored).
Only the placeholder templates `.env.example` are tracked. If a key is ever exposed, rotate it immediately in the
relevant provider dashboard.

## License

Proprietary and confidential. © Chakravega Technologies Private Limited. All rights reserved.
