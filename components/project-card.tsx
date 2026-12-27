import Image from 'next/image';
import Link from 'next/link';
import type { Project, ProjectLink } from '../lib/projects';
import { ArrowRight, ArrowUpRight } from './icons';
import { secondaryButton } from '../lib/ui';

function CTA({ link }: { link: ProjectLink }) {
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={secondaryButton}
      >
        {link.label}
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    );
  }

  return (
    <Link href={link.href} className={secondaryButton}>
      {link.label}
      <ArrowRight className="h-3.5 w-3.5" />
    </Link>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="glass-card overflow-hidden">
      <div className={`relative aspect-[16/10] ${project.imageBackground}`}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 540px"
          className={
            project.imageFit === 'contain' ? 'object-contain' : 'object-cover'
          }
        />
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="relative h-10 w-10 flex-none overflow-hidden rounded-[10px]">
            <Image
              src={project.icon}
              alt=""
              fill
              sizes="40px"
              className="object-cover"
              unoptimized={project.icon.endsWith('.svg')}
            />
          </span>
          <div className="min-w-0">
            <h3 className="text-[18px] font-medium tracking-tight text-fg">
              {project.name}
            </h3>
            <p className="text-[13px] text-muted">{project.tagline}</p>
          </div>
          <span className="ml-auto whitespace-nowrap text-[12px] text-faint">
            {project.year}
          </span>
        </div>

        <p className="mt-4 text-[14px] leading-6 text-muted">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-faint">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {project.links.map((link) => (
            <CTA key={link.label} link={link} />
          ))}

          {project.badge && (
            <a
              href={project.badge.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center transition-opacity duration-300 hover:opacity-85"
            >
              <Image
                src={project.badge.src}
                alt={project.badge.alt}
                width={project.badge.width}
                height={project.badge.height}
                className="h-11 w-auto"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
