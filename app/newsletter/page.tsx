import type { Metadata } from 'next';
import { ArrowUpRight } from '@/components/icons';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { getFedNewsFeed } from '@/lib/fednews';
import { primaryButton, quietLink, secondaryButton } from '@/lib/ui';

export const revalidate = 1800;

export const metadata: Metadata = {
  title: 'Newsletter',
  description:
    'FedNews: a front-end brief produced by an eight-agent editorial pipeline. Read recent issues or subscribe.',
  alternates: {
    canonical: '/newsletter',
    types: { 'application/rss+xml': 'https://www.fednews.fyi/rss.xml' },
  },
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en-CA', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso));
}

export default async function NewsletterPage() {
  const feed = await getFedNewsFeed();
  const issueLabel = feed.stale ? 'Recent issues' : 'Latest issues';

  return (
    <div className="py-12 sm:py-16">
      <Reveal>
        <h1 className="text-[clamp(2.75rem,7vw,4.5rem)] font-light leading-[0.98] tracking-[-0.04em] text-fg">
          FedNews
        </h1>
      </Reveal>
      <Reveal delay={80}>
        <p className="mt-5 text-[16px] leading-7 text-muted">
          A front-end brief built on primary sources, produced by an eight-agent
          editorial pipeline. Research and drafting agents prepare each item,
          and a Reader Value Gatekeeper blocks unsourced items before publish.
        </p>
      </Reveal>
      <Reveal delay={140}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://www.fednews.fyi/subscribe"
            target="_blank"
            rel="noopener noreferrer"
            className={primaryButton}
          >
            Subscribe
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="https://www.fednews.fyi/rss.xml"
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryButton}
          >
            RSS
          </a>
        </div>
      </Reveal>

      <section className="mt-14">
        <SectionHeading title={issueLabel} />

        {feed.items.length > 0 ? (
          <ol>
            {feed.items.map((item) => (
              <li
                key={item.link}
                className="border-b border-line last:border-0"
              >
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 py-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-faint">
                      <time dateTime={item.publishedAt}>
                        {formatDate(item.publishedAt)}
                      </time>
                      {item.category ? <span>{item.category}</span> : null}
                    </div>

                    <h3 className="mt-2 text-[16px] font-medium leading-6 tracking-tight text-fg group-hover:underline">
                      {item.title}
                    </h3>

                    {item.excerpt ? (
                      <p className="mt-2 text-[13px] leading-6 text-muted">
                        {item.excerpt}
                      </p>
                    ) : null}
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 flex-none text-faint transition-colors duration-300 group-hover:text-fg" />
                </a>
              </li>
            ))}
          </ol>
        ) : (
          <div className="glass-card p-6">
            <p className="text-[14px] leading-6 text-muted">
              The live feed couldn&apos;t be loaded right now. The latest briefs
              are still at fednews.fyi.
            </p>
            <a
              href="https://www.fednews.fyi"
              target="_blank"
              rel="noopener noreferrer"
              className={`${quietLink} mt-4`}
            >
              Read on fednews.fyi
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {feed.stale && feed.latestPublishedAt ? (
          <p className="mt-6 text-[12px] text-faint">
            Latest issue on the feed: {formatDate(feed.latestPublishedAt)}
          </p>
        ) : null}
      </section>
    </div>
  );
}
