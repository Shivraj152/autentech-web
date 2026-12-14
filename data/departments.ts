import { Department } from './types';

export const departments: Record<string, Department> = {
  'ai-automation': {
    slug: 'ai-automation',
    title: 'AI Solutions',
    headline: 'Intelligent automation, autonomous agents, and custom AI systems.',
    tagline: 'AI Automation, AI Chatbots, AI Agents, and Business Automation.',
    icon: 'Bot',
    services: [
      { name: 'AI Automation', description: 'End-to-end automated workflows that eliminate repetitive operational bottlenecks.' },
      { name: 'AI Chatbots', description: '24/7 conversational AI on your website and WhatsApp trained on your knowledge base.' },
      { name: 'AI Agents', description: 'Autonomous multi-step agents that research, qualify leads, and execute tasks.' },
      { name: 'AI Integrations', description: 'Connect OpenAI, LangChain, and vector databases directly into your existing stack.' },
      { name: 'Business Automation', description: 'Smart CRM routing, document parsing, and automated follow-up pipelines.' },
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
    title: 'Software Development',
    headline: 'High-performance digital products engineered for scale.',
    tagline: 'Websites, Web Apps, Mobile Apps, SaaS Applications, and E-commerce Systems.',
    icon: 'Code2',
    services: [
      { name: 'Websites', description: 'Ultra-fast, SEO-engineered marketing websites built with Next.js and React.' },
      { name: 'Web Apps', description: 'Interactive, scalable web platforms with enterprise-grade UI/UX.' },
      { name: 'Mobile Apps', description: 'Cross-platform iOS and Android experiences built for speed and retention.' },
      { name: 'SaaS Applications', description: 'Multi-tenant cloud software with authentication, billing, and live dashboards.' },
      { name: 'E-commerce Systems', description: 'High-converting online storefronts with seamless checkout and inventory sync.' },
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
    title: 'Digital Marketing',
    headline: 'Data-backed acquisition that turns attention into revenue.',
    tagline: 'SEO, Meta Ads, Google Ads, Lead Generation, and Social Media Marketing.',
    icon: 'TrendingUp',
    services: [
      { name: 'SEO', description: 'Technical and content SEO that ranks your brand at the top of search.' },
      { name: 'Meta Ads', description: 'Targeted Instagram & Facebook ad campaigns paired with clean direct-response creative.' },
      { name: 'Google Ads', description: 'High-intent search and display campaigns tracked directly to qualified leads.' },
      { name: 'Lead Generation', description: 'Full-funnel landing pages, lead magnets, and automated CRM nurturing.' },
      { name: 'Social Media Marketing', description: 'Consistent multi-platform distribution that builds authority and trust.' },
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
      {
        slug: 'creative-media',
        reason: 'Need high-converting video and social creative for your growth?',
      },
    ],
  },
  'creative-media': {
    slug: 'creative-media',
    title: 'Creative Media & Video Production',
    headline: 'Transform Ideas Into Engaging Visual Experiences',
    tagline: 'Social media creatives, cinematic reels and full-scale video production that drives results.',
    icon: 'Film',
    services: [
      { name: 'Video Production', description: 'Promotional videos, brand films, corporate profiles, product showcases, and event highlights.' },
      { name: 'Video Editing', description: 'YouTube long-form, podcast post-production, cinematic pacing, color grading, and sound design.' },
      { name: 'Reel Editing', description: 'High-retention 9:16 vertical cuts engineered for Instagram Reels, TikTok, and YouTube Shorts.' },
      { name: 'Motion Graphics', description: 'Kinetic typography, 2D/3D explainer overlays, UI animations, and dynamic transitions.' },
      { name: 'Social Media Design', description: 'Instagram posts, swipeable carousels, stories, Facebook posts, and LinkedIn brand decks.' },
      { name: 'Thumbnail Design', description: 'Click-optimized YouTube thumbnails and ad creatives engineered for maximum CTR.' },
      { name: 'Branding Content', description: 'Cohesive visual branding assets, banners, promotional graphics, and creative direction.' },
    ],
    intro:
      'At AutenTech, we create high-quality visual content that helps businesses build stronger brands, attract more customers, and stand out in the digital world. From social media creatives and professional reels to complete video production and branding content, we deliver engaging media solutions that drive results.',
    whoItsFor: [
      'Brands looking to scale organic reach through high-retention Reels & YouTube Shorts',
      'Businesses needing high-end corporate, brand, or product showcase videos',
      'Companies wanting platform-optimized social media content and ad creatives',
    ],
    faq: [
      {
        id: 'media-platforms',
        question: 'What video formats and platforms do you create for?',
        answer:
          'We produce vertical short-form (Instagram Reels, TikTok, YouTube Shorts in 9:16), long-form horizontal (YouTube, Brand Films, Website Hero Videos in 16:9), and square feed formats. Every asset is platform-engineered for peak algorithmic retention and CTR.',
      },
      {
        id: 'media-raw-footage',
        question: 'Can you handle editing if we already have raw footage?',
        answer:
          'Yes. We offer complete post-production: pacing optimization, color grading, motion graphics, sound design, SFX, and custom subtitles to turn your raw clips into polished, high-performing content.',
      },
      {
        id: 'media-turnaround',
        question: 'What is your typical turnaround time?',
        answer:
          'For ongoing short-form reels and social creatives, turnaround is typically 24 to 48 hours. Full-scale on-location shoots and brand films depend on scope and are mapped out transparently in your production calendar.',
      },
    ],
    related: [
      {
        slug: 'strategy-growth',
        reason: 'Want paid ads and distribution strategy for your videos?',
      },
      {
        slug: 'software-engineering',
        reason: 'Need a high-converting website or landing page for your brand?',
      },
    ],
  },
};

export const departmentList = Object.values(departments);

export const primaryServicePillars = [
  departments['ai-automation'],
  departments['software-engineering'],
  departments['strategy-growth'],
  departments['creative-media'],
];
