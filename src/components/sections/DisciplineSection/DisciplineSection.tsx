import { useTranslation } from 'react-i18next';
import { useLang } from '@/hooks/useLang';
import { BOXREC_URL, type DisciplineEntry } from '@/config/disciplines';
import { cx } from '@/utils/cx';
import { Skeleton } from '@/components/data/Skeleton/Skeleton';
import { Heading } from '@/components/ui/Heading/Heading';
import { RichText } from '@/components/data/RichText/RichText';
import styles from './DisciplineSection.module.css';

function DisciplineItem({ discipline, index }: { discipline: DisciplineEntry; index: number }) {
  const { t } = useTranslation();
  const lang = useLang();
  const d = discipline;

  return (
    <li className={styles.item}>
      <header className={styles.head}>
        <span className={cx('mono', styles.index)} aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className={styles.headText}>
          <Heading size="xl" className={styles.name}>
            {d.name[lang]}
          </Heading>
          {d.current && <span className={styles.badge}>{t('championPage.currentBadge')}</span>}
        </div>
      </header>

      <div className={styles.body}>
        <RichText text={d.history[lang]} className={styles.history} />

        <div className={styles.groups}>
          <div className={styles.group}>
            <h3 className={cx('mono', styles.groupLabel)}>{t('championPage.dTitles')}</h3>
            <ul className={styles.titles} role="list">
              {d.titles.map((title) => (
                <li key={title.label[lang]} className={styles.titleRow}>
                  <span className={styles.titleLabel}>{title.label[lang]}</span>
                  {title.detail && <span className={styles.titleDetail}>{title.detail[lang]}</span>}
                </li>
              ))}
            </ul>
          </div>

          {d.belt && (
            <div className={styles.group}>
              <h3 className={cx('mono', styles.groupLabel)}>{t('championPage.dBelt')}</h3>
              <p className={styles.belt}>{d.belt[lang]}</p>
            </div>
          )}

          {d.stats.length > 0 && (
            <div className={styles.group}>
              <h3 className={cx('mono', styles.groupLabel)}>{t('championPage.dStats')}</h3>
              <dl className={styles.stats}>
                {d.stats.map((s) => (
                  <div key={s.label[lang]} className={styles.stat}>
                    <dt className={styles.statLabel}>{s.label[lang]}</dt>
                    <dd className={styles.statValue}>{s.value}</dd>
                    {s.hint && <dd className={styles.statHint}>{s.hint[lang]}</dd>}
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {d.results && (
          <div className={styles.group}>
            <h3 className={cx('mono', styles.groupLabel)}>{t('championPage.dResults')}</h3>
            <p className={styles.results}>{d.results[lang]}</p>
          </div>
        )}
      </div>
    </li>
  );
}

/**
 * Les trois disciplines de Paul (boxe anglaise, kickboxing, karaté) avec
 * historique, titres, ceintures, statistiques et résultats par discipline.
 */
export function DisciplineSection({ disciplines }: { disciplines: readonly DisciplineEntry[] | null }) {
  const { t } = useTranslation();

  return (
    <div className={styles.wrap}>
      <p className={styles.lead}>{t('championPage.disciplinesLead')}</p>
      {disciplines === null ? (
        <Skeleton height="24rem" />
      ) : (
        <ol className={styles.list} role="list">
          {disciplines.map((d, i) => (
            <DisciplineItem key={d.id} discipline={d} index={i} />
          ))}
        </ol>
      )}
      <p className={styles.note}>
        {t('championPage.boxrecNote')}{' '}
        {BOXREC_URL ? (
          <a href={BOXREC_URL} target="_blank" rel="noopener noreferrer" className={styles.link}>
            {t('championPage.boxrecCta')}
          </a>
        ) : null}
      </p>
    </div>
  );
}
