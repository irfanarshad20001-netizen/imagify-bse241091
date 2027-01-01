# Imagify

Imagify is a full-stack AI text-to-image SaaS built with React, Express, MongoDB, Vercel, and Cloudflare Workers AI.

## Live project

- Frontend: https://imagify-bse241091-4kh6.vercel.app
- Result studio: https://imagify-bse241091-4kh6.vercel.app/result
- Backend health: https://imagify-bse241091.vercel.app/api/health
- Backend API: https://imagify-bse241091.vercel.app
- Image Worker: https://imagify-image-generator.irfanarshad20001.workers.dev
- GitHub repository: https://github.com/irfanarshad20001-netizen/imagify-bse241091

## Features

- Anonymous free image generation
- Signup/login with JWT authentication
- MongoDB user accounts
- Credit balances
- Manual Nayapay payment proof submission
- Admin payment approval/rejection
- Cloudflare Workers AI FLUX image generation
- Content-policy prompt filtering
- Responsive editorial UI
- Browser favicon and tab title
- Test admin account with full access

## Architecture

```text
React/Vite frontend
    -> Vercel frontend project
    -> Express/Mongoose backend on Vercel
    -> MongoDB Atlas
    -> Cloudflare Worker
    -> FLUX.1 Schnell image model
```

The frontend and backend are separate Vercel projects. The backend is a serverless Express app exported for Vercel. The frontend uses normal BrowserRouter paths and rewrites `/result`, `/buy`, and other routes to `index.html`.

## Local development

Requirements:

- Node.js 22+
- MongoDB Atlas connection string
- Cloudflare Worker URL/API_KEY
- JWT_SECRET
- ADMIN_SECRET

Install:

```powershell
cd C:\Users\Saarc\Desktop\imagify
npm install
npm --prefix server install
npm --prefix client install
```

Create `server/.env` using `server/.env.example`.

Run both frontend and backend:

```powershell
npm run dev
```

Local URLs:

- Frontend: http://localhost:5173
- Backend: http://localhost:4000
- Health: http://localhost:4000/api/health

## Test admin account

For local or live testing:

- Email: `test@imagify.local`
- Password: `TestPass123!`
- Role: `admin`
- Credits: `999999`

Create/reset this account:

```powershell
npm --prefix server run seed:test
```

This account is for development/testing only. Remove or rotate it before production use.

## Payment flow

The current payment flow is manual Nayapay proof verification:

1. User selects a credit plan.
2. User sends PKR to:
   - Account title: Rayyan Khalil
   - Nayapay ID: `rayyan.837@nayapay`
   - IBAN: `PK10NAYA1234503405492399`
3. User uploads the payment screenshot and transaction reference.
4. Admin reviews the proof at `/admin/payments`.
5. Admin approves or rejects the payment.
6. Approval adds credits automatically.

International users should use a remittance/transfer service that can send PKR to the Nayapay ID or IBAN. Fees, exchange rates, and availability vary.

## Paid model positioning

Paid credits currently provide more generations. The UI says premium better-model access will be added later. The current live generation model is the same Cloudflare FLUX model for anonymous and logged-in users.

## Environment variables

Frontend:

```env
VITE_BACKEND_URL=https://imagify-bse241091.vercel.app
```

Backend:

```env
PORT=4000
MONGODB_URI=mongodb://username:password@cluster-host/?
JWT_SECRET=replace_with_a_long_random_secret
ADMIN_SECRET=replace_with_a_private_admin_secret
IMAGE_PROVIDER=cloudflare
CLOUDFLARE_WORKER_URL=https://your-worker.your-subdomain.workers.dev
CLOUDFLARE_WORKER_API_KEY=replace_with_worker_api_key
```

Never commit real `.env` values.

## Deploy

Frontend Vercel project:

- Root directory: `client`
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment: `VITE_BACKEND_URL=https://imagify-bse241091.vercel.app`

Backend Vercel project:

- Root directory: `server`
- Framework: Express
- Entry: `server.js`
- Environment variables: MongoDB, JWT, admin secret, Cloudflare Worker URL/API_KEY
- `api/index.js` exports the Express app for Vercel serverless

Cloudflare Worker:

- Worker file: `cloudflare-worker/worker.js`
- Model: `@cf/black-forest-labs/flux-1-schnell`
- Secret: `API_KEY`
- Binding: `AI`

## Repository structure

```text
client/                  React/Vite frontend
server/                  Express/Mongoose backend
api/index.js             Vercel serverless Express entry
cloudflare-worker/       Cloudflare Workers AI image API
scripts/predev.ps1       Local stale backend process guard
vercel.json              Backend Vercel routing/functions
```

## Security

- Never commit `.env`
- Rotate any API key/password pasted in chat
- Use a long random JWT_SECRET
- Use a separate ADMIN_SECRET
- Keep Cloudflare Worker API_KEY secret
- Use MongoDB Atlas network access rules
- Use HTTPS in production

## License

MIT License. See [LICENSE](./LICENSE).
