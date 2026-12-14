import { z } from 'zod';
import {
  DEPARTMENTS,
  PROJECT_SIZES,
  TIMELINES,
  BUDGET_TIERS,
  CURRENCIES,
} from '@/data/formOptions';

/**
 * Phone number normalisation helper per §14.1
 */
export function normalizePhone(phone?: string): string | undefined {
  if (!phone || !phone.trim()) return undefined;
  const trimmed = phone.trim();

  // If already starts with +, remove non-digits after + and validate length
  if (trimmed.startsWith('+')) {
    const digits = trimmed.slice(1).replace(/\D/g, '');
    if (digits.length >= 8 && digits.length <= 15) {
      return `+${digits}`;
    }
  } else {
    const digits = trimmed.replace(/\D/g, '');
    // 10 digits starting with 6-9 is assumed Indian (+91)
    if (digits.length === 10 && /^[6-9]/.test(digits)) {
      return `+91${digits}`;
    }
  }
  return trimmed;
}

export const leadSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name (at least 2 characters)').max(100),
  email: z.string().trim().email('Please enter a valid work email address'),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        const norm = normalizePhone(val);
        if (!norm) return false;
        return /^\+[1-9]\d{7,14}$/.test(norm);
      },
      {
        message: 'Please include your country code (e.g. +91 98765 43210 or +44 ...)',
      }
    ),
  company: z.string().trim().min(1, 'Please enter your company or project name').max(100),
  location: z.string().trim().min(2, 'Please enter your city and country').max(100),
  department: z.enum(DEPARTMENTS, {
    errorMap: () => ({ message: 'Please select a department' }),
  }),
  currency: z.enum(CURRENCIES).default('INR'),
  budgetTier: z.enum(BUDGET_TIERS, {
    errorMap: () => ({ message: 'Please select a budget range' }),
  }),
  timeline: z.enum(TIMELINES, {
    errorMap: () => ({ message: 'Please select a timeline' }),
  }),
  projectSize: z.enum(PROJECT_SIZES).optional(),
  bottleneck: z
    .string()
    .trim()
    .min(10, 'Please describe your biggest technology bottleneck (at least 10 characters)')
    .max(1000, 'Please limit description to 1000 characters'),
  preferredTimes: z.string().trim().max(200).optional(),
  website: z.string().max(0, 'Spam detected'), // Honeypot field
  consent: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to be contacted' }),
  }),
  startedAt: z.number().optional(), // Time trap ms timestamp
});

export type LeadInput = z.infer<typeof leadSchema>;

export type LeadResponse =
  | { ok: true; leadId: string }
  | { ok: false; errors: Record<string, string[]>; reason?: string };

export const feedbackSchema = z.object({
  path: z.string().trim().min(1),
  helpful: z.boolean(),
  comment: z.string().trim().max(300).optional(),
  website: z.string().max(0, 'Spam detected').optional(),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;

export const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(8000),
      })
    )
    .min(1, 'Messages cannot be empty')
    .max(24),
  honeypot: z.string().max(0, 'Spam detected').optional(),
});

export type ChatInput = z.infer<typeof chatSchema>;
