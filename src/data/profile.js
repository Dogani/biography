// ---------------------------------------------------------------------------
// Edit everything in this file to personalise the site.
// The experience entries below are SAMPLE entries — replace them with your
// real roles, companies, dates and achievements.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Eng. Peter Dogani',
  shortName: 'Peter Dogani',
  initials: 'PD',
  photo: '/pete.jpg', // replace public/pete.jpg with your own square portrait
  title: 'Software Developer',
  tagline:
    'I design and build reliable web applications and APIs — from polished React interfaces to robust ASP.NET and Node.js backends, with Python for automation and data work.',
  location: 'Available worldwide · Remote friendly',
  availability: 'Open to new opportunities',
  email: 'doganipeter@gmail.com',
  socials: {
    github: 'https://github.com/peterdogani',
    linkedin: 'https://www.linkedin.com/in/peterdogani',
  },
  about: [
    'I am Eng. Peter Dogani, a software developer who enjoys turning complex problems into clean, maintainable products. My work spans the full stack: I build responsive user interfaces with React, design and secure REST APIs with ASP.NET and Node.js, and write Python for automation, scripting and data processing.',
    'I care about clean architecture, readable code and shipping software that people actually enjoy using. Whether I am modernising a legacy .NET application or prototyping a new Node.js service, I focus on performance, security and a great developer experience.',
  ],
  stats: [
    { label: 'Years of experience', value: '6+' },
    { label: 'Projects delivered', value: '25+' },
    { label: 'Core technologies', value: '4' },
  ],
}

export const skills = [
  {
    name: 'React',
    icon: 'react',
    accent: 'from-cyan-400 to-sky-500',
    summary: 'Modern, component-driven front-end development.',
    points: [
      'Hooks, context and state management',
      'Responsive, accessible UI with Tailwind CSS',
      'SPA routing, data fetching and form handling',
    ],
  },
  {
    name: 'ASP.NET',
    icon: 'dotnet',
    accent: 'from-violet-400 to-indigo-500',
    summary: 'Enterprise-grade APIs and web applications on .NET.',
    points: [
      'ASP.NET Core Web API & MVC',
      'Entity Framework Core and SQL Server',
      'Authentication, authorisation and clean architecture',
    ],
  },
  {
    name: 'Node.js',
    icon: 'node',
    accent: 'from-emerald-400 to-green-500',
    summary: 'Fast, scalable services and tooling with JavaScript.',
    points: [
      'Express / REST API development',
      'Real-time features with WebSockets',
      'npm tooling, testing and CI-friendly builds',
    ],
  },
  {
    name: 'Python',
    icon: 'python',
    accent: 'from-amber-400 to-yellow-500',
    summary: 'Automation, scripting and data-focused solutions.',
    points: [
      'Automation scripts and internal tools',
      'Data processing, scraping and reporting',
      'Integration with web APIs and databases',
    ],
  },
]

// SAMPLE WORK EXPERIENCE — replace with your real history.
export const experience = [
  {
    role: 'Senior Software Developer',
    company: 'Tech Solutions Ltd',
    period: '2023 — Present',
    location: 'Remote',
    summary:
      'Lead developer on customer-facing web platforms, owning features end to end from React front-end to ASP.NET Core APIs.',
    highlights: [
      'Built and maintained React dashboards consumed by thousands of daily users.',
      'Designed REST APIs with ASP.NET Core and Entity Framework Core.',
      'Introduced Node.js microservices for notifications and background jobs.',
      'Mentored junior developers through code reviews and pairing sessions.',
    ],
    tech: ['React', 'ASP.NET Core', 'Node.js', 'SQL Server'],
  },
  {
    role: 'Full-Stack Developer',
    company: 'Digital Innovators',
    period: '2020 — 2023',
    location: 'Hybrid',
    summary:
      'Delivered full-stack business applications and automation tooling for clients across multiple industries.',
    highlights: [
      'Developed responsive React front-ends integrated with Node.js and Express APIs.',
      'Automated reporting and data pipelines using Python scripts.',
      'Migrated legacy .NET applications to modern ASP.NET Core.',
      'Collaborated in agile teams, shipping features on weekly release cycles.',
    ],
    tech: ['React', 'Node.js', 'Python', 'ASP.NET'],
  },
  {
    role: 'Software Developer',
    company: 'StartUp Hub',
    period: '2018 — 2020',
    location: 'On-site',
    summary:
      'First engineering hire on several early-stage products, building MVPs quickly and iterating with the founders.',
    highlights: [
      'Built internal tools and customer portals with ASP.NET MVC.',
      'Wrote Python scripts for data collection, cleaning and analysis.',
      'Implemented front-end features in React with reusable component libraries.',
    ],
    tech: ['ASP.NET MVC', 'React', 'Python'],
  },
]
