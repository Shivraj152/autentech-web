import { Project } from './types';

export const projects: Project[] = [
  {
    id: 'raynu-lab-digital-marketing',
    title: 'RaYnu Analytical & Research Lab LLP — Digital Marketing',
    summary:
      'Managing digital marketing for RaYnu Analytical & Research Lab LLP: strengthening search & Google visibility, B2B inquiry campaigns, social media brand presence, and direct lead routing.',
    department: 'strategy-growth',
    category: 'Digital Marketing',
    kind: 'client',
    clientName: 'RaYnu Analytical & Research Lab LLP',
    logoSrc: '/assets/clients/raynu-lab.png',
    badgeLabel: 'Client Work · Active',
    permissionConfirmed: true,
    sampleMetrics: [{ label: 'Status', value: 'Active Client' }],
    stack: ['Digital Marketing', 'Google & Local SEO', 'Meta Campaigns', 'Brand Creatives'],
    approved: true,
    demo: {
      device: 'laptop',
      screen: 'crm',
      steps: [
        { at: 500, kind: 'bubble-in', text: 'B2B Testing Enquiry: Quality & Analytical Services', target: 'lead-card' },
        { at: 1700, kind: 'chip', text: 'Source: RaYnu Lab SEO & Digital Campaign', target: 'counselor-chip' },
        { at: 3000, kind: 'type', text: 'Sharing lab capabilities & WhatsApp follow-up...', target: 'action-log' },
        { at: 4300, kind: 'toast', text: 'Enquiry Connected to RaYnu Lab Team', target: 'status-badge' },
      ],
    },
  },
  {
    id: 'ai-sales-assistant',
    title: 'Autonomous AI Sales & Support Agent',
    summary:
      'RAG-powered multi-channel AI agent that qualifies leads, answers complex product questions, and books meetings on WhatsApp and web 24/7.',
    department: 'ai-automation',
    category: 'AI Projects',
    kind: 'concept',
    sampleMetrics: [{ label: 'Concept Architecture', value: 'RAG + CRM Sync' }],
    stack: ['OpenAI', 'LangChain', 'Vector DB', 'WhatsApp API', 'Next.js'],
    approved: true,
    demo: {
      device: 'phone',
      screen: 'chat',
      steps: [
        { at: 500, kind: 'bubble-out', text: 'Do you integrate with custom ERP & CRM?' },
        { at: 1600, kind: 'bubble-in', text: 'Yes! We connect via REST/GraphQL webhooks in under 48h. Want a quick demo?' },
        { at: 3000, kind: 'bubble-out', text: 'Yes, book me for Thursday 3 PM.' },
        { at: 4300, kind: 'bubble-in', text: 'Confirmed! Calendar invite & architecture brief sent.' },
      ],
    },
  },
  {
    id: 'clinic-lead-system',
    title: 'Enterprise SaaS & Patient Booking Suite',
    summary:
      'Full-stack SaaS web application with real-time slot scheduling, automated SMS/WhatsApp reminders, and unified analytics.',
    department: 'software-engineering',
    category: 'Software Development',
    kind: 'concept',
    sampleMetrics: [{ label: 'System Spec', value: 'Full-Stack Web' }],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Node.js', 'PostgreSQL'],
    approved: true,
    demo: {
      device: 'laptop',
      screen: 'dashboard',
      steps: [
        { at: 500, kind: 'type', text: 'Select Specialist: AI Architecture', target: 'doctor-select' },
        { at: 1500, kind: 'select', text: 'Tomorrow, 10:30 AM', target: 'slot-select' },
        { at: 2800, kind: 'chip', text: 'Slot Reserved', target: 'status-chip' },
        { at: 4200, kind: 'toast', text: 'Instant Confirmation Sent via WhatsApp', target: 'notification' },
      ],
    },
  },
  {
    id: 'coaching-funnel',
    title: 'Omnichannel Meta & Google Ads Funnel',
    summary:
      'High-converting paid acquisition engine combining targeted Meta Ads, Google Search capture, and automated CRM lead nurturing.',
    department: 'strategy-growth',
    category: 'Digital Marketing',
    kind: 'concept',
    sampleMetrics: [{ label: 'Campaign Scope', value: 'Concept Funnel' }],
    stack: ['Meta Ads', 'Google Ads', 'Technical SEO', 'HubSpot CRM'],
    approved: true,
    demo: {
      device: 'laptop',
      screen: 'crm',
      steps: [
        { at: 600, kind: 'bubble-in', text: 'Qualified Lead Captured: Meta Lead Form', target: 'lead-card' },
        { at: 1800, kind: 'chip', text: 'Lead Score: 94/100', target: 'counselor-chip' },
        { at: 3200, kind: 'type', text: 'Dispatching automated onboarding deck...', target: 'action-log' },
        { at: 4500, kind: 'toast', text: 'Discovery Call Booked Automatically', target: 'status-badge' },
      ],
    },
  },
  {
    id: 'omnichannel-media-engine',
    title: '4K Brand Film & Viral Reels Engine',
    summary:
      'End-to-end commercial video production, DaVinci Resolve color grading, motion graphics, and 9:16 short-form reel editing.',
    department: 'creative-media',
    category: 'Video Production',
    kind: 'concept',
    sampleMetrics: [{ label: 'Output Format', value: '4K & 9:16 Reels' }],
    stack: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', '4K Cinema'],
    approved: true,
    demo: {
      device: 'phone',
      screen: 'funnel',
      steps: [
        { at: 500, kind: 'bubble-out', text: '60s Brand Film & Hook Storyboard Approved' },
        { at: 1800, kind: 'chip', text: '4K ProRes Color Graded', target: 'status-chip' },
        { at: 3100, kind: 'bubble-in', text: '9:16 Reels Cuts + Sound Design Mastered' },
        { at: 4500, kind: 'toast', text: 'Master Package Ready for Publish', target: 'notification' },
      ],
    },
  },
  {
    id: 'social-brand-system',
    title: 'High-CTR Social Media & Thumbnail System',
    summary:
      'Cohesive Instagram carousels, story templates, LinkedIn authority decks, and YouTube thumbnail systems designed for clarity.',
    department: 'creative-media',
    category: 'Social Media Design',
    kind: 'concept',
    sampleMetrics: [{ label: 'Deliverables', value: 'Multi-Platform' }],
    stack: ['Photoshop', 'Illustrator', 'Figma', 'Canva Pro'],
    approved: true,
    demo: {
      device: 'laptop',
      screen: 'analytics',
      steps: [
        { at: 500, kind: 'bubble-out', text: 'Comparing Thumbnail Variant A & B' },
        { at: 1700, kind: 'bubble-in', text: 'Headline hierarchy tuned for small mobile screens' },
        { at: 3200, kind: 'bubble-out', text: 'Carousel 4:5 grid templates finalized' },
        { at: 4600, kind: 'bubble-in', text: 'Brand Kit Exported Across 5 Platforms' },
      ],
    },
  },
  {
    id: 'real-estate-whatsapp',
    title: 'AI Workflow & Property Automation',
    summary:
      'Automated property matching, instant brochure delivery, and calendar sync for high-volume real estate teams.',
    department: 'ai-automation',
    category: 'AI Projects',
    kind: 'concept',
    sampleMetrics: [{ label: 'Response Time', value: '< 2 Seconds' }],
    stack: ['Python', 'FastAPI', 'OpenAI', 'Vector Databases'],
    approved: true,
    demo: {
      device: 'phone',
      screen: 'chat',
      steps: [
        { at: 600, kind: 'bubble-out', text: 'Looking for a 3BHK near tech corridor' },
        { at: 1800, kind: 'bubble-in', text: 'Matched 3 verified units. Sending interactive floorplans...' },
        { at: 3000, kind: 'bubble-out', text: 'Book Saturday 4 PM tour.' },
        { at: 4400, kind: 'bubble-in', text: 'Site visit confirmed! Agent & calendar synced.' },
      ],
    },
  },
];

export function getVisibleProjects(): Project[] {
  return projects.filter((p) => {
    if (!p.approved) return false;
    if (p.kind === 'concept') return true;
    if (p.kind === 'client') {
      return Boolean(p.permissionConfirmed && p.clientName);
    }
    return false;
  });
}
