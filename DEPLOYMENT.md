# Deployment and handover

## Install this revision without losing your Git history

The return ZIP is a clean source distribution. It intentionally excludes `.git`, `.env.local`, `node_modules`, `.next`, editor telemetry hooks and temporary build files. It does not contain the original Redis secret.

1. Back up `D:\\shambhu-portfolio` and your private `.env.local`.
2. Extract the ZIP to a separate temporary directory.
3. Replace the existing `src` directory with the ZIP's `src` directory (do not merge old `favicon.ico` into the new `icon.svg` version). Replace the project `public` directory after backing up any personal files not included in the archive.
4. Copy the root package files, Next/ESLint/TypeScript configs, documentation, `.env.example` and `tests` directory from the ZIP into the existing repository. Keep your original `.git` and `.env.local`.
5. Remove the old generated `.github/modernize` folder if present and unused. It is not required by this project.
6. Confirm `git check-ignore .env.local` returns `.env.local` and `git ls-files .env.local` returns no output. Rotate the Upstash token because the original upload included `.env.local`. Keep replacement credentials private.

## Verification (Windows PowerShell)

```powershell
cd D:\shambhu-portfolio
node -v
npm ci
npm run lint
npm test
npm run build
npm run typecheck
npm start
```

Use Node 22 LTS. npm needs registry access for the platform's native Next.js and Tailwind packages. Do not reuse `node_modules` from another operating system.

Test the actual production server at `http://localhost:3000`, not `npm run dev`.

## Browser smoke test

- Name, subtitle and buttons appear immediately with no blocking loader.
- Native pointer, tab focus and mobile menu work; More closes on outside click or Escape.
- All homepage links, command palette, and terminal navigation reach their expected sections.
- Desktop 3D hero appears progressively; mobile uses static art. Skills selection works with or without WebGL. Check that 3D pauses out of view and on hidden tabs.
- Project simulations complete and reset. Chess puzzle accepts Qg7#.
- Academic and credential counters are readable; all social icons, public resume and recruiter route work.
- Dashboard requests start only near its section; unavailable external API data does not crash the page.
- Visitor count registers, refreshes do not increment it twice for the same UTC browser/day, and a new browser increments the total.
- Check mobile widths 320, 375 and 768px; desktop widths 1024 and 1440px. Verify reduced motion and keyboard navigation.
- Run Lighthouse three times in mobile and desktop modes. Inspect the screenshot to verify the hero is visible; use median scores. Inspect any remaining contrast failures and long tasks. Do not infer real-user metrics from Lighthouse alone.

## Vercel

Import your GitHub repository, select Next.js and Node.js 22. Keep the default install/build settings. Configure the environment variables in the Vercel dashboard; production visits should use the `production` namespace, preview visits `development`.

After the first deployment, set `SITE_URL` to the actual public HTTPS origin, then redeploy so canonical links, the social image and sitemap point to the real website. When your preferred domain becomes available, connect it in Vercel and update `SITE_URL`. No domain purchase is necessary to deploy to the Vercel-provided URL.

Before publishing, verify HTTPS, `/recruiter`, `/api/developer`, `/api/visits`, `/robots.txt`, `/sitemap.xml`, and the icon/social card. Check the live Redis database and Vercel limits. Consider a platform rate-limit rule for `/api/visits` if abuse occurs; the UUID-based counter alone is not abuse prevention.

## Commit only after local verification

```powershell
git status --short
git diff --stat
git add -A
git diff --cached --stat
git commit -m "perf: streamline portfolio and prepare production deployment"
git push origin main
```

Only tag v1.0.0 after the production smoke tests pass.
