# Aarna Foundation Website

Aarna Foundation website built with Vite and React, deployed on Domainz cPanel. API traffic goes to the IIS/Node backend.

## Local development

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `VITE_API_URL=https://iis.net.in/aarna-dev` (plus any local sheet/email vars if needed).
3. Run `npm run dev`.

## cPanel deployment

- Build with `npm run build` (output in `dist`)
- `.cpanel.yml` copies `dist/` to the Domainz document root
- `public/.htaccess` handles SPA routing on Apache
- Production API base URL is set in [`.env.production`](.env.production)

After deploy, browser API requests should look like:

`https://iis.net.in/aarna-dev/api/submit-donation`
