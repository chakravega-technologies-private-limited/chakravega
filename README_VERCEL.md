# Deploying to Vercel

This repository is a two-service monorepo (Next.js frontend + Express backend) deployed from the repository root
through `vercel.json` using `experimentalServices`:

| Service | Root | Route prefix | Framework |
| --- | --- | --- | --- |
| `frontend` | `frontend` | `/` | Next.js |
| `backend` | `backend` | `/_/backend` | Express |

## Steps

1. Import the repository into Vercel:
   https://github.com/chakravega-technologies-private-limited/chakravega
2. Keep the **Root Directory** at the repository root — `vercel.json` routes each service to its own folder.
3. Add the production environment variables in the Vercel dashboard (Project → Settings → Environment Variables):
   `MONGODB_URI`, `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_TO`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
   for the backend, and `NEXT_PUBLIC_API_BASE_URL` for the frontend.
4. Deploy. Vercel builds the frontend with `npm run build` (Next.js) and runs the backend as an Express service.

## Notes

- `.vercelignore` excludes `node_modules` and local `.env*` files from uploads.
- The frontend also ships self-contained route handlers (`frontend/src/app/api/contact`, `.../api/cookie-consent`,
  `.../api/health`) so the marketing site keeps working even if the separate backend service is unavailable.
- Never commit real credentials — set them only in the Vercel dashboard or in local `.env.local` files.
