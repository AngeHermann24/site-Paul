import type { CommonTranslation } from '../fr/common';
import sections from './sections';

const en: CommonTranslation = {
  ...sections,
  meta: {
    siteName: 'Paul La Légende — Official',
    defaultTitle: 'Paul La Légende — Boxer, Aura Gym, Sports Commentator & Speaker',
    defaultDescription:
      'Official website of Paul La Légende: boxer, physical trainer, sports commentator and speaker. Fights, training, gym, booking and partnerships.',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageSwitcher: 'Choose language',
    currentLanguage: 'Current language: {{lang}}',
    switchTo: 'Switch to {{lang}}',
    home: 'Paul La Légende — home',
    legalNav: 'Legal information',
    social: 'Social networks',
  },
  languages: {
    fr: 'Français',
    en: 'English',
  },
  nav: {
    home: 'Home',
    champion: 'The champion',
    coach: 'The coach',
    consultant: 'The consultant',
    fights: 'Fights',
    performance: 'Performance',
    gym: 'Aura Gym',
    commentator: 'Commentator',
    news: 'News',
    media: 'Media',
    sponsors: 'Partnerships',
    contact: 'Contact',
    legal: 'Legal notice',
    privacy: 'Privacy',
    cookies: 'Cookies',
    menu: 'Menu',
    close: 'Close',
  },
  roles: {
    boxer: 'Boxer',
    gymOwner: 'Physical trainer',
    commentator: 'Sports commentator',
    boxerPro: 'Professional boxer',
    physicalPrep: 'Physical trainer',
    speaker: 'Speaker',
  },
  cta: {
    becomePartner: 'Become a partner',
    bookCommentator: 'Book Paul La Légende',
    joinGym: 'Join the gym',
    discover: 'Discover',
    backHome: 'Back to home',
  },
  pages: {
    champion: { title: 'The champion', intro: 'Biography, journey, philosophy and record.' },
    coach: { title: 'The coach', intro: 'Physical preparation, coaching and Aura Gym.' },
    consultant: { title: 'The consultant', intro: 'Sports commentator and speaker: experience, events, highlights and booking.' },
    fights: { title: 'Fights', intro: 'Career statistics and fight records.' },
    performance: { title: 'Performance', intro: 'Preparation, strength, endurance, technique, discipline.' },
    gym: { title: 'Aura Gym', intro: 'The gym: disciplines, classes, coaches, schedules and memberships.' },
    commentator: { title: 'Commentator', intro: 'Experience, events, highlights and booking.' },
    news: { title: 'News', intro: 'The official magazine.' },
    media: { title: 'Media', intro: 'Official photos and videos.' },
    sponsors: {
      title: 'Associate your brand with greatness.',
      intro: 'Let’s build partnerships that bring visibility, impact and new perspectives to sport.',
    },
    contact: { title: 'Contact', intro: 'Professionals, media, booking, partnerships, gym.' },
    legal: { title: 'Legal notice', intro: 'Legal information about this website.' },
    privacy: { title: 'Privacy', intro: 'Privacy policy and personal data.' },
    cookies: { title: 'Cookies', intro: 'Use of cookies and trackers.' },
  },
  status: {
    inProgress: 'Content in preparation',
    inProgressBody: 'This section is under construction. Content will be published soon.',
  },
  home: {
    eyebrow: 'Official Boxing & Sports Experience',
    tagline: 'Discipline. Power. Intensity.',
    heroSub: 'THE LEGEND',
    activities: 'Four activities',
    activitiesTitle: 'One man.\nFour rings.',
    manifestoLabel: 'Manifesto',
    manifesto:
      'Three rings. One standard: discipline. Round after round, in the ring, in the gym and behind the mic, until the final bell.',
  },
  hero: {
    srTitle: 'Paul La Légende — Boxer, physical trainer, sports commentator and speaker',
    scroll: 'Scroll',
    scrollHint: 'Scroll down to the content',
  },
  preloader: {
    loading: 'Loading',
    round: 'Round 01',
    skip: 'Skip intro',
  },
  cursor: {
    play: 'Play',
  },
  media: {
    placeholder: 'Official media coming soon',
    placeholderAlt: 'Placeholder reserved for an official photo of Paul La Légende',
  },
  notFound: {
    code: '404',
    title: 'Out of the ring.',
    body: 'This page does not exist or has been moved.',
  },
  error: {
    title: 'Something broke.',
    body: 'An unexpected error occurred. Reload the page or come back later.',
    reload: 'Reload',
  },
  legalZone: {
    copyright: '© {{year}} Paul La Légende. All rights reserved.',
    signature: '“Never lose sight of the goal.”',
  },
};

export default en;
