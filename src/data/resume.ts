export interface Job {
  company: string;
  role: string;
  period: string;
  summary?: string;
  highlights: string[];
  current?: boolean;
}

export const profile = {
  firstName: 'Stefan',
  lastName: 'Hariton',
  title: 'Senior Backend Engineer',
  slogan: "You imagine it, I'll make it work.",
  email: 'hariton.stefan@outlook.com',
  phone: '+373 69 73 86 94',
  github: 'https://github.com/haritonstefan',
  location: 'Chișinău, Moldova',
};

export const about = [
  'Self-driven, both in a team and on my own. I have worked in teams of 2 to 20 people and led small in-company projects and larger tasks.',
  'I grew from junior to senior through the "best practices everywhere" phase, and now I find the middle ground that fits the context, aiming for both quality and efficiency.',
  'I explain technical solutions in plain words to stakeholders and teammates, and I have built projects from the ground up: choosing frameworks, style and approach, through CI/CD pipelines and cloud deployment.',
  'I am most productive in R&D environments, where I can be creative in solving interesting problems and business requirements.',
];

export const skillGroups = [
  { name: 'Backend', items: ['Node.js', 'TypeScript', 'NestJS', 'Express', 'GraphQL', 'Apollo', 'REST', 'gRPC'] },
  { name: 'Cloud & DevOps', items: ['Kubernetes', 'Docker', 'Istio', 'Google Cloud', 'AWS', 'Serverless', 'CI/CD'] },
  { name: 'Data', items: ['MongoDB', 'PostgreSQL', 'Redis', 'RabbitMQ'] },
  { name: 'Craft', items: ['Microservices', 'Testable code', 'Unit testing', 'Linux', 'Unity', 'C#'] },
];

export const languages = [
  { name: 'Romanian', level: 'Native' },
  { name: 'Russian', level: 'Second language' },
  { name: 'English', level: 'Fluent' },
  { name: 'French', level: 'Intermediate' },
];

export const stats = [
  { value: '12+', label: 'years shipping software' },
  { value: '15M', label: 'users load-tested' },
  { value: '−40%', label: 'AWS bill cut' },
  { value: '2×', label: 'faster deploys' },
];

export const certifications = [
  {
    name: 'Architecting with Google Kubernetes Engine',
    url: 'https://coursera.org/share/6048358430b7dc12e1a86ed302ba7d81',
  },
];

/** Newest first, by start date. */
export const experience: Job[] = [
  {
    company: 'Olympic Channel Services',
    role: 'Senior Backend Engineer (Contract)',
    period: 'Jan 2023 - Present',
    current: true,
    summary:
      'Assisting the teams of various projects where needed: improving codebases, monitoring and infrastructure.',
    highlights: [
      'Developed the backend providing Server Driven UI to the Olympics mobile apps.',
      'Implemented response and datasource caching for an Apollo Server application.',
      "Developed a service keeping the user's session state across the mobile app and webviews (Gigya).",
      'Load-tested 3rd-party notification providers to measure delivery percentiles on a pool of 15M users.',
    ],
  },
  {
    company: 'YuLife',
    role: 'Senior Back-end Developer',
    period: 'Jun 2021 - Oct 2021',
    summary: 'Rewarding healthy behaviours for a better life.',
    highlights: [
      'Implemented "item buffs" in the gaming part of the app, altering user rewards based on equipped items.',
      'Helped build a generic insurance product builder, letting the business ship insurance products without code changes. Node.js, TypeScript, GraphQL, MongoDB, PostgreSQL, React Native.',
    ],
  },
  {
    company: 'Riloat',
    role: 'Co-Founder & CTO',
    period: 'May 2021 - Oct 2022',
    summary: 'Main engineer for the mobile game Rumi Defence.',
    highlights: [
      'Refactored the game code so content could scale up seamlessly.',
      'Integrated Unity Analytics and AppsFlyer for player insights.',
      'Cut draw calls by ~60% (~180 to ~70) and disk size by ~40% (~200 MB to ~120 MB).',
      'Developed several internal prototypes.',
    ],
  },
  {
    company: 'Fabacus',
    role: 'Senior Back-end Developer (Contract)',
    period: 'Jul 2020',
    highlights: [
      'Built a scalable image thumbnailing service with queuing and horizontal scaling, on a custom Docker image leveraging sharp.',
    ],
  },
  {
    company: 'HedgeFun(d)',
    role: 'Senior Back-end Engineer',
    period: 'Oct 2019 - Jun 2021',
    highlights: [
      'Built from the ground up the backend of a learning platform for kids: Node.js microservices on Kubernetes under Istio, REST and gRPC, MongoDB, Postgres and RabbitMQ.',
      'Developed features for a gambling platform on Node.js microservices and MongoDB.',
      'Halved service deployment time (12 to 6 minutes) with multi-stage Docker builds, Verdaccio and a deployment wizard script.',
    ],
  },
  {
    company: 'Payever',
    role: 'Full-stack Web Developer',
    period: 'Jan 2019 - Apr 2019',
    highlights: [
      'Developed the eBay product import/export integration, built on a generic synchronisation microservice that eased future integrations. NestJS and Angular 7.',
    ],
  },
  {
    company: 'X Global LLC',
    role: 'Full-stack Web Engineer & Tech Lead',
    period: 'Aug 2017 - Dec 2018',
    highlights: [
      'Took over and stabilised a struggling live project, reduced the AWS bill by ~40% and raised test coverage from 0% to 60%.',
      'Mentored junior developers through pair programming, in-depth code reviews and knowledge sharing.',
      'Managed the AWS infrastructure. Node.js, MySQL, Redis, DynamoDB.',
    ],
  },
  {
    company: 'GoParrot.ai',
    role: 'Full-stack Web Engineer',
    period: 'Mar 2017 - May 2018',
    summary: 'E-commerce platform with chatbot and web interfaces, ~20 Node.js services.',
    highlights: [
      'Proposed and led the restructuring of the backend into API v2.',
      'Moved data aggregation from Node.js code into MongoDB queries.',
      'Implemented the insights module giving restaurant chains revenue and user-flow data.',
      'Built a test automation framework for the Facebook bot, later used for service and integration tests across the platform.',
    ],
  },
  {
    company: 'Freelancer',
    role: 'Full-stack Web Developer',
    period: 'May 2016 - Mar 2017',
    highlights: [
      'Scaffolded a metrics-gathering project: hapi.js REST API, MongoDB, JWT auth, AngularJS frontend.',
      'Scaffolded a distributed user-scenario runner: TypeScript hapi.js API, Angular 2 frontend, Python WebDriver workers.',
    ],
  },
  {
    company: 'PhoenixIT',
    role: 'Full-stack Web Developer',
    period: 'Feb 2016 - May 2016',
    highlights: [
      'Built features on Symfony 2 and AngularJS, split heavy aggregating endpoints into focused REST endpoints, and improved the feature lifecycle to reduce production bugs.',
    ],
  },
  {
    company: 'PyCoding',
    role: 'Full-stack Web Developer',
    period: 'Dec 2014 - Nov 2015',
    highlights: [
      'Implemented course management in an HRM/LMS application (Symfony 2).',
      'Built serverless applications on AWS Lambda, API Gateway and S3 with AngularJS.',
    ],
  },
  {
    company: 'PyCoding',
    role: 'Analyst',
    period: 'Jul 2014 - Nov 2014',
    highlights: [
      'Automated data mining with Python scripts and implemented topic modelling with Gensim.',
    ],
  },
];
