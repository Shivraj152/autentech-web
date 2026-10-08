import { Founder } from './types';

export const PHONE_RAW = '+917319959112';
export const PHONE_DISPLAY = '+91 7319959112';
export const PUBLIC_EMAIL = 'shivrajsingh1031111@gmail.com';
export const SITE_NAME = 'Lumavane';
export const TAGLINE = 'We build software that thinks, scales and sells.';
export const LOCATION = 'Tirupati, India';
export const LOCATION_SUB = 'Clients across India and remote worldwide';
export const WORKING_HOURS = '[WORKING HOURS] IST'; // CONFIRM before launch

export const locale = 'en';
export const dir = 'ltr';

export const founders: Founder[] = [
  {
    name: 'Shivraj Singh',
    role: 'Co-Founder & Technology Lead',
    bio: '[BIO: 2 to 3 lines]', // CONFIRM before launch
    linkedin: 'https://www.linkedin.com/in/shiv-raj-singh',
  },
  {
    name: '[CO-FOUNDER NAME]', // CONFIRM before launch
    role: 'Co-Founder & Growth Lead',
    bio: '[BIO: 2 to 3 lines]', // CONFIRM before launch
    linkedin: '', // CONFIRM before launch
  },
];

export const registrationInfo = {
  // Optional registration info: rendered only if both exist
  name: '', // [REGISTERED NAME]
  number: '', // [REGISTERED NUMBER]
};

export const DEFAULT_WA_MESSAGE = "Hi Lumavane, I'd like to talk about my project.";

export function digitsOnly(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function whatsappUrl(message?: string): string {
  const digits = digitsOnly(PHONE_RAW);
  const text = encodeURIComponent(message || DEFAULT_WA_MESSAGE);
  return `https://wa.me/${digits}?text=${text}`;
}
