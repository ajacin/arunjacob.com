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
    'Designed, built, and shipped a native macOS app end to end (UI, code signing, notarization, and distribution) with a LemonSqueezy licensing system covering direct and Setapp sales.',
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
    'A front-end brief produced by an eight-agent editorial pipeline: server-side research, drafting, and a Reader Value Gatekeeper that blocks unsourced items before publish.',
  stack: ['Next.js', 'React', 'TypeScript'],
  href: '/newsletter',
  icon: '/projects/fednews-icon.svg',
  image: '/projects/fednews.png',
  imageAlt: 'fednews.fyi: primary-source front-end briefs',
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

const fullscript: Project = {
  name: 'Fullscript',
  year: '2023–2026',
  tagline: 'Practitioner health platform',
  description:
    'Worked on the Onboarding and Growth teams across fullscript.com and the mobile apps, shipping features for practitioners who build supplement plans and manage patient care. Ran A/B experiments to improve onboarding.',
  stack: ['React', 'React Native', 'GraphQL', 'TypeScript'],
  href: 'https://fullscript.com',
  icon: '/projects/fullscript-icon.svg',
  image: '/projects/fullscript-tile.svg',
  imageAlt: 'Fullscript practitioner dashboard',
  imageFit: 'contain',
  imageBackground: 'bg-[#0B1210]',
  links: [
    {
      label: 'Visit fullscript.com',
      href: 'https://fullscript.com',
      external: true,
      kind: 'primary',
    },
  ],
};

const iexceed: Project = {
  name: 'i-exceed Corporate Banking',
  year: '2021',
  tagline: 'Corporate banking platform',
  description:
    "Led the bank administration module of i-exceed's corporate banking platform, a client-specific deployment for a major financial institution on Azure. Owned application deployments, environment configuration, and 100+ defect fixes through critical UAT and handover.",
  stack: ['JavaScript', 'Azure'],
  href: 'https://www.i-exceed.com',
  icon: '/projects/iexceed-icon.svg',
  image: '/projects/iexceed-tile.svg',
  imageAlt: 'i-exceed corporate banking admin console',
  imageFit: 'contain',
  imageBackground: 'bg-[#0A1018]',
  links: [
    {
      label: 'Visit i-exceed.com',
      href: 'https://www.i-exceed.com',
      external: true,
      kind: 'primary',
    },
  ],
};

const oracleLending: Project = {
  name: 'Oracle Banking Corporate Lending',
  year: '2014–2021',
  tagline: 'Lending process management',
  description:
    'Built loan syndication UI and a shared Oracle JET component library for Oracle Banking Corporate Lending Process Management, covering bilateral and syndicated lending.',
  stack: ['Oracle JET', 'JavaScript', 'PL/SQL'],
  href: 'https://www.oracle.com/financial-services/banking/corporate-lending-process-management/',
  icon: '/projects/oracle-lending-icon.svg',
  image: '/projects/oracle-lending-tile.svg',
  imageAlt: 'Oracle Banking Corporate Lending Process Management dashboard',
  imageFit: 'contain',
  imageBackground: 'bg-[#120D0B]',
  links: [
    {
      label: 'View the product',
      href: 'https://www.oracle.com/financial-services/banking/corporate-lending-process-management/',
      external: true,
      kind: 'primary',
    },
  ],
};

const oracleFcis: Project = {
  name: 'Oracle FLEXCUBE Investor Servicing',
  year: '2014–2019',
  tagline: 'Transfer agency platform',
  description:
    'Customized PL/SQL business logic and RAD data-processing modules for FLEXCUBE Investor Servicing (FCIS), used by institutional investor servicing clients. Automated functional and regression tests for FLEXCUBE modules with Oracle Application Testing Suite.',
  stack: ['PL/SQL', 'Oracle RAD', 'OATS'],
  href: 'https://www.oracle.com/financial-services/banking/flexcube-investor-servicing/',
  icon: '/projects/oracle-fcis-icon.svg',
  image: '/projects/oracle-fcis-tile.svg',
  imageAlt: 'Oracle FLEXCUBE Investor Servicing fund accounting console',
  imageFit: 'contain',
  imageBackground: 'bg-[#110E0A]',
  links: [
    {
      label: 'View the product',
      href: 'https://www.oracle.com/financial-services/banking/flexcube-investor-servicing/',
      external: true,
      kind: 'primary',
    },
  ],
};

export { glassNudge, fedNews, fullscript, iexceed, oracleLending, oracleFcis };

export const projects: Project[] = [
  glassNudge,
  fedNews,
  fullscript,
  iexceed,
  oracleLending,
  oracleFcis,
];
