import { type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useSiteSettings } from '@/contexts/SiteSettingsContext';
import { useLang } from '@/hooks/useLang';
import { useServiceQuery } from '@/hooks/useServiceQuery';
import { listCommentaryEvents, listCommentaryServices } from '@/services/editorial';
import { getProfile } from '@/services/profile';
import { LOCAL_IMAGES, PAGE_HERO_IMAGES } from '@/config/media';
import {
  LOCAL_COMMENTARY_ACTIVITIES,
  LOCAL_SPEAKER_INTERVENTIONS,
  LOCAL_SPEAKER_INTRO,
  LOCAL_SPEAKER_SERVICES,
} from '@/config/consultant';
import { localImage } from '@/services/media';
import { formatDate } from '@/utils/format';
import { cx } from '@/utils/cx';
import { Seo } from '@/components/system/Seo/Seo';
import { DataState } from '@/components/data/DataState/DataState';
import { RichText } from '@/components/data/RichText/RichText';
import { Skeleton, SkeletonGrid } from '@/components/data/Skeleton/Skeleton';
import { BookingForm } from '@/features/forms/BookingForm';
import { Button } from '@/components/ui/Button/Button';
import { Heading } from '@/components/ui/Heading/Heading';
import { PageHero } from '@/components/ui/PageHero/PageHero';
import { Section } from '@/components/ui/Section/Section';
import { RevealImage } from '@/components/motion/RevealImage/RevealImage';
import { VideoBlock } from '@/components/sections/VideoBlock/VideoBlock';
import styles from './ConsultantPage.module.css';

/** Sous-bloc d'une sous-catégorie : libellé mono + contenu. */
function SubBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.subBlock}>
      <h3 className={cx('mono', styles.subLabel)}>{label}</h3>
      {children}
    </div>
  );
}

/** En-tête d'une sous-catégorie (commentateur sportif / conférencier). */
function CategoryHead({ id, title, lead }: { id: string; title: string; lead: string }) {
  return (
    <header className={styles.categoryHead}>
      <Heading id={id} size="2xl" className={styles.categoryTitle}>
        {title}
      </Heading>
      <p className={styles.lead}>{lead}</p>
    </header>
  );
}

export default function ConsultantPage() {
  const { t } = useTranslation();
  const lang = useLang();
  const settings = useSiteSettings();

  const profile = useServiceQuery(() => getProfile(lang), [lang]);
  const events = useServiceQuery(() => listCommentaryEvents(lang), [lang]);
  const services = useServiceQuery(() => listCommentaryServices(lang), [lang]);

  const p = profile.status === 'success' ? profile.data : null;
  const portrait = p?.portrait ?? localImage(lang, LOCAL_IMAGES.victoire);
  const list = events.status === 'success' ? events.data : [];
  const disciplines = [...new Set(list.map((e) => e.discipline).filter((d): d is string => Boolean(d)))];
  const withVideo = list.filter((e) => e.videoUrl);
  const withAudio = list.filter((e) => e.audioUrl);
  const bookingMail = settings?.bookingEmail ?? settings?.contactEmail;

  return (
    <>
      <Seo title={t('pages.consultant.title')} description={p?.commentatorBio ?? t('pages.consultant.intro')} />
      <PageHero index="03" label={t('nav.consultant')} title={t('pages.consultant.title')} intro={p?.headline ?? t('pages.consultant.intro')} image={PAGE_HERO_IMAGES.commentator} />

      {/* 01 — Sous-catégorie : Commentateur sportif */}
      <Section index="01" label={t('consultantPage.catCommentator')} aria-labelledby="cat-commentator">
        <CategoryHead
          id="cat-commentator"
          title={t('consultantPage.catCommentator')}
          lead={t('consultantPage.catCommentatorLead')}
        />

        {/* Présentation */}
        <SubBlock label={t('commentatorPage.presentation')}>
          <div className={styles.presentation}>
            <div className={styles.presentationText}>
              <RichText text={p?.commentatorBio ?? t('homePage.commentatorBody')} />
            </div>
            <RevealImage
              src={portrait.url}
              alt={portrait.alt || t('media.placeholderAlt')}
              placeholderLabel={t('media.placeholder')}
              ratio="4 / 5"
              className={styles.portrait}
            />
          </div>
        </SubBlock>

        {/* Activités */}
        <SubBlock label={t('consultantPage.activities')}>
          <ul role="list" className={styles.services}>
            {LOCAL_COMMENTARY_ACTIVITIES.map((a, i) => (
              <li key={a.id} className={styles.service}>
                <span className={cx('mono', styles.serviceIndex)}>{String(i + 1).padStart(2, '0')}</span>
                <h4 className={cx('display', styles.serviceTitle)}>{a.title[lang]}</h4>
                {a.description && <p className={styles.serviceDesc}>{a.description[lang]}</p>}
              </li>
            ))}
          </ul>
        </SubBlock>

        {/* Prestations */}
        <SubBlock label={t('commentatorPage.services')}>
          <DataState query={services} isEmpty={(s) => s.length === 0} loading={<SkeletonGrid count={3} ratio="3 / 2" />}>
            {(list) => (
              <ul role="list" className={styles.services}>
                {list.map((s, i) => (
                  <li key={s.id} className={styles.service}>
                    <span className={cx('mono', styles.serviceIndex)}>{String(i + 1).padStart(2, '0')}</span>
                    <h4 className={cx('display', styles.serviceTitle)}>{s.title}</h4>
                    {s.description && <p className={styles.serviceDesc}>{s.description}</p>}
                    {s.deliverables.length > 0 && (
                      <ul className={styles.deliverables}>
                        {s.deliverables.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </DataState>
        </SubBlock>

        {/* Compétitions commentées */}
        <SubBlock label={t('commentatorPage.events')}>
          {disciplines.length > 0 && (
            <ul className={styles.disciplines} aria-label={t('commentatorPage.disciplines')}>
              {disciplines.map((d) => (
                <li key={d} className={cx('display', styles.discipline)}>
                  {d}
                </li>
              ))}
            </ul>
          )}
          <DataState query={events} isEmpty={(e) => e.length === 0} loading={<Skeleton height="16rem" />}>
            {(list) => (
              <ol className={styles.events}>
                {list.map((e) => (
                  <li key={e.id} className={styles.event}>
                    <div className={styles.eventHead}>
                      <span className={cx('mono', styles.eventDate)}>
                        {e.eventDate ? formatDate(lang, e.eventDate, 'month') : '—'}
                      </span>
                      <div className={styles.eventMain}>
                        <h4 className={cx('display', styles.eventName)}>{e.eventName}</h4>
                        <p className={cx('mono', styles.eventMeta)}>
                          {[e.promotion, e.broadcaster, [e.city, e.country].filter(Boolean).join(', ')].filter(Boolean).join(' · ')}
                        </p>
                      </div>
                      <span className={cx('mono', styles.eventRole)}>{t(`enums.commentaryRole.${e.role}`)}</span>
                    </div>
                    {e.description && <p className={styles.eventDesc}>{e.description}</p>}
                  </li>
                ))}
              </ol>
            )}
          </DataState>
        </SubBlock>

        {/* Extraits vidéo / audio */}
        {(withVideo.length > 0 || withAudio.length > 0) && (
          <SubBlock label={t('commentatorPage.media')}>
            <div className={styles.extracts}>
              {withVideo.map((e) => (
                <figure key={e.id} className={styles.extract}>
                  <VideoBlock url={e.videoUrl!} poster={e.cover?.url} title={e.eventName} />
                  <figcaption className={cx('mono', styles.extractCaption)}>{e.eventName}</figcaption>
                </figure>
              ))}
              {withAudio.map((e) => (
                <figure key={e.id} className={styles.extract}>
                  <p className={cx('mono', styles.audioLabel)}>{t('commentatorPage.listen')}</p>
                  <audio className={styles.audio} src={e.audioUrl!} controls preload="none" />
                  <figcaption className={cx('mono', styles.extractCaption)}>{e.eventName}</figcaption>
                </figure>
              ))}
            </div>
          </SubBlock>
        )}
      </Section>

      {/* 02 — Sous-catégorie : Conférencier */}
      <Section index="02" label={t('consultantPage.catSpeaker')} tone="elevated" divider aria-labelledby="cat-speaker">
        <CategoryHead id="cat-speaker" title={t('consultantPage.catSpeaker')} lead={t('consultantPage.catSpeakerLead')} />

        {/* Présentation */}
        <SubBlock label={t('consultantPage.presentation')}>
          <RichText text={LOCAL_SPEAKER_INTRO[lang]} className={styles.speakerText} />
        </SubBlock>

        {/* Interventions */}
        <SubBlock label={t('consultantPage.interventions')}>
          <ul className={styles.interventions}>
            {LOCAL_SPEAKER_INTERVENTIONS.map((i) => (
              <li key={i.id} className={styles.intervention}>
                <span className={cx('display', styles.interventionTitle)}>{i.title[lang]}</span>
                {i.description && <span className={styles.interventionDesc}>{i.description[lang]}</span>}
              </li>
            ))}
          </ul>
        </SubBlock>

        {/* Prestations proposées */}
        <SubBlock label={t('consultantPage.speakerServices')}>
          <ul role="list" className={styles.services}>
            {LOCAL_SPEAKER_SERVICES.map((s, i) => (
              <li key={s.id} className={styles.service}>
                <span className={cx('mono', styles.serviceIndex)}>{String(i + 1).padStart(2, '0')}</span>
                <h4 className={cx('display', styles.serviceTitle)}>{s.title[lang]}</h4>
                {s.description && <p className={styles.serviceDesc}>{s.description[lang]}</p>}
              </li>
            ))}
          </ul>
        </SubBlock>
      </Section>

      {/* 03 — Booking */}
      <Section index="03" label={t('commentatorPage.book')} tone="elevated" aria-labelledby="booking-title">
        <div className={styles.booking}>
          <div>
            <Heading id="booking-title" size="2xl">
              {t('commentatorPage.book')}
            </Heading>
            <p className={styles.bookingBody}>{t('commentatorPage.bookBody')}</p>
            {bookingMail && (
              <Button href={`mailto:${bookingMail}`} variant="ghost" icon={null} className={styles.bookingMail}>
                {bookingMail}
              </Button>
            )}
          </div>
          <BookingForm services={(services.data ?? []).map((s) => ({ id: s.id, title: s.title }))} />
        </div>
      </Section>
    </>
  );
}
