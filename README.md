# ChildFund Cambodia website

This is the feedback-phase rebuild of the existing Next.js site. It uses selected content from `../resources/ChildFund Cambodia Website Rebuilding/Content for Website/` as local files. Sanity and its Studio have been removed from this checkout. The staff dashboard and database are a later phase.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Check the production build with `npm run build` and lint with `npm run lint`.

## Where to edit the site

| What you want to change | File or folder |
| --- | --- |
| Route mapping and page metadata | `app/[[...slug]]/page.tsx` |
| Content and image references | `app/data/client-content.json` |
| Page layout and sections | `app/components/pages/` (one file per page) |
| Shared header, heroes, cards, logo grid and feedback band | `app/components/site/` |
| Homepage values and supporter interactions | `app/components/home/` |
| Contact form, feedback mechanism, FAQ and its styles | `app/components/contact/` |
| Child protection domains diagram | `app/components/programmes/ChildProtectionDomainsDiagram.tsx` |
| Shared content types and office address | `app/lib/siteContent.ts` |
| Page and component styling | `app/styles/`, loaded in order by `app/globals.css` |
| Images and reports | `public/content/` |

`app/components/site.ts` only re-exports the page components used by the route.
The custom backend and API routes have not been built yet, so there is no empty API folder.

## Reimport client content

The generated content is committed under `app/data/client-content.json` and `public/content/`. To regenerate it from the supplied resources, install Python 3, Pillow, and Poppler (`pdftoppm` on PATH), then run:

```bash
python scripts/import-client-content.py
```

The importer extracts the eight Word stories, two annual reports, photos, team portraits and partner logos. It creates bounded WebP derivatives without source metadata. Consent files and the full resources folder stay outside `public/`. Two missing logos and the clean MoEYS crest are taken from the archived demo assets in `scripts/fallback-logos/`; confirm these with the client before launch.

## Current feedback-phase scope

- Updated navigation, homepage, mission, vision, values, footer and contact channels.
- Updated impact locations, theory of change, leadership team and partnerships.
- Education and Child Protection pages, including the eight protection domains as an SVG diagram.
- Eight new Stories of Change and FY2023–24/FY2024–25 annual reports.
- Careers and volunteer/intern sections with honest empty states.
- Old stories, media releases, office cards, history, disaster, health and COVID video sections removed from public display.

The original repository is preserved in `../archive/pre-feedback/original-website.zip`. The public Sanity documents and story/media assets available at export time are in `../archive/pre-feedback/sanity-public/`. These archives are for review/handover and are not copied into the deployed site.

## Content still needed before launch

The supplied files contain English copy only. The requested full Khmer website needs reviewed translations and a Khmer-capable font. The client also needs to confirm the third annual report, replacement impact videos, FAQs, real opportunities, final leadership details, partner URLs/logos, Alliance figures, province coverage labels, education statistics, and contact/reporting destinations. Story publication dates and image captions need editorial review. The contact form is visible but does not submit yet; it will be connected during the backend phase.

The site has not been deployed. Review selected public photos against the relevant consent records and approve the final copy before publishing.
