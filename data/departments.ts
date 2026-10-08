import { Department } from './types';

export const departments: Record<string, Department> = {
  'ai-automation': {
    slug: 'ai-automation',
    title: 'AI & Automation',
    headline: 'Put AI to work in your business.',
    tagline: 'Chatbots, automation and custom AI that save you time.',
    icon: 'Bot',
    services: [
      { name: 'Custom AI models', description: 'AI trained or tuned for your business problem.' },
      { name: 'LLM integration', description: 'Add chat-based AI to your own tools.' },
      { name: 'AI chatbots', description: 'Answer customers on your website and WhatsApp, day and night.' },
      { name: 'NLP pipelines', description: 'Turn emails, documents and chats into usable data.' },
      { name: 'RPA bots', description: 'Software robots that handle repetitive tasks.' },
      { name: 'WhatsApp lead automation', description: 'Reply to enquiries and follow up automatically.' },
    ],
    intro:
      "Many businesses lose hours every week to messages, forms and follow-ups that a computer could handle. We find those tasks, then build the chatbot, workflow or AI tool that takes them off your team's plate. You decide what gets automated, and a person can always step in.",
    whoItsFor: [
      'Owners who answer the same customer questions every day',
      'Teams that copy data between tools by hand',
      "Businesses that want to try AI but don't know where to start",
    ],
    faq: [
      {
        id: 'ai-replace-team',
        question: 'Will AI replace my team?',
        answer:
          'No. We aim to remove repetitive work so your team can spend time on what needs a person, and every automation can hand over to a human.', // CONFIRM before launch
      },
      {
        id: 'ai-own-data',
        question: 'Do I need my own data to use AI?',
        answer:
          "Not always. Many useful tools work with information you already have, such as your website, documents or past messages. On the free call we'll tell you what would be needed.",
      },
    ],
    related: [
      {
        slug: 'software-engineering',
        reason: 'Need the website, app or system your automation plugs into?', // CONFIRM before launch
      },
      {
        slug: 'data-analytics',
        reason: 'Want your data cleaned up and in one place first?', // CONFIRM before launch
      },
    ],
  },
  'software-engineering': {
    slug: 'software-engineering',
    title: 'Software Engineering',
    headline: 'Software built around how you work.',
    tagline: 'Websites, apps and business systems, built properly.',
    icon: 'Code2',
    services: [
      { name: 'Web apps', description: 'Fast, secure websites and web platforms.' },
      { name: 'Mobile apps', description: 'iOS and Android apps your customers will use.' },
      { name: 'E-commerce', description: 'Online stores that are easy to run and easy to buy from.' },
      { name: 'ERP and CRM systems', description: 'Manage customers, stock and operations in one place.' },
      { name: 'UI/UX design', description: 'Clear, friendly screens people understand at a glance.' },
      { name: 'Web3', description: 'Blockchain features, when your project truly needs them.' },
      { name: 'Testing and QA', description: 'Automated checks that catch problems before launch.' },
      { name: 'Maintenance', description: 'Updates, fixes and improvements after launch.' },
    ],
    intro:
      'A website or app should make your work easier, not add to it. We start with what your users need to do, build the simplest version that does it well, and keep improving it after launch.',
    whoItsFor: [
      'Businesses launching a first website, store or app',
      'Teams outgrowing spreadsheets or old software',
      'Owners who want one place to manage customers and orders',
    ],
    faq: [
      {
        id: 'se-improve-existing',
        question: 'Can you improve a website or app we already have?',
        answer:
          'Yes. We can review what you have and tell you honestly whether to fix it or rebuild it.',
      },
      {
        id: 'se-update-myself',
        question: 'Will I be able to update the site myself?',
        answer:
          "Where it makes sense, yes. We'll set up simple ways for your team to edit content and show you how.",
      },
    ],
    related: [
      {
        slug: 'cloud-operations',
        reason: 'Want it hosted, monitored and kept running?', // CONFIRM before launch
      },
      {
        slug: 'ai-automation',
        reason: 'Want to add a chatbot or automation to it?', // CONFIRM before launch
      },
    ],
  },
  'cloud-operations': {
    slug: 'cloud-operations',
    title: 'Cloud & Operations',
    headline: 'Reliable systems that stay up.',
    tagline: 'Cloud setup, DevOps and IT support you can count on.',
    icon: 'Cloud',
    services: [
      { name: 'Cloud setup', description: 'AWS, Azure or Google Cloud, set up the right way.' },
      { name: 'DevOps and CI/CD', description: 'Ship updates faster, with fewer mistakes.' },
      { name: 'Monitoring', description: 'Know about problems before your customers do.' },
      { name: 'Cybersecurity basics', description: 'Sensible protection for your systems and data.' },
      { name: 'Managed IT support', description: 'Someone to call when something breaks.' },
    ],
    intro:
      'When systems are slow or go down, your customers notice first. We set up your cloud properly, make updates safer and add monitoring so problems are caught early. If something breaks, you know who to call.',
    whoItsFor: [
      'Businesses whose website or app goes down or runs slowly',
      'Teams with no dedicated IT person',
      'Owners who worry about backups and who has access to their systems',
    ],
    faq: [
      {
        id: 'cloud-providers',
        question: 'Which cloud provider do you use?',
        answer:
          "We work with AWS, Azure and Google Cloud, and we'll recommend the one that fits your project.",
      },
      {
        id: 'cloud-existing-setup',
        question: 'Can you take over our existing setup?',
        answer:
          'Usually, yes. We start with a review of how things run today and share what we find before changing anything.',
      },
    ],
    related: [
      {
        slug: 'software-engineering',
        reason: 'Need something new built on top of your setup?', // CONFIRM before launch
      },
      {
        slug: 'data-analytics',
        reason: 'Want your key numbers in one dashboard?', // CONFIRM before launch
      },
    ],
  },
  'data-analytics': {
    slug: 'data-analytics',
    title: 'Data & Analytics',
    headline: 'Turn your data into decisions.',
    tagline: 'Pipelines, dashboards and predictions in one clear view.',
    icon: 'BarChart3',
    services: [
      { name: 'Data pipelines', description: 'Collect and clean data from all your tools.' },
      { name: 'Dashboards', description: 'See your key numbers live, in one place.' },
      { name: 'Predictive models', description: 'Forecast demand, sales or churn with machine learning.' },
      { name: 'BI reporting', description: 'Regular reports your team will actually read.' },
    ],
    intro:
      'Your tools already hold the answers to many business questions. We bring that data together, clean it up and show it in dashboards and reports your team will actually use. If it helps, we can also build simple forecasts.',
    whoItsFor: [
      'Businesses with data spread across many tools',
      'Owners who want their key numbers in one place',
      'Teams that need regular, reliable reports',
    ],
    faq: [
      {
        id: 'data-how-much',
        question: 'How much data do we need?',
        answer:
          "Less than most people think. A useful dashboard can start with the data you already collect, and we'll tell you if something is missing.",
      },
      {
        id: 'data-predictive-ml',
        question: 'Is predictive machine learning right for us?',
        answer: 'Sometimes. If simple reports will do the job first, we’ll say so.',
      },
    ],
    related: [
      {
        slug: 'ai-automation',
        reason: 'Ready to automate what your data shows?', // CONFIRM before launch
      },
      {
        slug: 'strategy-growth',
        reason: 'Want help deciding what to do with the numbers?', // CONFIRM before launch
      },
    ],
  },
  'strategy-growth': {
    slug: 'strategy-growth',
    title: 'Strategy & Growth',
    headline: 'A clear plan, then more customers.',
    tagline: 'Technology advice and AI-driven marketing that grows your business.',
    icon: 'TrendingUp',
    services: [
      { name: 'Virtual CTO', description: 'Senior technology guidance without a full-time hire.' },
      { name: 'Security and compliance readiness', description: 'Prepare for audits and customer questions.' },
      { name: 'AI strategy', description: 'Find where AI will pay off, and where it won’t.' },
      { name: 'SEO', description: 'Get found on Google by people ready to buy.' },
      { name: 'Google and Meta Ads', description: 'Paid campaigns tracked to real enquiries.' },
      { name: 'Social media and content', description: 'Consistent content that builds trust.' },
    ],
    intro:
      'Sometimes the next step is a clear plan, not more software. We help you decide what to build and what to skip, and how to get found by customers, with technology advice and marketing that is tracked to real enquiries.',
    whoItsFor: [
      'Founders without a technical co-founder',
      'Businesses preparing for audits or customer security questions',
      'Owners who want more customers from search and ads',
    ],
    faq: [
      {
        id: 'strategy-virtual-cto',
        question: 'What does a Virtual CTO do?',
        answer:
          'A Virtual CTO gives you senior technology guidance without a full-time hire: choosing tools, reviewing plans and helping you make technical decisions.',
      },
      {
        id: 'strategy-guarantee',
        question: 'Can you guarantee search rankings or sales?',
        answer:
          'No, and nobody honestly can. We can improve your site, ads and content, and show you what’s working in your monthly report.',
      },
    ],
    related: [
      {
        slug: 'ai-automation',
        reason: 'Want to find where AI will pay off?', // CONFIRM before launch
      },
      {
        slug: 'software-engineering',
        reason: 'Ready to build the plan?', // CONFIRM before launch
      },
    ],
  },
};

export const departmentList = Object.values(departments);
