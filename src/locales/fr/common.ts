import sections from './sections';

const fr = {
  ...sections,
  meta: {
    siteName: 'Paul La Légende — Official',
    defaultTitle: 'Paul La Légende — Boxeur, Aura Gym, Commentateur sportif & Conférencier',
    defaultDescription:
      'Site officiel de Paul La Légende : boxeur, préparateur physique, commentateur sportif et conférencier. Combats, entraînement, salle, booking et partenariats.',
  },
  a11y: {
    skipToContent: 'Aller au contenu',
    mainNav: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    languageSwitcher: 'Choisir la langue',
    currentLanguage: 'Langue actuelle : {{lang}}',
    switchTo: 'Passer en {{lang}}',
    home: 'Paul La Légende — accueil',
    legalNav: 'Informations légales',
    social: 'Réseaux sociaux',
  },
  languages: {
    fr: 'Français',
    en: 'English',
  },
  nav: {
    home: 'Accueil',
    champion: 'Le champion',
    coach: 'Le coach',
    consultant: 'Le consultant',
    fights: 'Combats',
    performance: 'Performance',
    gym: 'Aura Gym',
    commentator: 'Commentateur',
    news: 'Actualités',
    media: 'Médias',
    sponsors: 'Partenariats',
    contact: 'Contact',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    cookies: 'Cookies',
    menu: 'Menu',
    close: 'Fermer',
  },
  roles: {
    boxer: 'Boxeur',
    gymOwner: 'Préparateur physique',
    commentator: 'Commentateur sportif',
    boxerPro: 'Boxeur professionnel',
    physicalPrep: 'Préparateur physique',
    speaker: 'Conférencier',
  },
  cta: {
    becomePartner: 'Devenir partenaire',
    bookCommentator: 'Booker Paul La Légende',
    joinGym: "Rejoindre la salle",
    discover: 'Découvrir',
    backHome: "Retour à l'accueil",
  },
  pages: {
    champion: { title: 'Le champion', intro: 'Biographie, parcours, philosophie et palmarès.' },
    coach: { title: 'Le coach', intro: 'Préparation physique, coaching et Aura Gym.' },
    consultant: { title: 'Le consultant', intro: 'Commentateur sportif et conférencier : expérience, événements, extraits et booking.' },
    fights: { title: 'Combats', intro: 'Statistiques de carrière et fiches de combat.' },
    performance: { title: 'Performance', intro: 'Préparation, force, endurance, technique, discipline.' },
    gym: { title: 'Aura Gym', intro: 'La salle : disciplines, cours, coachs, horaires et formules.' },
    commentator: { title: 'Commentateur', intro: 'Expérience, événements, extraits et booking.' },
    news: { title: 'Actualités', intro: 'Le magazine officiel.' },
    media: { title: 'Médias', intro: 'Photos et vidéos officielles.' },
    sponsors: {
      title: 'Associate your brand with greatness.',
      intro:
        'Construisons ensemble des partenariats qui donnent de la visibilité, de l’impact et de nouvelles perspectives au sport.',
    },
    contact: { title: 'Contact', intro: 'Professionnels, médias, booking, partenariats, salle.' },
    legal: { title: 'Mentions légales', intro: 'Informations légales du site.' },
    privacy: { title: 'Confidentialité', intro: 'Politique de confidentialité et données personnelles.' },
    cookies: { title: 'Cookies', intro: 'Utilisation des cookies et traceurs.' },
  },
  status: {
    inProgress: 'Contenu en préparation',
    inProgressBody: 'Cette section est en cours de construction. Le contenu sera publié prochainement.',
  },
  home: {
    eyebrow: 'Official Boxing & Sports Experience',
    tagline: 'Discipline. Puissance. Intensité.',
    heroSub: 'LA LÉGENDE',
    activities: 'Quatre activités',
    activitiesTitle: 'Un homme.\nQuatre rings.',
    manifestoLabel: 'Manifeste',
    manifesto:
      "Trois rings. Une seule exigence : la discipline. Round après round, sur le ring, dans la salle et derrière le micro, jusqu'à la dernière cloche.",
  },
  hero: {
    srTitle: 'Paul La Légende — Boxeur, préparateur physique, commentateur sportif et conférencier',
    scroll: 'Défiler',
    scrollHint: 'Faire défiler vers le contenu',
  },
  preloader: {
    loading: 'Chargement',
    round: 'Round 01',
    skip: "Passer l'intro",
  },
  cursor: {
    play: 'Play',
  },
  media: {
    placeholder: 'Média officiel à venir',
    placeholderAlt: 'Emplacement réservé à une photo officielle de Paul La Légende',
  },
  notFound: {
    code: '404',
    title: 'Hors du ring.',
    body: "Cette page n'existe pas ou a été déplacée.",
  },
  error: {
    title: 'Quelque chose a cassé.',
    body: 'Une erreur inattendue est survenue. Rechargez la page ou revenez plus tard.',
    reload: 'Recharger',
  },
  legalZone: {
    copyright: '© {{year}} Paul La Légende. Tous droits réservés.',
    signature: '« Ne jamais perdre l’objectif de vue. »',
  },
} as const;

type DeepStringify<T> = { [K in keyof T]: T[K] extends string ? string : DeepStringify<T[K]> };
export type CommonTranslation = DeepStringify<typeof fr>;

export default fr as CommonTranslation;
