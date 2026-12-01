import { XMLParser } from 'fast-xml-parser';

export interface FedNewsItem {
  title: string;
  link: string;
  publishedAt: string;
  excerpt: string;
  category: string | null;
}

export interface FedNewsFeed {
  ok: boolean;
  items: FedNewsItem[];
  latestPublishedAt: string | null;
  stale: boolean;
  fetchedAt: string;
}

const FEED_URL = 'https://www.fednews.fyi/rss.xml';
const ALLOWED_HOSTS = new Set(['fednews.fyi', 'www.fednews.fyi']);
const STALE_AFTER_MS = 21 * 24 * 60 * 60 * 1000;

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  parseTagValue: false,
  trimValues: true,
  processEntities: true,
});

function asArray<T>(value: T | T[] | undefined | null): T[] {
  if (value == null) return [];
  return Array.isArray(value) ? value : [value];
}

function text(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return String(value);
  if (value && typeof value === 'object' && '#text' in value) {
    const inner = (value as { '#text'?: unknown })['#text'];
    return typeof inner === 'string' ? inner : '';
  }
  return '';
}

function plainText(value: unknown): string {
  return text(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#3[49];/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function excerpt(value: unknown): string {
  const clean = plainText(value);
  if (clean.length <= 180) return clean;
  return `${clean.slice(0, 177).trimEnd()}…`;
}

function safeLink(value: unknown): string | null {
  const raw = text(value).trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:') return null;
    if (!ALLOWED_HOSTS.has(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function safeDate(value: unknown): string | null {
  const raw = text(value).trim();
  if (!raw) return null;
  const time = Date.parse(raw);
  if (Number.isNaN(time)) return null;
  return new Date(time).toISOString();
}

export async function getFedNewsFeed(): Promise<FedNewsFeed> {
  const empty: FedNewsFeed = {
    ok: false,
    items: [],
    latestPublishedAt: null,
    stale: true,
    fetchedAt: new Date().toISOString(),
  };

  try {
    const response = await fetch(FEED_URL, {
      next: { revalidate: 1800 },
      headers: { 'user-agent': 'arunjacob.com feed reader' },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) return empty;

    const xml = await response.text();
    const parsed = parser.parse(xml);
    const channel = parsed?.rss?.channel;
    const rawItems = asArray(channel?.item);

    const items: FedNewsItem[] = [];

    for (const item of rawItems) {
      const link = safeLink(item?.link);
      const publishedAt = safeDate(item?.pubDate);
      const title = plainText(item?.title);

      if (!link || !publishedAt || !title) continue;

      const category = asArray(item?.category)
        .map((value) => plainText(value))
        .filter(Boolean)[0];

      items.push({
        title,
        link,
        publishedAt,
        excerpt: excerpt(item?.description),
        category: category ?? null,
      });
    }

    items.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime(),
    );

    const capped = items.slice(0, 8);
    const latestPublishedAt = capped[0]?.publishedAt ?? null;
    const stale = latestPublishedAt
      ? Date.now() - Date.parse(latestPublishedAt) > STALE_AFTER_MS
      : true;

    return {
      ok: true,
      items: capped,
      latestPublishedAt,
      stale,
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    // A feed outage must never take the page or the build down.
    return empty;
  }
}
