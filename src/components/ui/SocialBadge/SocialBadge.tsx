import type { SocialLink } from '@/services/settings';
import { cx } from '@/utils/cx';
import { SocialIcon } from './SocialIcon';
import styles from './SocialBadge.module.css';

interface SocialBadgeProps {
  network: SocialLink['network'];
  url: string;
  /** Nom accessible du réseau (ex. `t('socials.instagram')`). */
  label: string;
  className?: string;
}

/** Badge réseau atténué au repos, net au survol — même logique que les logos partenaires. */
export function SocialBadge({ network, url, label, className }: SocialBadgeProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer me"
      aria-label={label}
      className={cx('mono', styles.badge, className)}
      data-cursor="link"
    >
      <SocialIcon network={network} />
    </a>
  );
}
