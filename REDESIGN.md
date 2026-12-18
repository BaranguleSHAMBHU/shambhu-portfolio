# Portfolio redesign

The homepage is in public/portfolio. Edit index.html for copy, style.css for layout, data.js for project stages and training, and app.js for interactions and artwork. Next.js serves it at / using the rewrite in next.config.ts. The previous experience is available at /classic and the recruiter page at /recruiter. Those two routes and server features require the Next.js environment.

Use Node 22 and run npm ci followed by npm run dev. The new homepage requires no API keys. The existing dashboard configuration still applies to /classic. Keep the résumé in public/portfolio and public/documents synchronized when updating it. The interactive project examples run in the browser using sample data.
