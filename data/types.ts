export type DepartmentSlug =
  | 'ai-automation'
  | 'software-engineering'
  | 'cloud-operations'
  | 'data-analytics'
  | 'strategy-growth'
  | 'creative-media';

export interface Service {
  name: string;
  description: string;
}

export interface Department {
  slug: DepartmentSlug;
  title: string;
  headline: string;
  tagline: string;
  icon: string;
  services: Service[];
  intro: string;
  whoItsFor: string[];
  faq: { id: string; question: string; answer: string }[];
  related: { slug: DepartmentSlug; reason: string }[];
}

export interface DemoStep {
  at: number;
  kind: 'bubble-in' | 'bubble-out' | 'type' | 'select' | 'chip' | 'toast';
  text?: string;
  target?: string;
}

export interface Demo {
  device: 'phone' | 'laptop';
  screen: 'chat' | 'booking' | 'funnel' | 'dashboard' | 'crm' | 'analytics';
  steps: DemoStep[];
  video?: { mp4: string; webm?: string; poster: string };
}

export type PortfolioCategory =
  | 'All Projects'
  | 'AI Projects'
  | 'Software Development'
  | 'Digital Marketing'
  | 'Video Production'
  | 'Social Media Design';

export interface Project {
  id: string;
  title: string;
  summary: string;
  department: DepartmentSlug;
  category?: Exclude<PortfolioCategory, 'All Projects'>;
  kind: 'concept' | 'client';
  sampleMetrics?: { label: string; value: string }[];
  stack: string[];
  demo?: Demo;
  clientName?: string;
  logoSrc?: string;
  badgeLabel?: string;
  permissionConfirmed?: boolean;
  approved: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating?: number;
  avatar?: string;
  metric?: { label: string; value: string };
  date: string;
  approved: boolean;
}

export interface Metric {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  source: string;
  verifiedOn: string;
  approved: boolean;
}

export interface Client {
  name: string;
  logo: string;
  consentGivenOn: string;
  approved: boolean;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  department: DepartmentSlug;
  problem: string;
  built: string;
  result: string;
  metrics: Metric[];
  quote?: { text: string; name: string; role: string };
  permissionConfirmed: boolean;
  approved: boolean;
  date: string;
}

export interface Founder {
  name: string;
  role: string;
  bio: string;
  photo?: string;
  linkedin?: string;
}

export type Currency = 'INR' | 'USD' | 'OTHER';
export type BudgetTier = 'tier-1' | 'tier-2' | 'tier-3' | 'tier-4' | 'not-sure';
export type TimelineOption = 'asap' | '1-3-months' | '3-6-months' | 'exploring';
export type ProjectSizeOption = 'starter' | 'growing' | 'established';

export interface SceneKeyframe {
  scene: string;
  at: number;
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}
