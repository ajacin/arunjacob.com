import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail } from '@/components/icons';
import { MetricStrip } from '@/components/metric-strip';
import { ProjectCard } from '@/components/project-card';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { TechGrid } from '@/components/tech-grid';
import { featuredRoles } from '@/lib/experience';
import { projects } from '@/lib/projects';
import { primaryButton, quietLink, secondaryButton } from '@/lib/ui';

export const metadata: Metadata = {
  title: { absolute: 'Arun Jacob' },
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <section className="pb-14 pt-16 sm:pb-20 sm:pt-24">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-glass px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Available for senior front-end and full-stack roles
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-6 text-[clamp(2.75rem,7vw,4.5rem)] font-light leading-[0.98] tracking-[-0.04em] text-fg">
            Arun <span className="text-accent">Jacob</span>
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-5 text-[clamp(1.15rem,2.2vw,1.5rem)] font-light tracking-tight text-muted">
            Front-end leaning full-stack engineer.
          </p>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-8 max-w-[58ch] text-[16px] leading-7 text-muted">
            I build fast, accessible product interfaces and the services behind
            them. Ten years across healthcare and banking, working in TypeScript
            end to end — most recently on React and React Native products
            serving 125,000+ providers and 5M+ patients.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/work" className={primaryButton}>
              View work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              Résumé
            </a>
            <a href="mailto:hello@arunjacob.com" className={secondaryButton}>
              <Mail className="h-4 w-4" />
              Email me
            </a>
          </div>
        </Reveal>

        <Reveal delay={380}>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            Woodstock, Ontario · Remote · 10+ years
          </p>
        </Reveal>
      </section>

      <MetricStrip />

      <section className="pt-24 sm:pt-28">
        <SectionHeading
          eyebrow="Selected work"
          action={
            <Link href="/work" className={quietLink}>
              All work
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section className="pt-24 sm:pt-28">
        <SectionHeading
          eyebrow="Experience"
          action={
            <Link href="/work" className={quietLink}>
              Full timeline
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="space-y-2">
          {featuredRoles.map((role, index) => (
            <Reveal
              key={`${role.company}-${role.title}`}
              delay={index * 60}
            >
              <div className="glass-card grid gap-2 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline">
                <div className="min-w-0">
                  <p className="text-[15px] font-medium text-fg">
                    {role.company}
                  </p>
                  <p className="mt-0.5 text-[13px] text-muted">{role.title}</p>
                </div>
                <p className="font-mono text-[11px] text-faint sm:text-right">
                  {role.period}
                </p>
                <p className="text-[13px] leading-6 text-muted sm:col-span-2">
                  {role.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pt-24 sm:pt-28">
        <SectionHeading
          eyebrow="Technologies"
          title="The tools I reach for."
        />
        <TechGrid />
      </section>

      <section className="pt-24 sm:pt-28">
        <SectionHeading
          eyebrow="Newsletter"
          action={
            <Link href="/newsletter" className={quietLink}>
              Recent issues
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="glass-card flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="relative h-11 w-11 flex-none overflow-hidden rounded-xl border border-line">
              <Image
                src="/projects/fednews-icon.svg"
                alt=""
                fill
                sizes="44px"
                unoptimized
                className="object-cover"
              />
            </span>
            <div>
              <h2 className="text-[20px] font-medium tracking-tight text-fg">
                FedNews
              </h2>
              <p className="mt-2 max-w-[52ch] text-[14px] leading-6 text-muted">
                A front-end brief produced by an eight-agent editorial pipeline.
                Research, drafting, and a Reader Value Gatekeeper that blocks
                unsourced items before publish.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/newsletter" className={secondaryButton}>
              Read recent issues
            </Link>
            <a
              href="https://www.fednews.fyi/subscribe"
              target="_blank"
              rel="noopener noreferrer"
              className={primaryButton}
            >
              Subscribe
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="pb-10 pt-24 sm:pb-16 sm:pt-28">
        <SectionHeading
          eyebrow="Contact"
          title="Hiring for a senior front‑end or full‑stack role?"
        />
        <p className="max-w-[58ch] text-[15px] leading-7 text-muted">
          I&apos;m open to senior roles where the interface matters and the
          backend is part of the job. The fastest way to reach me is email.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="mailto:hello@arunjacob.com" className={primaryButton}>
            <Mail className="h-4 w-4" />
            Email me
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryButton}
          >
            Résumé
          </a>
          <a
            href="https://github.com/ajacin"
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryButton}
          >
            GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
