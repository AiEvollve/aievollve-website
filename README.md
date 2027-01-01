# AIEVOLLVE website

The public website of AIEVOLLVE, the parent company of **StepFix** (on-demand home services). StepFix is the company's only product today. Static and prerendered: there is no server to run.

## Pages

| Address | What it is |
| --- | --- |
| `/` | Home: the idea, StepFix, how it works, the five principles, where the company is going |
| `/products/stepfix` | StepFix: what it is, request / match / done, what it offers, stage, real app screens and photos |
| `/company` | What the company makes, how, and where it stands today |
| `/contact` | Reasons to write, each opening an email with the subject filled in |
| `/privacy`, `/terms` | Legal pages for this website |

## Honesty rules

The company is early, and the site says so. Keep it that way:

- No customer names, numbers, team members, ratings or results unless they are real.
- StepFix shows its real stage (`stage` in `src/lib/site.ts`).
- Do not add other products or plans to the site until the company decides to announce them.
- Every picture is real. The phone screens are from the StepFix apps. The photographs are public domain: the orbital sunrise on the home page (NASA, iss074e0784492) and New Delhi at night on the company page (NASA, iss073e0685684) come from images.nasa.gov, and Mumbai at night (Vidur Malhotra) comes from Wikimedia Commons, "Mumbai Festive Night.jpg". The footer credits them.

## Design

Cool near-black surfaces, Inter and JetBrains Mono, and the three-arrow mark from the main AIEVOLLVE repository. Green is the company accent and lime is StepFix. Motion: headline lines that rise, a light that travels the request-to-done line, blocks that fade in on scroll, cards lit by the pointer, a drifting background photo. All motion stops for visitors who ask their device for less motion.

## Tech stack

Vite, React 19, TypeScript, React Router. `npm run build` renders every page to its own HTML file.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5190
```

```bash
npm run build      # writes dist/
npm run preview    # serves dist/ the way a static host does
```

## Configuration

Copy `.env.example` to `.env`. Everything is optional; the site works with all values empty.

| Key | Used for |
| --- | --- |
| `VITE_SITE_URL` | The live address. Needed for the sitemap, canonical links and full links in `llms.txt` |
| `VITE_CONTACT_EMAIL` | The email on the Contact page. Empty shows "will be listed here shortly" |
| `VITE_COMPANY_LEGAL_NAME`, `VITE_COMPANY_ADDRESS` | Footer and legal pages |
| `VITE_STEPFIX_URL` | The "Visit StepFix" button on the product page |
| `VITE_SOCIAL_LINKS` | Footer links and the company's structured data |
| `VITE_GA_ID`, `VITE_GOOGLE_SITE_VERIFICATION` | Google Analytics 4 and Search Console |

## Search engines and AI assistants

Every build writes, from the same words the pages show:

- a title, description, social share tags and structured data (Organization, WebSite, the product, breadcrumbs) on every page,
- `sitemap.xml` (once `VITE_SITE_URL` is set) and a `robots.txt` that welcomes search and AI crawlers,
- `llms.txt`, `llms-full.txt` and a Markdown copy of every page (for example `/products/stepfix.md`).

## Where things live

- `src/lib/site.ts`: all words, product facts and settings
- `src/lib/seo.ts`: page list, structured data, `llms.txt` and Markdown
- `src/lib/motion.ts`: scroll and pointer motion
- `src/components/ui.tsx`, `src/pages/`: components and pages
- `src/styles.css`: the design
- `scripts/prerender.mjs`: builds the HTML files and the files for search engines

## Before going live

1. Fill `.env` (domain and contact email at least) and run `npm run build`.
2. Have a lawyer read the Privacy and Terms pages.
3. Add your own photographs of real StepFix jobs to `public/images/` when you have them. There are no photographs of people on the site yet, on purpose: free stock sites would not allow automatic downloads, and the freely licensed photos of tradespeople that were available showed identifiable strangers.
4. Upload `dist/` to any static host.
