# Bricks Kiln Freedom Ministry website

A responsive, accessibility-conscious humanitarian nonprofit website built with Next.js, React, TypeScript, and the vinext runtime.

## Design system

- Deep foundation blue, warm white, gold, pale blue, and charcoal tokens live in `app/globals.css`.
- A system sans-serif type stack keeps the site fast, readable, and consistent across devices.
- Shared navigation, footer, program cards, page heroes, calls to action, notices, spacing, and motion keep every route in one visual language.
- Only locally supplied real program photography is used across the public website. It is stored under `public/images/<program-name>/`; image paths and accurate accessible descriptions are curated in `lib/content.ts`.

## Content integrity

Ministry statistics, people, stories, legal details, addresses, partners, project locations, registration claims, and financial claims are never invented. Unverified institutional information is omitted or marked as not yet published. CMS-ready content contracts are in `lib/cms-schema.ts` and `lib/social-content.ts`.

Public contact, newsletter, volunteer, and partnership forms remain disabled until approved delivery, privacy, spam-protection, and safeguarding processes exist. Online donations link only to the official GoFundMe fundraiser.

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm run build
```

The GitHub Actions workflow runs `npm run build:pages` with the required Pages base path and public URL. To reproduce that exact export locally in PowerShell:

```powershell
$env:GITHUB_PAGES='true'
$env:NEXT_PUBLIC_BASE_PATH=''
$env:NEXT_PUBLIC_SITE_URL='https://brickskilnfreedom.github.io'
npm run build:pages
```

Never commit secrets. If data-collecting services are added later, update the privacy policy, security controls, consent flow, and environment configuration before deployment.

## GitHub Pages

The repository includes a static export and GitHub Actions deployment for:

`https://brickskilnfreedom.github.io/`

Every push to `main` runs the Pages build and deploys the `out` artifact. The GitHub repository Pages source must be set to **GitHub Actions**.

## Verified information still needed

- Official phone, email, address, office hours, and social accounts
- Registration and governance records, plus approved leadership profiles
- Verified impact figures with definitions, reporting periods, and evidence references
- Consent and safeguarding records for public stories and program photography
- Financial, annual, safeguarding, complaints, and accessibility policies
- Jurisdiction-specific legal review of privacy, terms, and donation language

## Production operations checklist

- Set `NEXT_PUBLIC_SITE_URL` to the approved canonical public URL
- Keep the GoFundMe URL and all public links under change review
- Test keyboard navigation, 320–430 px layouts, modern browsers, and external-link behavior
- Review sitemap, robots policy, metadata, social card, image permissions, and content accuracy before each release
- Add privacy-friendly analytics, uptime monitoring, incident handling, and backups only with approved ownership and documentation
