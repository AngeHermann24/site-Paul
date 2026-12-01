/**
 * Passages de Paul à la télévision et à la radio — affichés sur la page Médias
 * (« À l'antenne »). `url` = lien vers le replay ou la page de l'émission quand il existe.
 */
export interface LocalBroadcast {
  id: string;
  show: { fr: string; en: string };
  broadcaster: string;
  kind: 'tv' | 'radio';
  /** Date de diffusion (ISO) si connue — jamais inventée. */
  date: string | null;
  url: string | null;
}

export const LOCAL_BROADCASTS: readonly LocalBroadcast[] = [
  {
    id: 'willy-a-midi',
    show: { fr: 'Willy à Midi', en: 'Willy à Midi' },
    broadcaster: 'Life TV',
    kind: 'tv',
    date: null,
    url: 'https://lifetv.ci/programmes/willy-a-midi/',
  },
  {
    id: 'marche-des-champions',
    show: { fr: 'La Marche des Champions', en: 'La Marche des Champions' },
    broadcaster: 'Radio Côte d’Ivoire 88.0 FM',
    kind: 'radio',
    date: '2025-02-28',
    url: null,
  },
  {
    id: 'aml',
    show: { fr: 'African MMA League — commentaire', en: 'African MMA League — commentary' },
    broadcaster: 'Life TV & RTI 3 (La 3)',
    kind: 'tv',
    date: null,
    url: null,
  },
];
