/**
 * Public URL of the site, used for link previews, sitemap and robots.
 * Order: NEXT_PUBLIC_SITE_URL (set it once you have a custom domain)
 *     → Vercel's production URL (set automatically on Vercel)
 *     → localhost for development.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");
