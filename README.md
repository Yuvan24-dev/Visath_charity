# Charity website (Next.js + NestJS + MongoDB)

One application, one domain:

- `/` public website (Home, About, Programs, News & Events, Gallery, Donate, Contact)
- `/admin` admin portal (login, programs, news/events, gallery, messages, site settings, photo upload)

```
frontend/  Next.js 15 (App Router, Tailwind v4). Proxies /api/* to the backend (see next.config.ts)
backend/   NestJS 11 + Mongoose. JWT in an httpOnly cookie, bcrypt passwords, rate-limited login
```

## Run locally

```bash
npm run install:all

# backend
cp backend/.env.example backend/.env      # fill MONGODB_URI and JWT_SECRET
npm run dev:backend                       # http://localhost:4000

# frontend (second terminal)
cp frontend/.env.example frontend/.env.local
npm run dev:frontend                      # http://localhost:3000
```

## Create the admin login (manually, as the developer)

1. Generate a password hash:
   ```bash
   npm run hash -- "TheAdminPassword"
   ```
2. In MongoDB (Atlas > Browse Collections > Insert Document, or mongosh) insert into
   database `charity`, collection `users`:
   ```json
   { "name": "Admin", "email": "admin@yourorg.org", "passwordHash": "<hash from step 1>", "role": "admin", "active": true }
   ```
3. Give the admin the email + the plain password. Open `/admin` and sign in.
   To disable a login: set `active` to `false`. To change a password: replace `passwordHash`.

## Images

Set `CLOUDINARY_URL` in the backend env (copy it from the Cloudinary dashboard). Without it, uploads are
written to `backend/uploads/` which is fine for local work but is wiped on free hosting.

## Environment variables

| Where | Name | Purpose |
|---|---|---|
| backend | `MONGODB_URI` | MongoDB connection string |
| backend | `JWT_SECRET` | long random string |
| backend | `CLOUDINARY_URL` | image storage (production) |
| backend | `NODE_ENV=production` | makes the login cookie `Secure` |
| frontend | `BACKEND_URL` | public URL of the deployed backend |

## Deploy (free-tier route)

1. MongoDB Atlas: create a free cluster, a database user, and allow network access (0.0.0.0/0 on free hosting).
2. Cloudinary: create a free account, copy the `CLOUDINARY_URL`.
3. Backend on Render: New > Web Service, root dir `backend`, build `npm install && npm run build`,
   start `npm run start`, add the env vars above. Health check path: `/api/health`.
4. Frontend on Vercel: import the repo, root dir `frontend`, env `BACKEND_URL=https://<your-render-service>.onrender.com`.
5. Domain: add it in Vercel (Settings > Domains) and create the DNS records Vercel shows.
6. Insert the admin user (see above) and sign in at `https://yourdomain/admin`.

## Vercel deployment details (frontend)

1. Push this repo to GitHub (the `backend/` and `frontend/` folders stay together).
2. Deploy the backend FIRST (Render) and note its URL, e.g. `https://visath-api.onrender.com`.
3. Vercel > Add New Project > import the repo > **Root Directory: `frontend`** (framework: Next.js is auto-detected).
4. Environment Variable (set BEFORE the first deploy, because the rewrite is read at build time):
   `BACKEND_URL = https://visath-api.onrender.com`
5. Deploy. Visit `/admin/login`.
6. Later: Vercel > Project > Settings > Domains > add the domain and follow the DNS records shown.

Branding: logo files live in `frontend/public/logo.png` and `frontend/public/banner.jpg`; the favicon is
`frontend/src/app/icon.png`. Colours are defined in `frontend/src/app/globals.css` (`@theme`).
