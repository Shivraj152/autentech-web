import { Founder } from './types';

export const PHONE_RAW = '+917319959112';
export const PHONE_DISPLAY = '+91 7319959112';
export const PUBLIC_EMAIL = 'shivrajsingh1031111@gmail.com';
export const SITE_NAME = 'AutenTech';
export const TAGLINE =
  'Build & Trust Technology. Building Intelligent Software, Powerful Brands & Content That Converts.';
export const COMPANY_POSITIONING =
  'AutenTech is a full-service agency specializing in AI Solutions, Software Development, Digital Marketing, Creative Media Production, Video Editing, Branding, and Content Creation.';
export const LOCATION = 'India and Worldwide';
export const LOCATION_SUB = 'Remote-first digital delivery across India & global markets';
export const WORKING_HOURS = '10:00 AM – 7:00 PM IST';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/autentech',
  linkedin: 'https://www.linkedin.com/company/autentech',
  facebook: 'https://www.facebook.com/autentech',
  youtube: 'https://www.youtube.com/@autentech',
};

export const locale = 'en';
export const dir = 'ltr';

export const founders: Founder[] = [
  {
    name: 'Shiv Raj Singh',
    role: 'Founder & Technology Lead',
    bio: 'Leading AI engineering, scalable full-stack software architecture, and cloud automation systems at AutenTech. Partnering directly with founders from initial discovery through enterprise launch.',
    linkedin: 'https://www.linkedin.com/in/shiv-raj-singh',
  },
  {
    name: 'AutenTech Creative & Growth Studio',
    role: 'Digital Marketing & Media Production',
    bio: 'Our dedicated growth strategists, video editors, and brand designers producing high-CTR creatives, viral 9:16 Reels, SEO campaigns, and paid acquisition funnels.',
    linkedin: 'https://www.linkedin.com/company/autentech',
  },
];

export const registrationInfo = {
  // Optional registration info: rendered only if both exist
  name: '', // [REGISTERED NAME]
  number: '', // [REGISTERED NUMBER]
};

export const DEFAULT_WA_MESSAGE = "Hi AutenTech, I'd like to talk about my project.";

export function digitsOnly(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function whatsappUrl(message?: string): string {
  const digits = digitsOnly(PHONE_RAW);
  const text = encodeURIComponent(message || DEFAULT_WA_MESSAGE);
  return `https://api.whatsapp.com/send?phone=${digits}&text=${text}`;
}

export function gmailUrl(subject?: string, body?: string): string {
  const su = encodeURIComponent(subject || 'Project Inquiry for AutenTech');
  const bd = encodeURIComponent(body || DEFAULT_WA_MESSAGE);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PUBLIC_EMAIL)}&su=${su}&body=${bd}`;
}

export function mailtoUrl(subject?: string, body?: string): string {
  const su = encodeURIComponent(subject || 'Project Inquiry for AutenTech');
  const bd = encodeURIComponent(body || DEFAULT_WA_MESSAGE);
  return `mailto:${PUBLIC_EMAIL}?subject=${su}&body=${bd}`;
}
