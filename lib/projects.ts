export interface ProjectLink {
  label: string;
  href: string;
  external: boolean;
  kind?: 'primary' | 'secondary';
}

export interface ProjectBadge {
  src: string;
  alt: string;
  href: string;
  width: number;
  height: number;
}

export interface Project {
  name: string;
  year: string;
  tagline: string;
  description: string;
  stack: string[];
  href: string;
  icon: string;
  image: string;
  imageAlt: string;
  imageFit: 'cover' | 'contain';
  imageBackground: string;
  links: ProjectLink[];
  badge?: ProjectBadge;
}

// Facts here are taken from the resume and the product sites. Keep them in
// sync with public/resume.pdf before adding a project.
const glassNudge: Project = {
  name: 'GlassNudge',
  year: '2026',
  tagline: 'macOS menu bar reminder app',
  description:
    'Designed, built, and shipped a native macOS app end to end — UI, code signing, notarization, and distribution — with a LemonSqueezy licensing system covering direct and Setapp sales.',
  stack: ['Tauri v2', 'Rust', 'React', 'PostgreSQL'],
  href: 'https://glassnudge.app',
  icon: '/projects/glassnudge-icon.png',
  image: '/projects/glassnudge.webp',
  imageAlt: 'GlassNudge reminder panel and upcoming reminders on macOS',
  imageFit: 'contain',
  imageBackground: 'bg-[#120F1C]',
  links: [
    {
      label: 'Visit glassnudge.app',
      href: 'https://glassnudge.app',
      external: true,
      kind: 'primary',
    },
  ],
  badge: {
    src: '/projects/setapp-badge.png',
    alt: 'Available on Setapp',
    href: 'https://setapp.com/apps/glassnudge',
    width: 400,
    height: 158,
  },
};

const fedNews: Project = {
  name: 'FedNews',
  year: '2026',
  tagline: 'Daily front-end newsletter',
  description:
    'A front-end brief produced by an eight-agent editorial pipeline — server-side research, drafting, and a Reader Value Gatekeeper that blocks unsourced items before publish.',
  stack: ['Next.js', 'React', 'TypeScript'],
  href: '/newsletter',
  icon: '/projects/fednews-icon.svg',
  image: '/projects/fednews.png',
  imageAlt: 'fednews.fyi — primary-source front-end briefs',
  imageFit: 'contain',
  // Dark frame so the light OG card floats instead of flooding the card.
  imageBackground: 'bg-[#0B0B0C]',
  links: [
    {
      label: 'Read the latest',
      href: '/newsletter',
      external: false,
      kind: 'primary',
    },
    {
      label: 'Subscribe',
      href: 'https://www.fednews.fyi/subscribe',
      external: true,
      kind: 'secondary',
    },
  ],
};

export { glassNudge, fedNews };

export const projects: Project[] = [glassNudge, fedNews];
