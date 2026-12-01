import { techCategories, techStack } from '../lib/tech';
import { Reveal } from './reveal';
import { TechLogo } from './tech-logo';

export function TechGrid() {
  return (
    <div className="space-y-7">
      {techCategories.map((category) => (
        <div key={category}>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
            {category}
          </p>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {techStack
              .filter((tech) => tech.category === category)
              .map((tech, index) => (
                <li key={tech.slug}>
                  <Reveal delay={index * 40}>
                    <div className="glass-card group flex items-center gap-3 px-3 py-2.5 transition-colors duration-300 hover:bg-glass-strong">
                      <TechLogo
                        tech={tech}
                        className={`${tech.iconClassName ?? 'h-5 w-5'} flex-none text-muted transition-colors duration-300 group-hover:text-accent`}
                      />
                      <span className="text-[13px] text-muted transition-colors duration-300 group-hover:text-fg">
                        {tech.name}
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
