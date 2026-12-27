import type { Metadata } from 'next';
import { EmailButton } from '@/components/email-button';
import { ArrowRight } from '@/components/icons';
import { ProjectCard } from '@/components/project-card';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { education, roles } from '@/lib/experience';
import { projects } from '@/lib/projects';
import { primaryButton } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'A decade of front-end leaning full-stack work at Fullscript, Publicis Sapient on the Loblaw pharmacy platform, i-exceed, and Oracle Financial Services, plus GlassNudge and FedNews.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <section className="pb-12 pt-16 sm:pb-16 sm:pt-20">
        <Reveal>
          <h1 className="text-[clamp(2.4rem,6vw,4rem)] font-light leading-[1.02] tracking-[-0.04em] text-fg">
            Work
          </h1>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-6 text-[16px] leading-7 text-muted">
            Ten years of product interfaces across healthcare, pharmacy,
            corporate banking, and lending, with the Node.js and TypeScript
            services underneath. The full timeline, then selected products and
            platforms.
          </p>
        </Reveal>
        <Reveal delay={160}>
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
            <EmailButton variant="secondary" />
          </div>
        </Reveal>
      </section>

      <section className="pt-16 sm:pt-20">
        <SectionHeading title="Experience" />
        <ol className="border-l border-line pl-6 sm:pl-8">
          {roles.map((role) => (
            <li
              key={`${role.company}-${role.title}`}
              className="relative pb-12 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[calc(1.5rem+3px)] top-2 h-1.5 w-1.5 rounded-full bg-muted ring-4 ring-bg sm:-left-[calc(2rem+3px)]"
              />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="text-[17px] font-medium tracking-tight text-fg">
                    {role.company}
                  </h3>
                  <p className="mt-0.5 text-[14px] text-muted">{role.title}</p>
                </div>
                <div className="text-[12px] text-faint sm:text-right">
                  <p>{role.period}</p>
                  <p className="mt-0.5">{role.location}</p>
                </div>
              </div>

              {role.note ? (
                <p className="mt-3 text-[13px] leading-6 text-faint">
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

              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-faint">
                {role.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section id="selected-work" className="scroll-mt-6 pt-16 sm:pt-20">
        <SectionHeading title="Selected work" />
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
        <p className="mt-8 text-[12px] leading-6 text-faint">
          GlassNudge and FedNews are my own products. All other products,
          names, logos, and screenshots shown here belong to their respective
          owners. My work on them was performed as part of professional
          employment or client engagements and does not imply ownership.
        </p>
      </section>

      <section className="pb-10 pt-16 sm:pb-16 sm:pt-20">
        <SectionHeading title="Education" />
        <div className="grid gap-3 sm:grid-cols-2">
          {education.map((item) => (
            <div key={item.school} className="glass-card p-5">
              <p className="text-[15px] font-medium text-fg">{item.school}</p>
              <p className="mt-1 text-[13px] leading-6 text-muted">
                {item.degree}
              </p>
              <p className="mt-3 flex gap-3 text-[12px] text-faint">
                <span>{item.period}</span>
                <span>{item.location}</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
