export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  note?: string;
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  location: string;
}

// Facts and figures come from Arun_Jacob_resume.tex. Keep them exact.
export const roles: Role[] = [
  {
    company: 'Fullscript',
    title: 'Developer III, Front End',
    period: 'Sep 2023 — Apr 2026',
    location: 'Ottawa, Canada (Remote)',
    summary:
      'Growth features for 125k+ providers; a 19% lift on the onboarding flow.',
    highlights: [
      'Contributed to and peer-led web and mobile front-end architecture on the growth team, using React, React Native, and GraphQL for revenue-critical products serving 125,000+ providers and 5M+ patients.',
      'Partnered with Data and Analytics on Mixpanel A/B tests across onboarding, lifting sign-up-to-first-prescription conversion 19% and informing the roadmap for practitioner acquisition.',
      'Re-engineered the cross-platform auto-refill experience with same-date delivery consolidation, unifying backend shipping logic and removing UI state drift between web and mobile.',
      'Extended the shared component library with new prop APIs, and implemented ARIA patterns, keyboard navigation, and WCAG 2.1 AA remediation across practitioner-facing features.',
      'Delivered 10+ features end to end, extending Ruby-based services by defining API contracts, changing business logic, and keeping frontend state consistent with backend data flows.',
      'Cut PR cycle time by more than half with AI-assisted workflows while addressing long-standing technical debt; monitored production errors with Sentry across web and mobile.',
    ],
    stack: ['React', 'React Native', 'GraphQL', 'TypeScript', 'Ruby'],
  },
  {
    company: 'Publicis Sapient',
    title: 'Senior Associate, Experience Technology',
    period: 'Jan 2022 — Sep 2023',
    location: 'Toronto, Canada',
    note: 'Client: Loblaw pharmacy platform. Worked across the store IAM team and a cross-team KPI initiative.',
    summary:
      'A high-volume pharmacy ingestion service, built for PHIPA and PIPEDA compliance.',
    highlights: [
      'Built the Node.js, Express, and TypeScript ingestion service for a cross-team KPI initiative, capturing high-volume prescription lifecycle events across the national store network.',
      'Structured request handling with Express middleware, schema validation, consistent error responses, and PII sanitization — hashing or dropping high-risk fields before persistence to satisfy PHIPA and PIPEDA.',
      'Persisted validated events to PostgreSQL and produced sanitized, analytics-ready payloads for a Google Cloud analytics pipeline feeding fill-time, refill-adherence, and queue-time dashboards.',
      'Developed store IAM endpoints on the Node service layer, extending authentication and authorization flows backed by MongoDB.',
      'Built scalable React, Redux, and GraphQL front-end architecture, including responsive Material UI pharmacist interfaces with keyboard-only navigation and ARIA semantics to WCAG 2.1 AA.',
      'Wrote Jest unit and integration tests across the Node service layer, alongside React Testing Library coverage on the front end.',
    ],
    stack: [
      'Node.js',
      'Express',
      'TypeScript',
      'PostgreSQL',
      'React',
      'Redux',
      'GraphQL',
      'Material UI',
    ],
  },
  {
    company: 'i-exceed Technology Solutions',
    title: 'Senior Software Engineer',
    period: 'Mar 2021 — Sep 2021',
    location: 'Bangalore, India',
    summary:
      'An Azure-hosted corporate banking platform, delivered through critical UAT.',
    highlights: [
      'Spearheaded delivery of a Corporate Banking platform hosted on Azure, managing deployments, environment configuration, and resolving 100+ defects during critical UAT cycles.',
      'Stabilized front-end architecture through patch management and performance tuning, mentoring the team through final delivery.',
    ],
    stack: ['Azure'],
  },
  {
    company: 'Oracle Financial Services Software',
    title: 'Applications Developer',
    period: 'Jun 2019 — Mar 2021',
    location: 'Bangalore, India',
    summary:
      'Loan syndication UI and a JET component library adopted by 5+ teams.',
    highlights: [
      'Led the OBCLPM Loan Syndication team through a strategic product restructure, overseeing architectural design, feature delivery, and dashboard integrations for multi-party corporate lending.',
      'Built reusable web components shared between the Bilateral and Syndication loan modules, ensuring feature parity across the suite.',
      'Built a custom Oracle JET component library adopted by 5+ feature teams, standardizing front-end engineering practices and reducing development overhead.',
      'Built a configurable system to generate custom credit workflows on demand, supporting first customer onboardings across multiple banking clients.',
    ],
    stack: ['Oracle JET'],
  },
  {
    company: 'Oracle Financial Services Software',
    title: 'Associate Applications Developer',
    period: 'Aug 2014 — May 2019',
    location: 'Bangalore, India',
    summary:
      'A founding developer on the FLEXCUBE microservices transition.',
    highlights: [
      'Pioneered the microservices-based transition of the FLEXCUBE architecture as one of the founding developers for the OBCLPM pilot suite, building modern UI modules for corporate lending.',
      'Developed and customized backend business logic for FLEXCUBE Investor Servicing (FCIS) using PL/SQL and RAD tools, delivering data processing modules used by all institutional investor servicing clients.',
      'Engineered end-to-end UI components with Oracle JET across credit appraisal and loan servicing modules.',
    ],
    stack: ['Oracle JET', 'PL/SQL'],
  },
];

export const featuredRoles: Role[] = [roles[0], roles[1], roles[3]];

export const education: Education[] = [
  {
    school: 'University of Calicut',
    degree: 'Master of Technology, Computer Science & Engineering',
    period: '2012 — 2014',
    location: 'Calicut, India',
  },
  {
    school: 'Cochin University of Science and Technology',
    degree: 'Bachelor of Technology, Computer Science & Engineering',
    period: '2007 — 2011',
    location: 'Cochin, India',
  },
];

export const metrics = [
  {
    value: '125k+',
    label: 'Providers',
    detail: 'Practitioner-facing products at Fullscript.',
  },
  {
    value: '5M+',
    label: 'Patients',
    detail: 'Reached by the same React and React Native apps.',
  },
  {
    value: '19%',
    label: 'Onboarding lift',
    detail: 'Sign-up-to-first-prescription conversion, via A/B tests.',
  },
] as const;
