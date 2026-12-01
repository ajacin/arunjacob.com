import type { Tech } from '../lib/tech';

export function TechLogo({
  tech,
  className = 'h-5 w-5',
}: {
  tech: Tech;
  className?: string;
}) {
  return (
    <svg
      viewBox={tech.viewBox ?? '0 0 24 24'}
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="currentColor"
    >
      {tech.paths.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}
