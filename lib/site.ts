/**
 * The public web address, e.g. https://www.example.com. Set NEXT_PUBLIC_SITE_URL where the
 * site is hosted; on Vercel the production address is picked up by itself. While it is
 * unknown, canonical links and the sitemap are left out rather than pointing somewhere wrong.
 */
const address =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

export const SITE_URL = address ? address.replace(/\/+$/, "") : undefined;
