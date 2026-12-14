export const DEPARTMENTS = [
  'ai-automation',
  'software-engineering',
  'cloud-operations',
  'data-analytics',
  'strategy-growth',
  'creative-media',
  'not-sure',
] as const;

export const PROJECT_SIZES = [
  'starter',
  'growing',
  'established',
] as const;

export const TIMELINES = [
  'asap',
  '1-3-months',
  '3-6-months',
  'exploring',
] as const;

export const BUDGET_TIERS = [
  'tier-1',
  'tier-2',
  'tier-3',
  'tier-4',
  'not-sure',
] as const;

export const CURRENCIES = [
  'INR',
  'USD',
  'OTHER',
] as const;

export const BUDGET_LABELS: Record<'INR' | 'USD', Record<typeof BUDGET_TIERS[number], string>> = {
  INR: {
    'tier-1': 'Under ₹50,000',
    'tier-2': '₹50,000 to ₹1,50,000',
    'tier-3': '₹1,50,000 to ₹5,00,000',
    'tier-4': '₹5,00,000 and above',
    'not-sure': 'Not sure yet, I need guidance',
  },
  USD: {
    'tier-1': 'Under $1,000', // CONFIRM before launch
    'tier-2': '$1,000 to $3,000', // CONFIRM before launch
    'tier-3': '$3,000 to $8,000', // CONFIRM before launch
    'tier-4': '$8,000 and above', // CONFIRM before launch
    'not-sure': 'Not sure yet, I need guidance',
  },
};

export const TIMELINE_LABELS: Record<typeof TIMELINES[number], string> = {
  'asap': 'As soon as possible',
  '1-3-months': 'Within 1 to 3 months',
  '3-6-months': 'In 3 to 6 months',
  'exploring': 'Just exploring',
};

export const PROJECT_SIZE_LABELS: Record<typeof PROJECT_SIZES[number], string> = {
  'starter': 'Just starting out',
  'growing': 'Growing business',
  'established': 'Established or complex',
};

export const DEPARTMENT_LABELS: Record<typeof DEPARTMENTS[number], string> = {
  'ai-automation': 'AI Solutions',
  'software-engineering': 'Software Development',
  'cloud-operations': 'Cloud & Operations',
  'data-analytics': 'Data & Analytics',
  'strategy-growth': 'Digital Marketing',
  'creative-media': 'Creative Media & Video Production',
  'not-sure': 'Not sure yet',
};
