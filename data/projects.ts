import { Project } from './types';

export const projects: Project[] = [
  {
    id: 'clinic-lead-system',
    title: 'Clinic Appointment and Lead System',
    summary: 'Patients book online, get reminders, and enquiries land in one inbox.',
    department: 'software-engineering',
    kind: 'concept',
    sampleMetrics: [{ label: 'Sample Target', value: 'Fewer missed calls' }],
    stack: ['Next.js', 'PostgreSQL', 'Twilio API', 'Tailwind CSS'],
    approved: true,
    demo: {
      device: 'phone',
      screen: 'booking',
      steps: [
        { at: 500, kind: 'type', text: 'Select Doctor: Cardiology', target: 'doctor-select' },
        { at: 1500, kind: 'select', text: 'Tomorrow, 10:30 AM', target: 'slot-select' },
        { at: 2800, kind: 'chip', text: 'Slot Reserved', target: 'status-chip' },
        { at: 4200, kind: 'toast', text: 'SMS Confirmation Sent to Patient', target: 'notification' },
      ],
    },
  },
  {
    id: 'coaching-funnel',
    title: 'Coaching Centre Admission Funnel',
    summary: 'From ad click to enquiry form to follow-up, in one tracked flow.',
    department: 'strategy-growth',
    kind: 'concept',
    sampleMetrics: [{ label: 'Sample Target', value: 'Every enquiry followed up' }],
    stack: ['React', 'Node.js', 'Meta Lead Ads API', 'CRM Dashboard'],
    approved: true,
    demo: {
      device: 'laptop',
      screen: 'funnel',
      steps: [
        { at: 600, kind: 'bubble-in', text: 'New Lead: Rahul Sharma (JEE Prep)', target: 'lead-card' },
        { at: 1800, kind: 'chip', text: 'Auto-Assigned to Counselor', target: 'counselor-chip' },
        { at: 3200, kind: 'type', text: 'Triggering WhatsApp brochure...', target: 'action-log' },
        { at: 4500, kind: 'toast', text: 'Consultation Scheduled for Friday', target: 'status-badge' },
      ],
    },
  },
  {
    id: 'real-estate-whatsapp',
    title: 'Real-Estate WhatsApp Site-Visit System',
    summary: 'Buyers get property details and book a site visit in a WhatsApp chat.',
    department: 'ai-automation',
    kind: 'concept',
    sampleMetrics: [{ label: 'Sample Target', value: 'Visits booked in chat' }],
    stack: ['WhatsApp Cloud API', 'Python', 'FastAPI', 'Cal Embed'],
    approved: true,
    demo: {
      device: 'phone',
      screen: 'chat',
      steps: [
        { at: 600, kind: 'bubble-out', text: 'Hi, I want details for 3BHK Greens' },
        { at: 1800, kind: 'bubble-in', text: 'Here is the brochure & pricing. Would you like a visit this weekend?' },
        { at: 3000, kind: 'bubble-out', text: 'Yes, Saturday 4 PM please.' },
        { at: 4400, kind: 'bubble-in', text: 'Site visit confirmed! Location pin sent.' },
      ],
    },
  },
  {
    id: 'ai-sales-assistant',
    title: 'AI WhatsApp Sales Assistant',
    summary: 'Answers product questions and captures leads around the clock.',
    department: 'ai-automation',
    kind: 'concept',
    sampleMetrics: [{ label: 'Sample Target', value: 'Instant first reply' }],
    stack: ['LLM Embeddings', 'RAG Pipeline', 'WhatsApp Webhook', 'Redis'],
    approved: true,
    demo: {
      device: 'phone',
      screen: 'chat',
      steps: [
        { at: 500, kind: 'bubble-out', text: 'Do you offer custom API integrations?' },
        { at: 1700, kind: 'bubble-in', text: 'Yes! We support REST & GraphQL APIs with full docs and SDKs.' },
        { at: 3200, kind: 'bubble-out', text: 'Can I get a quotation for an ERP sync?' },
        { at: 4600, kind: 'bubble-in', text: 'Let’s set up a 15-min call with our tech lead. Tap here to pick a time.' },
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
