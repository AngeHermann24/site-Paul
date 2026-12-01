import type { SocialLink } from '@/services/settings';

/**
 * Réseaux sociaux réels de Paul. Affichés tant qu'aucun réglage admin
 * (`site_settings`) ne renseigne des URLs — la base reste prioritaire.
 */
export const LOCAL_SOCIALS: readonly SocialLink[] = [
  { network: 'instagram', url: 'https://www.instagram.com/p.a.u.l_la_legende/' },
  { network: 'facebook', url: 'https://www.facebook.com/PLL225/' },
  { network: 'tiktok', url: 'https://www.tiktok.com/@paul_la_legende' },
  { network: 'linkedin', url: 'https://www.linkedin.com/in/paul-la-legende' },
  { network: 'linktree', url: 'https://linktr.ee/lalegende225' },
];
