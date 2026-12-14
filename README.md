# Industrial Co. — business card website

[![CI](https://github.com/MaxymSolonyshyn/industrial-business-site/actions/workflows/ci.yml/badge.svg)](https://github.com/MaxymSolonyshyn/industrial-business-site/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

A bilingual (English / Italian) business card website for a fictional industrial company,
built as a portfolio project. All names, addresses and contact details are made up.

![Home page](docs/screenshots/home.jpg)

<table>
  <tr>
    <td width="40%"><img src="docs/screenshots/services.jpg" alt="Services section"></td>
    <td width="40%"><img src="docs/screenshots/products.jpg" alt="Products and solutions page"></td>
    <td width="20%"><img src="docs/screenshots/mobile.jpg" alt="Mobile home page in Italian"></td>
  </tr>
</table>

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- framer-motion for animation
- react-leaflet / Leaflet with OpenStreetMap tiles
- nodemailer for the contact form
- Sentry error monitoring (optional)
- Google Analytics, loaded only after cookie consent (optional)
- Vitest for unit tests, GitHub Actions for CI

## Features

- **Two languages:** the locale is part of the URL (`/en`, `/it`); dictionaries live in
  `messages/en.json` and `messages/it.json`.
- **Contact form** that sends mail, with shared client and server validation, HTML escaping
  and rate limiting.
- **Cookie banner:** analytics stays off until the visitor accepts it.
- **SEO:** sitemap, robots.txt, generated Open Graph and Twitter images, web manifest and
  schema.org structured data.
- **A real 404** page (HTTP status 404, localized).
- Responsive layout with a separate mobile hero and navigation.

## How it works

### Language routing

`src/proxy.ts` runs before every page request. A URL without a locale (for example `/about`)
is redirected to `/en/about` or `/it/about`. The language is chosen in this order:

1. the `NEXT_LOCALE` cookie, set when the visitor switches language;
2. the browser's `Accept-Language` header;
3. English as the default.

API routes, static files and the Sentry tunnel are excluded from the redirect.

### Contact form

```
Browser form ──► POST /api/contact ──► rate limit ──► size check ──► validation ──► Gmail SMTP
```

- **Rate limit:** 5 requests per 10 minutes per client. Too many requests get `429` with a
  `Retry-After` header.
- **Size check:** bodies over 16 KB are rejected with `413` before they are parsed.
- **Validation:** `src/lib/contact.ts` is shared by the browser and the server. It checks
  required fields, length limits, the email format and that the privacy policy was accepted.
- **Mail:** every user value is HTML-escaped before it goes into the email. SMTP calls have
  timeouts, so a hung connection cannot block the request.
- **Client IP:** on Vercel the IP is read from the platform headers. Elsewhere those headers
  can be forged, so they are ignored (see Known limitations).

### Cookie consent

`src/lib/consent.ts` is the single place that stores the visitor's choice. The banner writes
to it and Google Analytics reads from it. If consent is withdrawn later, the GA cookies are
deleted and tracking stops.

## Project structure

```
src/
├── app/
│   ├── [lang]/            pages: home, services, products_and_solutions, about, contacts, privacy
│   ├── api/contact/       contact form endpoint
│   ├── sitemap.ts, robots.ts, manifest.ts
│   └── not-found.tsx
├── components/            home sections, layout, contacts, language switcher
├── lib/                   validation, rate limit, consent, i18n, site config (+ tests)
└── proxy.ts               locale redirect
messages/                  en.json, it.json
public/                    images and icons
```

## Getting started

Requires Node.js 20.19 or newer.

```bash
npm ci
cp .env.example .env.local   # fill in what you need
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run lint
npm test
npm run build
npm run start
```

## Environment variables

All of them are listed in [`.env.example`](./.env.example). The site runs without them;
the contact form needs the `EMAIL_*` values to send.

| Variable | Purpose |
|---|---|
| `EMAIL_USER` | Gmail account used as the SMTP sender |
| `EMAIL_PASSWORD` | App password for that account |
| `EMAIL_RECEIVER` | Where enquiries are delivered |
| `NEXT_PUBLIC_SENTRY_DSN` | Enables Sentry; leave empty to keep it off |
| `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN` | Source map upload at build time |
| `NEXT_PUBLIC_GA_ID` | GA4 Measurement ID |

## Testing

```bash
npm test
```

Unit tests cover the logic in `src/lib`:

- contact form validation and HTML escaping, including an HTML-injection attempt;
- the rate limiter (limit, `retryAfter`, window reset);
- client IP detection on and off Vercel;
- cookie consent (reopening the banner, removing GA cookies on withdrawal).

CI runs lint, tests and a production build on every push and pull request.

## Deployment

The project is built for [Vercel](https://vercel.com): import the repository, add the
environment variables you need, and deploy. Any Node.js host works with `npm run build`
and `npm run start`, but read the rate limit note below first.

## Known limitations

- The contact form rate limit is kept in memory, so each instance counts separately; production use needs a shared store such as Upstash Redis.
- Outside Vercel the client IP is not trusted, so all visitors share one rate limit bucket.
- The mobile layout is chosen by a media query that also requires a touch screen
  (`pointer: coarse`), so a narrow desktop browser window shows the desktop layout.
- Contact details in the footer and on the contacts page are placeholders.

## License

[MIT](./LICENSE)

Photos are from [Unsplash](https://unsplash.com) and are used under the [Unsplash License](https://unsplash.com/license).
