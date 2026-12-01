import type { SponsorTier } from '@/types/domain';

/**
 * Formules de partnering indicatives — affichées tant qu'aucune formule réelle
 * n'est publiée dans l'admin. Montants en FCFA (XOF), contreparties de visibilité.
 * À faire valider avant publication définitive.
 */
export interface LocalPackage {
  slug: string;
  tier: SponsorTier;
  name: { fr: string; en: string };
  description: { fr: string; en: string } | null;
  benefits: { fr: string[]; en: string[] };
  /** Centimes (FCFA × 100) — `null` = sur demande. */
  priceCents: number | null;
  currency: string;
  isFeatured: boolean;
}

const XOF = 'XOF';
const fcfa = (amount: number) => amount * 100;

export const LOCAL_PACKAGES: readonly LocalPackage[] = [
  {
    slug: 'partenaire-principal',
    tier: 'main',
    name: { fr: 'Partenaire Principal', en: 'Main Partner' },
    description: {
      fr: 'La présence signature : votre marque au cœur de l’univers Paul La Légende.',
      en: 'The flagship presence: your brand at the heart of the Paul La Légende universe.',
    },
    benefits: {
      fr: [
        'Logo en tête des pages Partenariats et Accueil',
        'Citation et logo sur les contenus de combat et les réseaux sociaux',
        'Activation sur les événements et galas',
        'Invitations et hospitalité pour vos équipes',
        'Contenu dédié : coulisses, préparation, coulisses de commentaire',
        'Bilan de visibilité en fin de collaboration',
      ],
      en: [
        'Logo featured on the Partnerships and Home pages',
        'Mention and logo across fight content and social media',
        'Activation at events and fight nights',
        'Invitations and hospitality for your teams',
        'Dedicated content: behind the scenes, training, commentary',
        'Visibility report at the end of the partnership',
      ],
    },
    priceCents: fcfa(2_000_000),
    currency: XOF,
    isFeatured: true,
  },
  {
    slug: 'partenaire-or',
    tier: 'gold',
    name: { fr: 'Partenaire Or', en: 'Gold Partner' },
    description: {
      fr: 'Une visibilité complète sur les temps forts de la saison.',
      en: 'Full visibility across the season’s key moments.',
    },
    benefits: {
      fr: [
        'Logo sur la page Partenariats',
        'Mentions régulières sur les réseaux sociaux',
        'Présence sur les événements et séances publiques',
        'Contenu photo et vidéo à votre logo',
      ],
      en: [
        'Logo on the Partnerships page',
        'Regular mentions on social media',
        'Presence at events and public sessions',
        'Photo and video content carrying your brand',
      ],
    },
    priceCents: fcfa(1_000_000),
    currency: XOF,
    isFeatured: false,
  },
  {
    slug: 'partenaire-argent',
    tier: 'silver',
    name: { fr: 'Partenaire Argent', en: 'Silver Partner' },
    description: {
      fr: 'Une entrée visible dans l’écosystème, idéale pour une première collaboration.',
      en: 'A visible entry point into the ecosystem — ideal for a first partnership.',
    },
    benefits: {
      fr: [
        'Logo dans la signature des partenaires',
        'Mention dans les publications et actualités',
        'Visibilité digitale sur le site officiel',
      ],
      en: [
        'Logo in the partners’ signature',
        'Mention in posts and news articles',
        'Digital visibility on the official website',
      ],
    },
    priceCents: fcfa(500_000),
    currency: XOF,
    isFeatured: false,
  },
];
