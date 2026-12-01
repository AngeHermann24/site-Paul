/**
 * Horaires réels de la salle. Affichés tant qu'aucun créneau réel (non DEMO)
 * n'est publié depuis l'admin (`gym_schedules`). Jours ISO : 1 = lundi … 7 = dimanche.
 */
export interface LocalGymClass {
  id: string;
  label: { fr: string; en: string };
  slots: ReadonlyArray<{ days: readonly number[]; startsAt: string; endsAt: string }>;
}

export const GYM_CLASSES: readonly LocalGymClass[] = [
  {
    id: 'boxe-anglaise-adultes',
    label: { fr: 'Boxe anglaise — adultes', en: 'Boxing — adults' },
    slots: [
      { days: [1, 2, 3, 4, 5], startsAt: '18:30', endsAt: '20:00' },
      { days: [6], startsAt: '08:00', endsAt: '09:30' },
    ],
  },
  {
    id: 'boxe-educative',
    label: { fr: 'Boxe éducative', en: 'Educational boxing' },
    slots: [
      { days: [3], startsAt: '16:45', endsAt: '17:45' },
      { days: [6], startsAt: '09:30', endsAt: '10:30' },
    ],
  },
];

export interface LocalCoachingService {
  id: string;
  title: { fr: string; en: string };
  description: { fr: string; en: string };
}

/**
 * Prestations de coaching de Paul (kind `service` de `gym_services`).
 * Affichées tant qu'aucune prestation réelle n'est publiée depuis l'admin.
 */
export const LOCAL_COACHING_SERVICES: readonly LocalCoachingService[] = [
  {
    id: 'coaching-domicile',
    title: { fr: 'Coaching à domicile', en: 'Home coaching' },
    description: {
      fr: 'Paul se déplace chez vous pour des séances de coaching personnalisées, selon vos objectifs et votre emploi du temps.',
      en: 'Paul comes to you for personalized coaching sessions, around your goals and schedule.',
    },
  },
  {
    id: 'coaching-salle',
    title: { fr: 'Coaching en salle', en: 'Gym coaching' },
    description: {
      fr: 'Séances de coaching dans la salle de votre choix, avec le matériel disponible sur place.',
      en: 'Coaching sessions in the gym of your choice, using the equipment available on site.',
    },
  },
  {
    id: 'coaching-aura',
    title: { fr: 'Coaching à Aura Gym', en: 'Coaching at Aura Gym' },
    description: {
      fr: "Séances de coaching à Aura Gym, dans l'espace d'entraînement de Paul.",
      en: 'Coaching sessions at Aura Gym, in Paul’s training space.',
    },
  },
];
