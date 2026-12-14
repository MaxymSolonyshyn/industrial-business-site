# Industrial Co. — business card website

A bilingual (English / Italian) business card website for a fictional industrial company,
built as a portfolio project. All names, addresses and contact details are made up.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- framer-motion for animation
- react-leaflet / Leaflet with OpenStreetMap tiles
- nodemailer for the contact form
- Sentry error monitoring (optional)
- Google Analytics, loaded only after cookie consent (optional)
- Vitest for unit tests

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

## Known limitations

- The contact form rate limit is kept in memory, so each instance counts separately; production use needs a shared store such as Upstash Redis.

## License

[MIT](./LICENSE)

Photos are from [Unsplash](https://unsplash.com) and are used under the [Unsplash License](https://unsplash.com/license).
