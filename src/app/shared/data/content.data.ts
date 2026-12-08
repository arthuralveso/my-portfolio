import { ContentCase, Job, NavItem, StackGroup } from '../interfaces/content.interface';

export const PROFILE = {
  name: 'Arthur Alves',
  email: 'arthuralves91@gmail.com',
  phone: '+55 83 99812-6806',
  phoneHref: 'tel:+5583998126806',
  linkedin: 'https://www.linkedin.com/in/arthuralveso91',
  github: 'https://github.com/arthuralveso',
  resume: '/assets/resume-arthur-alves.pdf',
};

export const NAV: NavItem[] = [
  { path: '/work', label: 'Work', desc: 'Systems I have built and where.' },
  { path: '/about', label: 'About', desc: 'Background, stack and how I think.' },
  { path: '/contact', label: 'Contact', desc: 'Open to remote roles worldwide.' },
];

export const UI = {
  menu: 'Menu',
  close: 'Close',
  resume: 'Resume',
  resumePdf: 'Resume (PDF)',
  skip: 'Skip to content',
  copy: 'Copy email',
  copied: 'Copied',
};

export const HOME = {
  role: 'Senior Software Engineer',
  blurb:
    'Nine cats, one dog and a stack of fantasy and sci-fi books. In between, I build banking platforms end to end: Angular on the front, Java Spring Boot behind it, AWS underneath.',
  ctas: {
    contact: 'Get in touch',
    resume: 'Download resume',
  },
  facts: [
    { k: 'Based in', v: 'Campina Grande, Brazil' },
    { k: 'Experience', v: '6+ years' },
    { k: 'Status', v: 'Open to full-time roles' },
  ],
  timeLabel: 'Local time',
  focusLabel: 'Focus',
  focus: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Java Spring Boot', 'AWS', 'Terraform'],
  workLink: 'See all work and experience',
  aboutLink: 'Read more about me',
  credit: 'Designed and developed by Arthur Alves.',
};

export const WORK = {
  heading: 'Work',
  selected: 'Selected work',
  lede: 'A selection of systems in production at Itaú and BTG Pactual, and the numbers they moved.',
  expHeading: 'Experience',
};

export const ABOUT = {
  heading: 'About',
  stackHeading: 'Toolbox',
  statement: 'I build banking-scale systems from the screen down to the cloud.',
  p1: 'More than six years building high-scale platforms for some of Latin America’s largest financial institutions, including BTG Pactual and Banco Itaú. Angular from version 2 to 18, with Java Spring Boot on the backend and AWS and Terraform underneath. I have migrated legacy systems to micro frontends, contributed to design systems and built accessible interfaces for financial platforms used by thousands of people.',
  p2: 'At Itaú I architected and delivered the login and authentication system for the business-banking (PJ) platform, which handles around 1.17 million authentications a day, including its Java Spring Boot BFF and the AWS infrastructure it runs on.',
  facts: [
    { k: 'Based in', v: 'Campina Grande, Brazil' },
    { k: 'Experience', v: '6+ years' },
    { k: 'Education', v: 'B.Sc. Information Systems, Unifacisa' },
    { k: 'Languages', v: 'English (advanced), Portuguese (native)' },
    { k: 'Certification', v: 'Angular Pro Mentorship, 2025' },
    { k: 'Working', v: 'Remote, worldwide' },
  ],
};

export const CONTACT = {
  heading: 'Let’s talk.',
  lede: 'I am looking for remote roles with teams abroad, as an employee or as a contractor. Tell me what you are building.',
  emailLabel: 'Email',
  linkedinLabel: 'LinkedIn',
  linkedinHandle: '/in/arthuralveso91',
  githubLabel: 'GitHub',
  githubHandle: '/arthuralveso',
  phoneLabel: 'Phone',
  resumeLabel: 'Resume',
  resumeValue: 'Download PDF',
};

export const CASES: ContentCase[] = [
  {
    metric: '1.17M',
    metricLabel: 'logins per day',
    title: 'Login & authentication platform',
    where: 'Itaú · BRQ',
    text: 'Architected and delivered the end-to-end login and authentication system for Banco Itaú’s business-banking (PJ) platform. Angular 18 with Signals and standalone components on the front, a Java Spring Boot BFF with a MySQL data store behind it, inside a microservices architecture behind AWS API Gateway.',
    tags: ['Angular 18', 'Signals', 'Java', 'Spring Boot', 'MySQL', 'API Gateway'],
  },
  {
    metric: 'IaC',
    metricLabel: 'staging and production',
    title: 'AWS infrastructure & delivery pipeline',
    where: 'Itaú · BRQ',
    text: 'Provisioned and managed the platform’s AWS stack as infrastructure-as-code with Terraform, EC2, S3 and CloudFront. Containerized the application with Docker and standardized delivery through YAML-based CI/CD pipelines across test and production environments.',
    tags: ['AWS', 'Terraform', 'Docker', 'CI/CD'],
  },
  {
    metric: '−30%',
    metricLabel: 'page load time',
    title: 'Advisor platform migration',
    where: 'BTG Pactual · Beyond',
    text: 'Led the development of two integrated Angular 18 applications for BTG Pactual’s investment platform, automating 100% of portfolio management for about 370 financial advisors. Migrated a legacy AngularJS system to an Angular 18 micro frontend architecture, cutting page load time by 30% and maintenance overhead by 45%, and mentored two junior developers along the way.',
    tags: ['Angular 18', 'Signals', 'NgRx', 'Standalone components', 'Micro frontends'],
  },
  {
    metric: '16',
    metricLabel: 'documented components',
    title: 'Orquestra design system',
    where: 'BTG Pactual · Beyond',
    text: 'Contributed to Orquestra, BTG Pactual’s design system: accessibility standards and reusable component guidelines adopted across five product teams, with 16 components documented in Storybook with usage guidelines and interactive examples.',
    tags: ['Storybook', 'Figma', 'Design system'],
  },
  {
    metric: '−60%',
    metricLabel: 'payment processing time',
    title: 'Payment & custody transfer flows',
    where: 'BTG Pactual · ACT Digital',
    text: 'Built the payment integration module for the BTG Pactual advisor platform with Angular and RxJS, replacing an email workflow, and a custody transfer application with Angular Reactive Forms that cut processing time by 40% for thousands of monthly transactions.',
    tags: ['Angular', 'RxJS', 'Reactive Forms', 'Angular Material'],
  },
  {
    metric: '120',
    metricLabel: 'components made accessible',
    title: 'WCAG 2.1 compliance',
    where: 'BTG Pactual · ACT Digital',
    text: 'Brought the BTG Pactual advisor platform to WCAG 2.1 compliance, applying semantic HTML and ARIA roles across 120 components.',
    tags: ['WCAG 2.1', 'Semantic HTML', 'ARIA'],
  },
];

export const JOBS: Job[] = [
  {
    period: 'Apr 2026 — Now',
    company: 'BRQ Digital Solutions',
    client: 'Itaú',
    role: 'Senior Software Engineer',
  },
  {
    period: 'Aug 2024 — Apr 2026',
    company: 'Beyond Soluções',
    client: 'BTG Pactual',
    role: 'Senior Software Engineer',
  },
  {
    period: 'Aug 2021 — Aug 2024',
    company: 'ACT Digital',
    client: 'BTG Pactual',
    role: 'Software Engineer',
  },
  {
    period: 'Apr 2021 — Aug 2021',
    company: 'Unifacisa University · IT Lab',
    role: 'Software Engineer',
  },
  { period: 'Dec 2020 — Mar 2021', company: 'Dock', role: 'Backend Developer' },
  {
    period: 'Jun 2020 — Mar 2021',
    company: 'Brisanet Telecomunicações',
    role: 'Full-Stack Software Developer',
  },
];

export const STACK: StackGroup[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Java'] },
  {
    group: 'Frameworks & libraries',
    items: [
      'Angular (2 → 18)',
      'RxJS',
      'NgRx',
      'Spring Boot',
      'Spring Data JPA',
      'Express.js',
      'Angular Material',
      'Tailwind CSS',
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      'AWS (EC2, S3, CloudFront, API Gateway)',
      'Terraform',
      'Docker',
      'CI/CD (YAML pipelines)',
    ],
  },
  { group: 'Testing & tools', items: ['Jest', 'Jasmine', 'Git', 'Figma', 'Storybook'] },
];
