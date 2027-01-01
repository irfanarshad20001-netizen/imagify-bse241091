# Imagify Cloudflare Worker

This Worker uses Cloudflare Workers AI with the current
`@cf/black-forest-labs/flux-1-schnell` model.

## Deploy

1. Create a Cloudflare account if you do not already have one.
2. Install Node.js.
3. Run `npm install -g wrangler`.
4. Run `npx wrangler login` and approve the Cloudflare login in your browser.
5. Run `npx wrangler secret put API_KEY` and enter a long random secret.
6. Run `npx wrangler deploy`.
7. Copy the deployed `workers.dev` URL.

## Server environment

Add these values to `server/.env`:

```env
IMAGE_PROVIDER=cloudflare
CLOUDFLARE_WORKER_URL=https://your-worker.your-subdomain.workers.dev
CLOUDFLARE_WORKER_API_KEY=the_same_long_random_worker_secret
```

The Worker API_KEY and `CLOUDFLARE_WORKER_API_KEY` must match exactly.

## Free limit

Cloudflare currently gives the Free Workers plan 10,000 Neurons per day.
The linked repository's claim of 100,000 calls per day is outdated.
