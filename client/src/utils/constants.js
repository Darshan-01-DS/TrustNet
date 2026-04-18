export const FACEIO_PUBLIC_ID = import.meta.env.VITE_FACEIO_PUBLIC_ID || null;

export const EVENT_STATUSES = [
  { value: 'upcoming', label: 'Upcoming', color: 'cyan' },
  { value: 'live', label: 'Live', color: 'emerald' },
  { value: 'past', label: 'Past', color: 'gray' },
  { value: 'draft', label: 'Draft', color: 'amber' },
];

export const INDUSTRIES = [
  'Technology',
  'Finance',
  'Healthcare',
  'Education',
  'E-Commerce',
  'Manufacturing',
  'Media & Entertainment',
  'Real Estate',
  'Consulting',
  'Other',
];
