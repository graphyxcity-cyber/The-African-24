# The African 24

Source code and assets for [The African 24](https://the-african-24.graphyxcity.chatgpt.site), a campaign website centered on endurance, healing, and community impact.

## What is included

- Next.js application pages and components
- Campaign imagery, video, fonts, product artwork, and sponsorship PDF
- Strava connection and activity dashboard routes
- Cloudflare Workers, D1, and Drizzle configuration
- Sites hosting metadata and deployment support files
- Validation tests and build scripts

## Local development

Requirements:

- Node.js 22.13 or newer
- npm

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Then open `http://localhost:3000`.

## Environment variables

The Strava integration expects runtime environment variables such as:

- `STRAVA_CLIENT_ID`
- `STRAVA_CLIENT_SECRET`
- `STRAVA_REDIRECT_URI`

Keep actual values in the hosting environment or a local `.env` file. Environment files are ignored by Git and must never be committed. In particular, do not place `STRAVA_CLIENT_SECRET` or access tokens in source files.

## Validation

```bash
npm test
npm run build
```

## Deployment

The live site is managed through OpenAI Sites. The `.openai/hosting.json` file identifies the existing Sites project and its platform bindings; it contains no runtime secret values. Production secrets remain managed outside Git.

The primary branch is `main`.
