import type { RouteKey } from '@/routes/paths';

export interface NavItem {
  key: Exclude<RouteKey, 'legal' | 'privacy' | 'cookies'>;
  index: string;
}

export const MAIN_NAV: readonly NavItem[] = [
  { key: 'champion', index: '01' },
  { key: 'coach', index: '02' },
  { key: 'consultant', index: '03' },
  { key: 'media', index: '04' },
  { key: 'news', index: '05' },
  { key: 'sponsors', index: '06' },
  { key: 'contact', index: '07' },
];

export const LEGAL_NAV: readonly RouteKey[] = ['legal', 'privacy', 'cookies'];
