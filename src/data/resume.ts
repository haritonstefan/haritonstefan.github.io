export interface Job {
  company: string;
  role: string;
  years: string;
  summary?: string;
  notes?: string[];
}

export const profile = {
  name: 'Stefan Hariton',
  title: 'Senior Backend Engineer',
  city: 'Chișinău',
  slogan: "You imagine it, I'll make it work.",
  email: 'hello@shtefan.io',
  phone: '+373 69 73 86 94',
  github: 'github.com/haritonstefan',
  linkedin: 'linkedin.com/in/stefanhariton',
};

export const company = {
  name: 'Catto Codes',
  url: 'https://catto.codes',
};

export const description =
  'Experience in building projects from ground-up, starting with choosing frameworks, style, approach, to the configuration of CI/CD pipelines and cloud deployment.';

export const about = [
  'Self driven in both contexts, a team and independent. Had the experience to work in teams from 2 to 20, and the opportunity to lead small in-company projects / bigger tasks. Grew from junior to senior through the „best practices everywhere” phase, and now I’m able to find the middle ground depending on the environment/context, striving to achieve the best quality and efficiency.',
  'Feel comfortable explaining technical solutions in simple phrases to stakeholders or team members. Experience in building projects from ground-up, starting with choosing frameworks, style, approach, to the configuration of CI/CD pipelines and cloud deployment.',
  'I find myself most productive in R&D environments, where I can unleash my creativity in finding interesting solutions to various problems or business requirements.',
];

export const skills =
  'Node.js (express, nestjs), Docker, GraphQL, REST, Google Cloud, AWS, Kubernetes, Heroku, microservice architecture, Istio, serverless applications, unit testing, typescript, testable code, MongoDB, SQL, Linux, Unity, C#.';

export const languages = 'Romanian - native, Russian - second language, English - fluent, French - intermediate.';

export const certification = {
  name: 'Architecting with Google Kubernetes Engine',
  url: 'https://coursera.org/share/6048358430b7dc12e1a86ed302ba7d81',
};

export const jobs: Job[] = [
  {
    company: 'Olympic Channel Services',
    role: 'Senior Backend Engineer, contract',
    years: '2023–now',
    summary:
      'Was assisting the teams of various projects, giving a hand where needed. Improving codebases, monitoring and infrastructure.',
    notes: [
      'Developed the backend providing Server Driven UI to the Olympics Mobile apps.',
      'Implemented caching for an Apollo Server application, both response and datasource.',
      'Developed a service to keep the user’s session state across the mobile app and webviews (Gigya).',
      'Assisted in the choice of a 3rd Party Notifications Provider, by implementing a load test to simulate our use case and understand the Percentiles of notification deliveries on a pool of 15M users.',
    ],
  },
  {
    company: 'Riloat',
    role: 'Co-Founder & CTO',
    years: '2021–22',
    summary:
      'Was the main engineer for Rumi Defence. Refactored the code of the game to be able to scale up the content seamlessly. Integrated Unity Analytics and AppsFlyer to give us more insights into how the game is performing within the player base. Improved the performance of the game, reducing draw calls by ~60% (from ~180 to ~70), and the disk size requirements by ~40% (from ~200MB to ~120MB). Developed a few more internal prototypes.',
  },
  {
    company: 'YuLife',
    role: 'Senior Back-end developer',
    years: '2021',
    summary: 'Rewarding healthy behaviors for a better life.',
    notes: [
      'Implemented “item buffs” in the gaming part of the app, which were altering the user rewards based on the items equipped.',
      'Helped build a generic insurance product builder, which allows the business to create and deploy insurance products to the customer without code changes. Stack: Node.js, TypeScript, GraphQL, MongoDB, PostgreSQL, React Native.',
    ],
  },
  {
    company: 'Fabacus',
    role: 'Senior Back-end developer, contract',
    years: '2020',
    summary:
      'Implemented and integrated into the platform a service for thumb-nailing uploaded images. Built a custom docker image to leverage lovell/sharp for maximum performance of the defined task. It was a scalable service, with queuing and horizontal scaling.',
  },
  {
    company: 'HedgeFun(d)',
    role: 'Senior Back-end engineer',
    years: '2019–21',
    notes: [
      'Building from ground up the back-end of a learning platform for kids, using microservices, written in Node.js, deployed on K8s, under the Istio service mesh, exposing REST APIs and gRPC communication between services, using MongoDB and Postgres as databases and RabbitMQ for asynchronous events across the platform.',
      'Developed features for a gambling platform, built using the microservices architecture, on top of Node.js and MongoDB as the main storage. Proud of improving the CI/CD process by speeding up the deployment time for a service from 12 to 6 minutes, by optimizing the docker images, project dependencies and using multi stage docker builds, integrating verdaccio in the stack (simple npm install from git before that), writing an automation script to assist the full platform deployment process in a wizard like manner.',
    ],
  },
  {
    company: 'Payever',
    role: 'Full-stack Web Developer, short term contract',
    years: '2019',
    summary:
      'Developed the integration with eBay to allow importing/exporting of products in between payever’s platform and eBay. Proud of implementing a generic synchronization micro-service which enabled other similar future integrations (not necessarily product related) easier to implement. The microservices were written in Node.js using nestjs, and the front-end, implemented using Angular 7.',
  },
  {
    company: 'X Global LLC',
    role: 'Full-stack Web Engineer & Tech Lead (part time until May 2018)',
    years: '2017–18',
    notes: [
      'Took over a live project which was not doing well and made it more stable. I led the team while developing new features and making the old ones more scalable and less resource hungry (reduced the AWS bill by ~40%), all this while increasing the coverage with tests from 0% to 60%.',
      'Had the experience of mentoring junior developers onto their development path, and increasing their skills using pair programming, in depth code reviews and knowledge sharing.',
      'Along my duties as a developer and team-lead/mentor I was also managing the AWS infrastructure. Worked with Node.js, MySQL, Redis, DynamoDB.',
    ],
  },
  {
    company: 'GoParrot.ai',
    role: 'Full-stack Web Engineer',
    years: '2017–18',
    summary:
      'Implementing an e-commerce platform with chatbot and web interfaces, its various workflows and scenarios, in a service oriented architecture, divided into ~20 web services on Node.js.',
    notes: [
      'Proposed a new structure of the backend codebase and implemented the second version of the APIs and was the head of the process while upgrading the platform. During this process the platform was restructured and optimized, keeping the logic divided into specific services, complying to the single responsibility principle.',
      'Moved data aggregation from Node.js code into Mongo queries, which improved the speed of those aggregations.',
      'Proud of implementing the insights part of the application which enabled customers (restaurant chains) to have more information about the revenue and user flow through the food ordering service.',
      'Implemented a testing automation framework for the Facebook bot, which later evolved into a testing framework used for service and integration level tests across the platform.',
      'Mentored juniors and developers with other backgrounds into the world of MEAN.',
    ],
  },
];

export const earlierJobs: Job[] = [
  {
    company: 'Freelancer',
    role: 'Full-stack Web Developer',
    years: '2016–17',
    summary: 'Various projects and consultant experience.',
  },
  {
    company: 'PhoenixIT',
    role: 'Full-stack Web Developer',
    years: '2016',
    summary: 'Implemented features on both, backend and frontend (Symfony 2, AngularJS).',
  },
  {
    company: 'PyCoding',
    role: 'Analyst, then Full-stack Web Developer',
    years: '2014–15',
    summary:
      'Covered basic concepts of NLP and implemented Topic Modeling using Gensim, which enabled the business to aggregate the patterns and the keywords of successful articles.',
  },
];
