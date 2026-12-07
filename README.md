# Minashree Adhikari: Personal Portfolio (MERN)

A full-stack portfolio for Minashree Adhikari, BBM graduate (Tribhuvan University, D.A.V. College), built from her CV, certificates, internship letter and internship report.

**Stack:** React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + React Router + React Hook Form + Zod, Express, MongoDB with Mongoose, JWT + bcrypt, Multer, Nodemailer.

## What is real content
All content comes from the supplied documents: CV, photograph, three certificate scans and the internship report.

- The internship report is presented as a web summary under **Research** (labelled as a student internship report, not a published paper). **The original PDF is not included anywhere in this project**, and no route, download or embed exposes it. Registration and roll numbers from the report are deliberately omitted.
- The survey chart uses only the report's reported averages. The report does not state how many customers were surveyed, and the page says so.
- The two **Insights** articles are first-person reflections written from the report. They are labelled as such. Edit or delete them in the admin panel; no publication date is set.
- **LinkedIn** (`contact.linkedin`) is set to her profile URL in the seed; change it any time in admin → profile.
- The CV email reads `...@gmal.com`; the confirmed address `askaadhikari10@gmail.com` is used.

## Folder structure
```
client/   React app (src/sections, pages, components, lib, data/seed.json)
server/   Express API (models, controllers, routes, middleware, services, scripts, data/seed.json)
```

## Run locally
Requirements: Node 18+, MongoDB (local or Atlas).

```bash
# 1. install
npm run install:all

# 2. configure
cp server/.env.example server/.env     # set MONGODB_URI and a long random JWT_SECRET
cp client/.env.example client/.env     # can stay empty in development

# 3. load the real content into MongoDB
npm run seed                            # add `-- --force` to replace existing records

# 4. create the admin login (set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env first, min 10 chars)
npm run create-admin

# 5. start (two terminals)
npm run dev:server     # http://localhost:5000
npm run dev:client     # http://localhost:5173  (proxies /api to the server)
```
Admin panel: `http://localhost:5173/admin`.

If the API or database is unavailable, the public site still renders from the bundled `client/src/data/seed.json` (same facts as the database seed). Keep the two `seed.json` files in sync when you change seed content.

## MongoDB setup
Local: install MongoDB Community and use `mongodb://127.0.0.1:27017/minashree-portfolio`.
Atlas: create a free cluster, add a database user, allow your server's IP, and paste the connection string into `MONGODB_URI`.

## Contact form and email
`React form → Zod validation (client) → POST /api/contact → Zod validation + tag stripping + rate limit (5/hour/IP) + honeypot → saved to MongoDB → email via SMTP`.

- Messages are always stored in MongoDB (visible under admin → messages).
- Email notification is sent only if `SMTP_*` and `MAIL_TO` are set (any SMTP provider, e.g. Gmail app password, Brevo, Mailgun SMTP).
- If the server cannot store or send, the form says so and offers a pre-filled `mailto:` link. It never reports success it did not achieve.

## API
Public (GET): `/api/profile`, `/api/skills`, `/api/certificates`, `/api/research`, `/api/research/:slug`, `/api/articles`, `/api/articles/:slug`, `/api/health`
Public (POST): `/api/contact`, `/api/auth/login`
Admin (Bearer JWT): `GET/PUT /api/admin/profile`, `GET /api/admin/messages`, `POST /api/admin/upload` (JPG/PNG/WebP, 4 MB), and `GET/POST /api/admin/:resource`, `PUT/DELETE /api/admin/:resource/:id` for `certificates | research | articles | skills`.

## Updating content (admin)
Sign in at `/admin`. Pick a tab, select an item (or "New"), edit its JSON and save. New certificate image: upload it, then paste the returned `/uploads/...` path into `imageUrl`. Set `"published": false` to hide an item. Research entries store extracted content (sections, bullets, optional chart), never PDF files.

## Security
Helmet headers, CORS allow-list, global and per-route rate limits, Zod validation, tag stripping, bcrypt (cost 12) password hashing, 8-hour JWT, image-only uploads with random file names, no secrets in the client. `.env` files are git-ignored.

## Deployment
1. **Database:** MongoDB Atlas.
2. **API (Render/Railway/Fly):** root `server`, build `npm install`, start `npm start`. Set `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN` (your site URL), SMTP vars, `NODE_ENV=production`. Run `npm run seed` and `npm run create-admin` once (e.g. from the host's shell). Note: free hosts have ephemeral disks, so admin-uploaded images vanish on redeploy; use a persistent disk, or place certificate images in `client/public/images/certificates/` and reference them as `/images/certificates/name.jpg`.
3. **Client (Vercel/Netlify/Cloudflare Pages):** root `client`, build `npm run build`, output `dist`. Set `VITE_API_URL=https://YOUR-API/api`. Add a rewrite of all paths to `/index.html` (SPA routing).
4. Replace `https://your-domain.example` in `client/public/sitemap.xml` and `robots.txt` with the real domain.

## Not yet verified
The client build, type-check, API validation, auth guard and responsive layout were tested. The seed, admin CRUD and email paths were **not** run against a live MongoDB or SMTP server in the build environment; run the steps above and send a test message to confirm them on your machine.
