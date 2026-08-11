# Care & Freedom Foundation website

A responsive, accessibility-conscious humanitarian nonprofit website built with React, TypeScript, Tailwind CSS, and the vinext runtime for OpenAI Sites.

## Design system

- Deep forest, warm ivory, sand, sage, and charcoal tokens live in `app/globals.css`.
- Editorial system-serif display type pairs with a readable system sans-serif body.
- Shared navigation, footer, forms, program cards, page heroes, calls to action, and content notices keep every route consistent.
- Photography is development imagery and must be replaced with approved, consent-cleared foundation media before launch.

## Content integrity

Foundation statistics, people, stories, legal details, addresses, partners, project locations, and financial claims are never invented. Missing facts are explicit placeholders or `null` values. CMS-ready contracts are in `lib/cms-schema.ts`.

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Copy `.env.example` to `.env.local` and connect approved email, newsletter, anti-spam, analytics, and payment providers before enabling production submissions. Never commit secrets.

## GitHub Pages

The repository includes a dedicated static export and GitHub Actions deployment for:

`https://basharatleogill.github.io/careandfreedom/`

Every push to `main` runs the Pages build and deploys the `out` artifact. The GitHub repository Pages source must be set to **GitHub Actions**.

## Content checklist

- Official phone, email, address, office hours, and social links
- Registration, governance records, and approved leadership profiles
- Verified impact figures with definitions, periods, and evidence references
- Consent-cleared stories and program photography
- Approved bank details, currencies, gateway, refund terms, and receipts
- Financial, annual, safeguarding, and complaints policies
- Final privacy and legal review for operating jurisdictions

## Launch checklist

- Replace bracketed placeholders and development photography
- Connect CMS, forms, email, newsletter, payment gateway, and spam protection
- Set `NEXT_PUBLIC_SITE_URL` to the approved canonical domain
- Confirm security headers against final providers
- Test keyboard navigation, 320–430px layouts, browsers, forms, and payment flows
- Review sitemap, robots policy, metadata, social card, consent records, and structured data
- Complete privacy, donation, safeguarding, accessibility, and financial review
- Configure backups, monitoring, and privacy-friendly analytics
