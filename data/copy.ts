export const copy = {
  hero: {
    label: 'AI, Software, Marketing & Creative Media Agency',
    h1: 'Practical Software, AI Systems & Creative Media',
    subtext:
      'We design and ship dependable software, custom AI automation, targeted growth campaigns, and studio-grade video content built around measurable business goals.',
    ctaPrimary: 'Start Your Project',
    ctaSecondary: 'View Portfolio',
    stats: [] as { value: string; caption: string }[],
    scrollCue: 'Scroll to explore',
  },

  picker: {
    heading: 'What do you need help with?',
    sub: "Pick one and we'll show you how we'd solve it.",
    tiles: [
      { text: 'I need a website or app', scene: 'software-engineering' },
      { text: 'I want to use AI in my business', scene: 'ai-automation' },
      { text: 'I need videos, reels and social content', scene: 'creative-media' },
      { text: 'My systems are slow or keep breaking', scene: 'cloud-operations' },
      { text: 'I want to understand my data', scene: 'data-analytics' },
      { text: 'I need more customers', scene: 'strategy-growth' },
    ],
  },

  process: {
    heading: 'Our Proven Process',
    sub: 'Seven transparent phases from initial discovery to sustained exponential growth.',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        desc: 'Deep-dive into your business model, audience psychology, bottlenecks, and technical or creative goals.',
      },
      {
        number: '02',
        title: 'Planning',
        desc: 'Clear system architecture, content roadmaps, milestones, and transparent deliverables with zero guesswork.',
      },
      {
        number: '03',
        title: 'Design',
        desc: 'Apple-caliber UI/UX prototypes, brand visual systems, and storyboards crafted for clarity and conversion.',
      },
      {
        number: '04',
        title: 'Development',
        desc: 'Clean, modular engineering, AI agent orchestration, or 4K studio production and motion post-processing.',
      },
      {
        number: '05',
        title: 'Testing',
        desc: 'Rigorous QA automation, cross-device checks, performance profiling, and creative retention reviews.',
      },
      {
        number: '06',
        title: 'Launch',
        desc: 'Seamless zero-downtime deployment, ad campaign activation, or multi-platform content rollout.',
      },
      {
        number: '07',
        title: 'Growth',
        desc: 'Continuous telemetry, conversion optimization, algorithmic iteration, and monthly ROI reporting.',
      },
    ],
  },

  scopeCheck: {
    heading: 'Scope your project in 3 steps',
    sub: 'No prices, no pressure. Just a starting point.',
    q1: 'What do you need?',
    q2: 'How big is the project?',
    q3: 'When do you want to start?',
    resultHeading: "Here's how we'd approach it",
    starters: {
      'ai-automation':
        "We'd start by finding the repetitive tasks in your business that AI or automation can take over first.",
      'software-engineering':
        "We'd start by mapping what your users need to do, then plan the simplest version worth building.",
      'cloud-operations':
        "We'd start by reviewing how your systems run today, where they're slow and where they're at risk.",
      'data-analytics':
        "We'd start by finding where your data lives and what decisions you want it to help you make.",
      'strategy-growth':
        "We'd start by looking at your goals, your customers and where technology is holding you back.",
      'creative-media':
        "We'd start by defining your brand story, platform formats and creating high-impact visual media that turns viewers into clients.",
      'not-sure':
        "We'd start with a free conversation to understand your business and point you to the right team.",
    },
    scopes: {
      starter:
        "For a new or small project, we'd suggest a focused first version you can launch quickly and improve over time.",
      growing:
        "For a growing business, we'd suggest a phased plan: fix the biggest bottleneck first, then build on it.",
      established:
        "For a larger or more complex setup, we'd suggest a discovery phase before building, so the plan fits your existing systems.",
    },
    timelines: {
      asap: "Since you're moving fast, we'll prioritise a short first phase.",
      '1-3-months': 'A one to three month window gives us room to plan and build properly.',
      '3-6-months': 'A three to six month window gives us room to plan and build properly.',
      exploring: "No rush is fine. We'll help you choose the right order of steps.",
    },
    disclaimer: 'This is a starting point, not a price or a promise. Send your scope on WhatsApp or Gmail for a detailed reply.',
    cta: 'Send via WhatsApp',
  },

  work: {
    heading: 'Concept projects',
    sub: 'Examples of systems we can build for businesses like yours. These are concepts, not past client work.',
    badge: 'Concept Project · sample data',
    footnote:
      'Sample targets show what a system like this aims for. They are not results from real clients.',
    replay: 'Replay demo',
  },

  proof: {
    heading: 'Numbers. No spin.',
    sub: 'Only figures we can source. Where we have none yet, we say so.',
    commitments: [
      { value: '2', caption: 'founders on every project' }, // CONFIRM before launch
      { value: '5', caption: 'departments, one plan' }, // CONFIRM before launch
      { value: '1', caption: 'working day to reply to every enquiry' }, // CONFIRM before launch
    ],
    honestNote:
      "We're early, so these are promises, not results. Real results will go here as clients have them.",
    clientsLabel: "Teams we've worked with",
    caseStudyLink: 'Read the story',
  },

  testimonials: {
    heading: 'Client feedback',
    emptyState: {
      title: 'Be our first success story.',
      body: "We're taking on our first pilot projects. Message us on WhatsApp or Gmail and let's see if we're a fit.", // CONFIRM before launch
      button: 'Chat on WhatsApp',
    },
  },

  faq: {
    heading: 'Questions people ask',
    items: [
      {
        question: 'How much does it cost?',
        answer:
          "It depends on what you need. We don't use fixed price lists because every business is different. Tell us your goal on a free call and we'll send a clear written quote that shows what's included, so there are no surprises.",
      },
      {
        question: 'How long does a project take?',
        answer:
          'A simple website is much quicker than a custom app or an AI system. Your proposal will include a timeline in weeks, and we’ll update you regularly while we build.',
      },
      {
        question: 'Do you support us after launch?',
        answer:
          'Yes. We offer monthly support plans that cover updates, monitoring and fixes. You can also take over everything yourself, and we’ll hand over clear documentation.', // CONFIRM before launch
      },
      {
        question: 'Who owns the code?',
        answer:
          'You do. Once a project is paid for, the code, designs and accounts belong to you. We’ll confirm this in writing in your proposal.', // CONFIRM before launch
      },
      {
        question: 'Can you work with clients outside India?',
        answer:
          'Yes. We’re remote-first and work with clients across India and around the world, using video calls, chat and shared project boards.',
      },
      {
        question: 'Is my data safe?',
        answer:
          'We follow standard security practices: access controls, backups and encrypted connections, and we only collect what a project needs. We’ll sign an NDA if you ask. We do not claim formal certifications.', // CONFIRM before launch
      },
    ],
  },

  whatWeDontDo: {
    heading: 'What we don’t do',
    sub: 'So you know up front if we’re the right fit.', // CONFIRM before launch
    items: [
      "We don't sell or repair hardware. We work on software, cloud and digital systems.",
      "We don't provide on-site IT. All our work is done remotely.",
      "We don't offer 24/7 phone support. We help by email, chat and booked calls, during our working hours.",
    ],
  },

  finalCta: {
    heading: 'Ready to Build Your Next System or Campaign?',
    sub: 'Reach us directly on WhatsApp or Gmail for custom AI automation, full-stack software, digital marketing, or video production.',
    primary: 'Chat on WhatsApp',
    secondary: 'Email via Gmail',
  },

  cta: {
    primary: 'Chat on WhatsApp',
    short: 'WhatsApp Us',
    secondary: 'Email via Gmail',
    scopeCheckResult: 'Send via WhatsApp',
    department: 'Chat on WhatsApp',
  },

  form: {
    intro: 'Tell us a little about your project. It takes about two minutes.',
    budgetHelper: 'This helps us suggest the right approach. It’s not a quote.',
    consent: 'I agree to be contacted about my enquiry. See our Privacy Policy.',
    success: 'Thanks, {name}. We’ve got your details. Pick a time on the calendar, or we’ll reply by email.',
    error:
      'Something went wrong on our side and your message was not sent. Your answers are still here. Try again, or reach us directly by email or WhatsApp.',
  },

  install: {
    title: 'Keep AutenTech one tap away',
    body: 'Add the site to your home screen. It opens like an app and still works on a weak connection.', // CONFIRM before launch
    iosBody: 'Tap the Share icon, then Add to Home Screen.',
    add: 'Add to home screen',
    dismiss: 'Not now',
    updateToast: 'Updated. Reload for the latest version.',
    reload: 'Reload',
  },

  offline: {
    h1: 'You’re offline.',
    body: 'Check your connection and try again. You can still reach us:',
    retry: 'Try again',
    formNotice:
      'You’re offline, so your message hasn’t been sent. Your answers are still here. Send it when you’re back online, or call or email us.',
  },

  notFound: {
    h1: 'This page took a wrong turn.',
    sub: 'Let’s get you back on track.',
    home: 'Go home',
    book: 'Chat on WhatsApp',
  },

  meta: {
    title: 'AutenTech | AI, Software Development, Digital Marketing & Creative Media Agency',
    description:
      'Build & Trust Technology. AutenTech specializes in AI Solutions, Software Development, Digital Marketing, Creative Media Production, Video Editing, and Content Creation.',
  },

  chat: {
    greeting:
      "Hi, I'm AutenTech's AI assistant. Ask me what we build or which service fits you. For quotes or project kickoffs, message us on WhatsApp or Gmail.",
    placeholder: 'Ask a question',
    starters: [
      'What do you build?',
      'Which service fits me?',
      'How do I contact you?',
      "What don't you do?",
    ],
    notKnown: "I don't have that detail. The quickest way to get a real answer is messaging us on WhatsApp or Gmail.",
    error: "The assistant isn't answering right now. You can reach us directly on WhatsApp or Gmail below.",
    footnote: 'AI can make mistakes. Contact us directly on WhatsApp or Gmail.',
  },

  pages: {
    about: {
      title: 'Building Intelligent Software & Content That Converts',
      intro:
        'AutenTech is a full-service digital agency specializing in AI Solutions, Software Development, Digital Marketing, Creative Media Production, Video Editing, Branding, and Content Creation — serving ambitious clients across India and worldwide.',
      principles: [
        {
          title: 'Engineering Excellence.',
          desc: 'Clean, scalable codebases built with Next.js, TypeScript, Python, and modern AI infrastructure.',
        },
        {
          title: 'Creative Storytelling.',
          desc: 'Studio-grade 4K video production, crisp 9:16 Reels, and thoughtful brand design.',
        },
        {
          title: 'Measured Growth.',
          desc: 'Every system and campaign is tied directly to customer acquisition, retention, and ROI.',
        },
      ],
      toolsTitle: 'Technology & Creative Stack',
      tools: [
        'React',
        'Next.js',
        'Tailwind',
        'TypeScript',
        'Node.js',
        'Python',
        'OpenAI',
        'LangChain',
        'Premiere Pro',
        'After Effects',
        'Photoshop',
        'Illustrator',
      ],
    },
  },
};
