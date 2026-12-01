/**
 * Contenus statiques de la page Consultant :
 * activités du commentateur sportif (faits vérifiés — bio LinkedIn officielle)
 * et prestations du conférencier (formats proposés).
 * Les événements et prestations commentateur restent gérés en base (`commentary_*`).
 */
type L = { fr: string; en: string };

export interface ConsultantEntry {
  id: string;
  title: L;
  description: L | null;
}

export const LOCAL_COMMENTARY_ACTIVITIES: readonly ConsultantEntry[] = [
  {
    id: 'tv-live',
    title: { fr: 'Commentaire TV en direct', en: 'Live TV commentary' },
    description: {
      fr: 'Commentaire officiel de l’AML (African MMA League), diffusée sur Life TV et RTI 3 (La 3).',
      en: 'Official commentary of the AML (African MMA League), broadcast on Life TV and RTI 3 (La 3).',
    },
  },
  {
    id: 'events',
    title: { fr: 'Événements et galas', en: 'Events and galas' },
    description: {
      fr: 'Couverture des plus grands événements de MMA en Afrique de l’Ouest, du ring aux plateaux TV.',
      en: 'Coverage of the biggest MMA events in West Africa, from the cage to the TV studios.',
    },
  },
  {
    id: 'formats',
    title: { fr: 'Formats sur mesure', en: 'Tailored formats' },
    description: {
      fr: 'Commentaire principal, consultant couleur, analyse et animation, adaptés à chaque diffusion.',
      en: 'Lead commentary, colour analysis, breakdowns and hosting, tailored to each broadcast.',
    },
  },
];

export const LOCAL_SPEAKER_INTRO: L = {
  fr: "Au-delà du ring et du micro, Paul La Légende prend la parole : il partage son parcours — plus de 17 ans passés à repousser ses limites dans trois disciplines, des ceintures de karaté aux ceintures continentales de kickboxing, jusqu'à la boxe professionnelle internationale.\n\nSa prise de parole parle de discipline, de résilience et de la volonté de faire rayonner la Côte d'Ivoire sur la scène internationale.",
  en: 'Beyond the ring and the mic, Paul La Légende takes the stage: he shares his journey — more than 17 years spent pushing his limits across three disciplines, from karate belts to continental kickboxing titles, all the way to international professional boxing.\n\nHis talks are about discipline, resilience and the drive to make Côte d’Ivoire shine on the international stage.',
};

export const LOCAL_SPEAKER_INTERVENTIONS: readonly ConsultantEntry[] = [
  {
    id: 'conference',
    title: { fr: 'Conférence', en: 'Keynote' },
    description: {
      fr: 'Une prise de parole structurée autour du parcours et des valeurs de Paul.',
      en: 'A structured talk built around Paul’s journey and values.',
    },
  },
  {
    id: 'roundtable',
    title: { fr: 'Table ronde / débat', en: 'Panel / debate' },
    description: {
      fr: 'Échange avec le public autour du sport de haut niveau, de la discipline et des parcours hors norme.',
      en: 'Exchange with the audience on high-level sport, discipline and unconventional journeys.',
    },
  },
  {
    id: 'testimony',
    title: { fr: 'Témoignage', en: 'Personal testimony' },
    description: {
      fr: 'Format court et intense : le récit d’un athlète qui a sans cesse repoussé ses limites.',
      en: 'A short, intense format: the story of an athlete who kept pushing his limits.',
    },
  },
  {
    id: 'hosting',
    title: { fr: "Animation d'événement", en: 'Event hosting' },
    description: {
      fr: 'Animation, modération ou clôture d’événement devant un public professionnel ou grand public.',
      en: 'Hosting, moderating or closing an event for professional or general audiences.',
    },
  },
];

export const LOCAL_SPEAKER_SERVICES: readonly ConsultantEntry[] = [
  {
    id: 'parcours',
    title: { fr: 'Conférence « Parcours & discipline »', en: '“Journey & discipline” keynote' },
    description: {
      fr: 'Le récit complet : karaté, kickboxing, boxe professionnelle et les principes qui guident chaque combat.',
      en: 'The full story: karate, kickboxing, professional boxing and the principles behind every fight.',
    },
  },
  {
    id: 'resilience',
    title: { fr: 'Conférence « Résilience & victoire »', en: '“Resilience & victory” keynote' },
    description: {
      fr: 'Repartir de zéro, affronter les épreuves et viser l’excellence — une prise de parole motivante.',
      en: 'Starting over, facing adversity and chasing excellence — a motivating talk.',
    },
  },
  {
    id: 'corporate',
    title: { fr: 'Intervention corporate', en: 'Corporate engagement' },
    description: {
      fr: 'Séminaires, conventions et événements d’entreprise : discipline, mental et dépassement de soi.',
      en: 'Seminars, conventions and corporate events: discipline, mindset and self-transcendence.',
    },
  },
  {
    id: 'sur-mesure',
    title: { fr: 'Format sur mesure', en: 'Custom format' },
    description: {
      fr: 'Table ronde, témoignage, animation : un format adapté à votre événement et à votre public.',
      en: 'Panel, testimony, hosting: a format tailored to your event and your audience.',
    },
  },
];
