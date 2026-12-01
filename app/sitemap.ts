import type { MetadataRoute } from 'next';

const SITE_URL = 'https://arunjacob.com';

// Only the public site belongs here. /uses, /colophon, /rpn, /psw, /scramble,
// /learn and /glassnudge/* are URL-only and deliberately absent.
//
// No `lastModified`: a build-time timestamp claims every page changed on every
// deploy, which teaches crawlers to ignore the field.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/work` },
    { url: `${SITE_URL}/newsletter` },
  ];
}
