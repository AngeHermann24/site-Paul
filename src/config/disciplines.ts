/**
 * Parcours multidisciplinaire de Paul : boxe anglaise, kickboxing, karaté
 * (dans cet ordre). Contenu vérifié (profil LinkedIn officiel + palmarès
 * publiés). Affiché sur la page Champion — jamais de données inventées.
 */
type L = { fr: string; en: string };

export interface DisciplineTitle {
  label: L;
  detail: L | null;
}

export interface DisciplineStat {
  label: L;
  value: string;
  hint: L | null;
}

export interface DisciplineEntry {
  id: string;
  name: L;
  /** Discipline disputée actuellement. */
  current: boolean;
  history: L;
  belt: L | null;
  titles: readonly DisciplineTitle[];
  stats: readonly DisciplineStat[];
  results: L | null;
}

/** Profil BoxRec de Paul — URL exacte à renseigner. */
export const BOXREC_URL = '';

export const LOCAL_DISCIPLINES: readonly DisciplineEntry[] = [
  {
    id: 'boxing',
    name: { fr: 'Boxe anglaise', en: 'English boxing' },
    current: true,
    history: {
      fr: "Sport de prédilection et discipline actuelle : Paul est boxeur professionnel international dans la catégorie des 79 kg. Il a d'abord brillé en amateur — sept titres de champion de Côte d'Ivoire et 81 victoires pour une seule défaite — avant de passer chez les professionnels, où il reste invaincu.",
      en: 'His main discipline and current focus: Paul is an international professional boxer in the 79 kg division. He first shone as an amateur — seven Côte d’Ivoire championship titles and 81 wins for a single loss — before turning professional, where he remains unbeaten.',
    },
    belt: null,
    titles: [
      {
        label: { fr: 'Triple champion de Côte d’Ivoire (professionnel)', en: 'Three-time Côte d’Ivoire champion (professional)' },
        detail: { fr: 'Dernier titre en 2023', en: 'Last title in 2023' },
      },
      {
        label: { fr: 'Sept fois champion de Côte d’Ivoire (amateur)', en: 'Seven-time Côte d’Ivoire champion (amateur)' },
        detail: null,
      },
    ],
    stats: [
      {
        label: { fr: 'Professionnel', en: 'Professional' },
        value: '3V — 0D — 0N',
        hint: { fr: 'Trois victoires, toutes par KO/TKO', en: 'Three wins, all by KO/TKO' },
      },
      {
        label: { fr: 'Amateur', en: 'Amateur' },
        value: '81V — 1D',
        hint: null,
      },
    ],
    results: {
      fr: "Trois victoires professionnelles, toutes par KO/TKO : Siaka Kone (Choc des Titans, Abidjan, 2022), Osman Maidu (Lomé, 2025) et Thomas Carlos (Lomé, 2025). L'historique complet figure dans la section « Tous les combats ».",
      en: 'Three professional wins, all by KO/TKO: Siaka Kone (Choc des Titans, Abidjan, 2022), Osman Maidu (Lomé, 2025) and Thomas Carlos (Lomé, 2025). The full record is in the “All fights” section.',
    },
  },
  {
    id: 'kickboxing',
    name: { fr: 'Kickboxing', en: 'Kickboxing' },
    current: false,
    history: {
      fr: "Après la boxe, Paul s'est illustré en kickboxing sur la scène africaine : il est devenu champion d'Afrique et s'est adjugé la ceinture continentale WAKO PRO, la référence mondiale de la discipline.",
      en: 'After boxing, Paul made his mark in kickboxing on the African stage: he became African champion and won the WAKO PRO continental belt, the world benchmark of the sport.',
    },
    belt: { fr: 'Ceinture continentale WAKO PRO', en: 'WAKO PRO continental belt' },
    titles: [
      {
        label: { fr: 'Champion d’Afrique de kickboxing', en: 'African kickboxing champion' },
        detail: { fr: 'WAKO PRO', en: 'WAKO PRO' },
      },
    ],
    stats: [
      {
        label: { fr: 'International', en: 'International' },
        value: '1V — 0D',
        hint: { fr: 'Une victoire, aucune défaite', en: 'One win, no losses' },
      },
    ],
    results: {
      fr: 'Une victoire en compétition internationale, sans défaite.',
      en: 'One win in international competition, unbeaten.',
    },
  },
  {
    id: 'karate',
    name: { fr: 'Karaté', en: 'Karate' },
    current: false,
    history: {
      fr: "Le karaté a forgé ses bases : ceinture noire 3e dan, Paul a été triple champion de Côte d'Ivoire et a représenté son pays sur la scène internationale. C'est aussi le socle de sa discipline mentale, visible dans chacune de ses disciplines.",
      en: 'Karate forged his foundations: a 3rd dan black belt, Paul was a three-time Côte d’Ivoire champion and represented his country on the international stage. It is also the bedrock of his mental discipline, visible across all his disciplines.',
    },
    belt: { fr: 'Ceinture noire 3e dan', en: '3rd dan black belt' },
    titles: [
      {
        label: { fr: 'Triple champion de Côte d’Ivoire de karaté', en: 'Three-time Côte d’Ivoire karate champion' },
        detail: null,
      },
    ],
    stats: [],
    results: {
      fr: 'Trois titres de champion de Côte d’Ivoire, le dernier en 2017.',
      en: 'Three Côte d’Ivoire championship titles, the last in 2017.',
    },
  },
];
