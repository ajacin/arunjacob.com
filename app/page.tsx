import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { EmailButton } from '@/components/email-button';
import { ArrowRight, ArrowUpRight } from '@/components/icons';
import { ProjectCard } from '@/components/project-card';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { TechGrid } from '@/components/tech-grid';
import { featuredRoles } from '@/lib/experience';
import { projects } from '@/lib/projects';
import { primaryButton, secondaryButton } from '@/lib/ui';

export const metadata: Metadata = {
  title: { absolute: 'Arun Jacob' },
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <section className="pb-12 pt-16 sm:pb-16 sm:pt-20">
        <Reveal>
          <h1 className="text-[clamp(2.75rem,7vw,4.5rem)] font-light leading-[0.98] tracking-[-0.04em] text-fg">
            Arun Jacob
          </h1>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-5 text-[clamp(1.15rem,2.2vw,1.5rem)] font-light tracking-tight text-muted">
            Front-end leaning full-stack engineer.
          </p>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-8 text-[16px] leading-7 text-muted">
            I build fast, accessible product interfaces and the services behind
            them. Ten years across healthcare and banking, working in TypeScript
            end to end, most recently on React and React Native products.
          </p>
        </Reveal>

        <Reveal delay={200}>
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
          </div>
        </Reveal>

        <Reveal delay={260}>
          <p className="mt-8 text-[13px] text-faint">
            Woodstock, Ontario. Remote.
          </p>
        </Reveal>
      </section>

      <section className="pt-16 sm:pt-20">
        <SectionHeading title="Selected work" />
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section className="pt-16 sm:pt-20">
        <SectionHeading title="Experience" />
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
                <p className="text-[12px] text-faint sm:text-right">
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

      <section className="pt-16 sm:pt-20">
        <SectionHeading title="Technologies" />
        <TechGrid />
      </section>

      <section className="pt-16 sm:pt-20">
        <SectionHeading title="Newsletter" />
        <div className="glass-card flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="relative h-11 w-11 flex-none overflow-hidden rounded-xl">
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
              <h3 className="text-[18px] font-medium tracking-tight text-fg">
                FedNews
              </h3>
              <p className="mt-1 text-[14px] leading-6 text-muted">
                A daily front-end brief built on primary sources.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/newsletter" className={secondaryButton}>
              Recent issues
            </Link>
            <a
              href="https://www.fednews.fyi/subscribe"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              Subscribe
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="pb-10 pt-16 sm:pb-16 sm:pt-20">
        <SectionHeading title="Contact" />
        <p className="text-[15px] leading-7 text-muted">
          Open to senior front-end and full-stack roles. Email is the fastest
          way to reach me.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <EmailButton variant="secondary" />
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
