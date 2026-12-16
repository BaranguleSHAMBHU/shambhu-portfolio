# Shambhu Barangule — Interactive Developer Portfolio

> Backend Engineer · Cloud Enthusiast · Research-Driven Builder

A personal engineering portfolio presenting software projects, research, academic accomplishments, technical credentials and professional experience through a responsive interactive website.

## Highlights

- Immediately visible homepage with a lightweight static particle-universe illustration; optional desktop WebGL enhancement loads after the page becomes idle.
- Native smooth scrolling, native mouse pointer, subtle desktop magnetic interactions and project-card spotlight effects.
- Accessible featured-project grid and interactive simulations for DBVerse, CloudCart, Donorly and Retinal AI.
- Searchable technology universe: desktop 3D constellation loaded near its section; lightweight technology selection on mobile.
- Professional journey, research visualization, project archive and credentials explorer.
- 17 currently listed credential entries: 3 virtual internships, 5 courses and 9 AWS Educate training badges. One unverified duplicate course is withheld pending confirmation.
- GitHub public developer statistics and best-effort LeetCode statistics, fetched only when the dashboard approaches the viewport.
- ShambhuOS educational terminal, command palette (`Ctrl/Cmd + K`), fixed mate-in-one chess puzzle, readable animated counters and responsive navigation.
- Contact cards with recognizable brand icons, professional resume, dedicated `/recruiter` page and print styling.
- Persistent Redis visitor analytics, deduplicated by browser identifier per UTC day.
- Custom SB icon, social preview, configurable canonical URLs, person structured data, robots.txt and sitemap.

## Tech stack

Next.js App Router, React, TypeScript, Tailwind CSS, CSS, Three.js, React Three Fiber, Drei, Lucide React, React Icons, Upstash Redis and Redis Lua, GitHub REST API, and best-effort LeetCode GraphQL.

The initial development phases used GSAP and Lenis. The current runtime uses native scrolling and CSS/viewport-driven motion to reduce mobile startup work. Their existing dependency entries remain locked for reproducibility; no production code imports them. The original desktop pinned gallery has been replaced by a normal responsive project grid.

## Selected engineering projects

| Project | Focus | Repository |
|---|---|---|
| DBVerse | Git-inspired relational database version control and collaboration | [Source](https://github.com/BaranguleSHAMBHU/DBVerse) |
| CloudCart | Java/Spring Boot, event-driven commerce, Kafka, Redis, PostgreSQL | [Source](https://github.com/BaranguleSHAMBHU/CloudCart) |
| Donorly | Full-stack blood donation workflows | [Source](https://github.com/BaranguleSHAMBHU/Donorly) |
| Retinal AI | Deep learning, FastAPI and mobile application | [Source](https://github.com/BaranguleSHAMBHU/Retinal-AI) |
| Blockchain E-Voting | Blockchain voting workflows | [Source](https://github.com/BaranguleSHAMBHU/blockchain-e-voting-system) |
| Online OPD Appointment | Android/Firebase healthcare workflows | [Source](https://github.com/BaranguleSHAMBHU/Online-OPD-Appointment-Booking) |
| Adoptimal | PHP/MySQL pet adoption portal | [Source](https://github.com/BaranguleSHAMBHU/Adoptimal) |

The project demonstrations are client-side educational simulations, not live production systems. DBVerse remains an active final-year research project; a manuscript has been prepared and publication is planned. The portfolio does not claim a granted patent or published paper.

## Local development

Use Node.js 22 LTS (22.13 or later recommended), npm and Git.

```bash
npm ci
```

Create `.env.local` from `.env.example` and configure your own Redis credentials:

```dotenv
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
VISITS_NAMESPACE=development
SITE_URL=
```

Never commit `.env.local` or use `NEXT_PUBLIC_` for database credentials. Leave `SITE_URL` blank locally; set it to the real public HTTPS origin in production.

```bash
npm run dev
```

Open `http://localhost:3000`. Redis is optional for rendering the portfolio; without credentials the visit counter shows an unavailable state.

## Checks

```bash
npm run lint
npm test
npm run build
npm run typecheck
npm start
```

The automated tests check source anchor consistency, public assets, removal of the blocking loader/cursor, visit API validation, duplicate ID handling and graceful Redis failures using a mocked provider. They do not replace live Redis or browser integration tests.

## Routes and APIs

| Route | Purpose |
|---|---|
| `/` | Full portfolio |
| `/recruiter` | Lightweight professional view |
| `/api/developer` | Public developer statistics |
| `/api/visits` | GET current total; POST register daily browser identifier |
| `/robots.txt` | Crawler directives |
| `/sitemap.xml` | Public page sitemap when a site origin is configured |

The dashboard reports public GitHub events from a sample, not the official contribution calendar, and language percentages represent repository primary languages rather than lines of code. LeetCode's website endpoint can be unavailable. No GitHub or LeetCode secret is required.

The visit API validates UUIDs and uses a Redis Lua operation for atomic duplicate checking. A browser is normally counted once per UTC day, and a total is cumulative. Daily identifiers are stored in localStorage and server-side deduplication keys expire after 48 hours. Clearing browser data or creating new identifiers can increase the count. The application does not store IP addresses in the visitor counter. It is not comprehensive bot detection or a verified unique-person count.

## Project layout

```text
src/
  app/                 Routes, metadata, global styles, API handlers
  components/
    analytics/         Visitor counter
    animations/        Deferred desktop interaction engine
    contact/           Contact cards and footer
    credentials/       Credentials explorer
    dashboard/         Developer statistics
    interactive/       Terminal, command palette and chess
    navigation/        Responsive navigation and scroll progress
    profile/           Professional journey
    projects/          Interactive project simulations
    research/          Research and project archive
    skills/            Technology constellation
    three/             Hero WebGL enhancement and fallback
    ui/                Reusable numerical counter
  hooks/               Media query, viewport and idle scheduling
  lib/                 Profile, metadata and API types
public/                Resume, optimized portrait, static artwork, social preview
tests/                 Mocked API and source consistency tests
```

## Production deployment

Use Vercel's Next.js project preset and Node.js 22. Import the existing GitHub repository and configure these production environment variables:

- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `VISITS_NAMESPACE=production`
- `SITE_URL=https://your-real-domain` (after confirming your public URL)

Set `VISITS_NAMESPACE=development` in Preview and local environments. Preview deployments are marked noindex when Vercel supplies `VERCEL_ENV=preview`. Vercel's production project URL is used as a fallback when `SITE_URL` is unset.

See [DEPLOYMENT.md](DEPLOYMENT.md) for release and verification steps. The public hosting URL and custom domain remain pending.

## Audit status

The supplied pre-refinement localhost Lighthouse reports (December 16, 2026) recorded desktop performance 100, mobile performance 75, accessibility 96 on both, best practices 100 on both, SEO 100 on both. The desktop capture showed the old loading screen, so these results are a historical reference rather than a reliable measure of the updated homepage.

The optimized source passed TypeScript, ESLint and seven mocked/source tests in the review environment. A full production build and new Lighthouse measurements must be completed on a supported machine with access to the npm registry. No post-refinement Lighthouse score is claimed.

## Author

Shambhu Barangule — Computer Engineering Honors student, MMIT Pune; expected graduation June 2027.

[GitHub](https://github.com/BaranguleSHAMBHU) · [LinkedIn](https://www.linkedin.com/in/shambhu7171/) · [LeetCode](https://leetcode.com/u/Shambhu7171/) · [Email](mailto:shambhubar9356@gmail.com)

Personal content and branding are not an open-source license grant. Third-party dependencies remain subject to their own licenses.
