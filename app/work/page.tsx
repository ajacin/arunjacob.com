import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Mail } from '@/components/icons';
import { MetricStrip } from '@/components/metric-strip';
import { ProjectCard } from '@/components/project-card';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { education, roles } from '@/lib/experience';
import { projects } from '@/lib/projects';
import { chip, primaryButton, secondaryButton } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'A decade of front-end leaning full-stack work at Fullscript, Publicis Sapient on the Loblaw pharmacy platform, i-exceed, and Oracle Financial Services — plus GlassNudge and FedNews.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <section className="pb-14 pt-16 sm:pb-20 sm:pt-24">
        <Reveal>
          <p className="eyebrow">Experience</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-4 max-w-[20ch] text-[clamp(2.4rem,6vw,4rem)] font-light leading-[1.02] tracking-[-0.04em] text-fg">
            A decade of interface work, with the backend to match.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-[60ch] text-[16px] leading-7 text-muted">
            I&apos;ve spent ten years shipping product interfaces at scale —
            healthcare, pharmacy, corporate banking, and lending — and building
            the Node.js and TypeScript services underneath them. The full
            timeline, plus two products I&apos;ve shipped on my own.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={primaryButton}
            >
              Download résumé
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="mailto:hello@arunjacob.com" className={secondaryButton}>
              <Mail className="h-4 w-4" />
              Email me
            </a>
          </div>
        </Reveal>
      </section>

      <MetricStrip />

      <section className="pt-20 sm:pt-24">
        <SectionHeading eyebrow="Timeline" />
        <ol className="border-l border-line pl-6 sm:pl-8">
          {roles.map((role) => (
            <li
              key={`${role.company}-${role.title}`}
              className="relative pb-12 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[calc(1.5rem+3px)] top-2 h-1.5 w-1.5 rounded-full bg-accent ring-4 ring-bg sm:-left-[calc(2rem+3px)]"
              />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h2 className="text-[17px] font-medium tracking-tight text-fg">
                    {role.company}
                  </h2>
                  <p className="mt-0.5 text-[14px] text-muted">{role.title}</p>
                </div>
                <div className="font-mono text-[11px] text-faint sm:text-right">
                  <p>{role.period}</p>
                  <p className="mt-0.5">{role.location}</p>
                </div>
              </div>

              {role.note ? (
                <p className="mt-3 max-w-[62ch] text-[13px] italic leading-6 text-faint">
                  {role.note}
                </p>
              ) : null}

              <ul className="mt-4 space-y-2 text-[14px] leading-6 text-muted">
                {role.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.55em] h-1 w-1 flex-none rounded-full bg-faint"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {role.stack.map((item) => (
                  <li key={item} className={chip}>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="pt-20 sm:pt-24">
        <SectionHeading
          eyebrow="Projects"
          title="Two products, shipped end to end."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section className="pt-20 sm:pt-24">
        <SectionHeading eyebrow="Education" />
        <div className="grid gap-3 sm:grid-cols-2">
          {education.map((item) => (
            <div key={item.school} className="glass-card p-5">
              <p className="text-[15px] font-medium text-fg">{item.school}</p>
              <p className="mt-1 text-[13px] leading-6 text-muted">
                {item.degree}
              </p>
              <p className="mt-3 font-mono text-[11px] text-faint">
                {item.period} · {item.location}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-10 pt-20 sm:pb-16 sm:pt-24">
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
          <Link href="/newsletter" className={secondaryButton}>
            Read FedNews
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
