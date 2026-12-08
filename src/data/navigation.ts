export interface NavItem {
  label: string;
  path: string;
  description?: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'About', path: '/about' },
  { label: 'Our Locations', path: '/locations' },
  { label: 'Franchise', path: '/franchise' },
  { label: 'Careers', path: '/careers' },
];

export const MORE_NAV: NavItem[] = [
  {
    label: 'Commercial Real Estate',
    path: '/real-estate',
    description: 'Site criteria & property submissions for landlords and brokers.',
  },
  {
    label: 'Community Partnerships',
    path: '/community',
    description: 'Neighborhood collaborations, events, and local initiatives.',
  },
  {
    label: 'Contact',
    path: '/contact',
    description: 'General inquiries and direct department routing.',
  },
];

export const CANADIAN_PROVINCES = [
  'Alberta',
  'British Columbia',
  'Manitoba',
  'New Brunswick',
  'Newfoundland and Labrador',
  'Nova Scotia',
  'Ontario',
  'Prince Edward Island',
  'Quebec',
  'Saskatchewan',
] as const;
