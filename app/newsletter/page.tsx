import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight } from '@/components/icons';
import { Container } from '@/components/container';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { getFedNewsFeed } from '@/lib/fednews';
import { primaryButton, quietLink, secondaryButton } from '@/lib/ui';

export const revalidate = 1800;

export const metadata: Metadata = {
  title: 'Newsletter',
  description:
    'FedNews — a front-end brief produced by an eight-agent editorial pipeline. Read recent issues or subscribe.',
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

const steps = [
  {
    number: '01',
    title: 'Research agents',
    body: 'Scan release notes, specs, changelogs, and primary sources for items worth a senior front-end engineer’s time.',
  },
  {
    number: '02',
    title: 'Editorial agents',
    body: 'Draft and edit the brief, keeping every item tied to the source that supports it.',
  },
  {
    number: '03',
    title: 'Reader Value Gatekeeper',
    body: 'Blocks unsourced items before publish — 100% of them, by the pipeline’s own validation logic.',
  },
];

export default async function NewsletterPage() {
  const feed = await getFedNewsFeed();
  const issueLabel = feed.stale ? 'Recent issues' : 'Latest issues';

  return (
    <div className="py-12 sm:py-16">
      <Container width="wide">
        <Reveal>
          <p className="eyebrow">Newsletter</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-4 text-[clamp(2.75rem,7vw,4.5rem)] font-light leading-[0.98] tracking-[-0.04em] text-fg">
            Fed<span className="text-accent">News</span>
          </h1>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-5 max-w-[58ch] text-[16px] leading-7 text-muted">
            A front-end brief researched, drafted, and gated by an eight-agent
            editorial pipeline. Primary-source items only — the Reader Value
            Gatekeeper blocks unsourced claims before publish.
          </p>
        </Reveal>
        <Reveal delay={220}>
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

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section>
            <SectionHeading eyebrow={issueLabel} />

            {feed.items.length > 0 ? (
              <ol>
                {feed.items.map((item) => (
                  <li
                    key={item.link}
                    className="border-b border-line py-5 first:pt-0 last:border-0"
                  >
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                      <time dateTime={item.publishedAt}>
                        {formatDate(item.publishedAt)}
                      </time>
                      {item.category ? (
                        <span className="rounded-full border border-line px-2 py-0.5">
                          {item.category}
                        </span>
                      ) : null}
                    </div>

                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 flex items-start justify-between gap-4"
                    >
                      <h2 className="text-[16px] font-medium leading-6 tracking-tight text-fg transition-colors duration-300 group-hover:text-accent">
                        {item.title}
                      </h2>
                      <ArrowUpRight className="mt-1 h-4 w-4 flex-none text-faint transition-colors duration-300 group-hover:text-accent" />
                    </a>

                    {item.excerpt ? (
                      <p className="mt-2 max-w-[62ch] text-[13px] leading-6 text-muted">
                        {item.excerpt}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
            ) : (
              <div className="glass-card p-6">
                <p className="max-w-[54ch] text-[14px] leading-6 text-muted">
                  The live feed couldn&apos;t be loaded right now. The latest
                  briefs are still at fednews.fyi.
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
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                Latest issue on the feed: {formatDate(feed.latestPublishedAt)}
              </p>
            ) : null}
          </section>

          <aside className="glass-card h-fit p-6">
            <span className="relative block h-11 w-11 overflow-hidden rounded-xl border border-line">
              <Image
                src="/projects/fednews-icon.svg"
                alt=""
                fill
                sizes="44px"
                unoptimized
                className="object-cover"
              />
            </span>
            <h2 className="mt-4 text-[18px] font-medium tracking-tight text-fg">
              FedNews
            </h2>
            <p className="mt-2 text-[13px] leading-6 text-muted">
              A daily front-end brief built on primary sources, shipped by an
              eight-agent editorial pipeline.
            </p>
            <a
              href="https://www.fednews.fyi/subscribe"
              target="_blank"
              rel="noopener noreferrer"
              className={`${primaryButton} mt-5 w-full`}
            >
              Subscribe
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://www.fednews.fyi"
              target="_blank"
              rel="noopener noreferrer"
              className={`${quietLink} mt-4`}
            >
              Browse all issues
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </aside>
        </div>

        <section className="mt-20">
          <SectionHeading
            eyebrow="How it works"
            title="Research, draft, then a gate that says no."
          />
          <div className="grid gap-3 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="glass-card p-5">
                <p className="font-mono text-[11px] text-accent">
                  {step.number}
                </p>
                <h3 className="mt-3 text-[15px] font-medium text-fg">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13px] leading-6 text-muted">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
