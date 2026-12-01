import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Dumbbell, Home, MapPin } from 'lucide-react';
import { useSiteSettings } from '@/contexts/SiteSettingsContext';
import { useLang } from '@/hooks/useLang';
import { useServiceQuery } from '@/hooks/useServiceQuery';
import { listPerformanceContents } from '@/services/editorial';
import { listGymCoaches, listGymMemberships, listGymSchedules, listGymServices } from '@/services/editorial';
import { listMedia } from '@/services/media';
import { PAGE_HERO_IMAGES } from '@/config/media';
import { formatPrice } from '@/utils/format';
import { gymJsonLd } from '@/utils/jsonLd';
import { localePath } from '@/routes/paths';
import { cx } from '@/utils/cx';
import { Seo } from '@/components/system/Seo/Seo';
import { DataState } from '@/components/data/DataState/DataState';
import { RichText } from '@/components/data/RichText/RichText';
import { Skeleton, SkeletonGrid } from '@/components/data/Skeleton/Skeleton';
import { GymRegistrationForm } from '@/features/forms/GymRegistrationForm';
import { Button } from '@/components/ui/Button/Button';
import { Heading } from '@/components/ui/Heading/Heading';
import { PageHero } from '@/components/ui/PageHero/PageHero';
import { Section } from '@/components/ui/Section/Section';
import { RevealImage } from '@/components/motion/RevealImage/RevealImage';
import { MediaGallery } from '@/components/sections/MediaGallery/MediaGallery';
import { VideoBlock } from '@/components/sections/VideoBlock/VideoBlock';
import type { GymServiceKind } from '@/types/domain';
import gymStyles from '@/pages/gym/GymPage.module.css';
import perfStyles from '@/pages/performance/PerformancePage.module.css';

const SERVICE_GROUPS: Array<{ kind: GymServiceKind; index: string; key: 'disciplines' | 'classes' | 'equipment' }> = [
  { kind: 'discipline', index: '06', key: 'disciplines' },
  { kind: 'class', index: '07', key: 'classes' },
  { kind: 'equipment', index: '08', key: 'equipment' },
];

/** Icônes des prestations de coaching connues (les prestations admin restent sans icône dédiée). */
const SERVICE_ICONS: Record<string, typeof Home> = {
  'coaching-domicile': Home,
  'coaching-salle': Dumbbell,
  'coaching-aura': MapPin,
};

const DAYS = [1, 2, 3, 4, 5, 6, 7] as const;

export default function CoachPage() {
  const { t } = useTranslation();
  const lang = useLang();
  const settings = useSiteSettings();

  const contents = useServiceQuery(() => listPerformanceContents(lang), [lang]);
  const coaching = useServiceQuery(() => listGymServices(lang, 'service'), [lang]);
  const videos = useServiceQuery(() => listMedia(lang, { kind: 'video', limit: 6 }), [lang]);
  const trainingGallery = useServiceQuery(() => listMedia(lang, { kind: 'image', category: 'training', limit: 8 }), [lang]);
  const services = useServiceQuery(() => listGymServices(lang), [lang]);
  const schedules = useServiceQuery(() => listGymSchedules(lang), [lang]);
  const coaches = useServiceQuery(() => listGymCoaches(lang), [lang]);
  const memberships = useServiceQuery(() => listGymMemberships(lang), [lang]);
  const gymGallery = useServiceQuery(() => listMedia(lang, { kind: 'image', category: 'gym', limit: 8 }), [lang]);

  const items = contents.status === 'success' ? contents.data : [];
  const advice = items.filter((c) => c.category === 'advice');
  const pillars = items.filter((c) => c.category !== 'advice');

  const gym = settings?.gym;
  const addressLines = [gym?.address, [gym?.postalCode, gym?.city].filter(Boolean).join(' '), gym?.country].filter(Boolean);
  const hasLocation = addressLines.length > 0 || gym?.openingHours || gym?.mapsUrl;

  return (
    <>
      <Seo
        title={t('pages.coach.title')}
        description={t('pages.coach.intro')}
        jsonLd={gymJsonLd(settings, typeof window !== 'undefined' ? window.location.href : '')}
      />
      <PageHero index="02" label={t('nav.coach')} title={t('pages.coach.title')} intro={t('pages.coach.intro')} image={PAGE_HERO_IMAGES.coach} />

      {/* 01 — Vidéo de la salle (seulement si configurée) */}
      {gym?.heroVideo && (
        <Section index="01" label={gym?.name ?? t('nav.gym')} spacing="tight" aria-label={gym?.name ?? t('nav.gym')}>
          <VideoBlock url={gym.heroVideo} poster={gym.heroPoster} title={gym.name ?? t('nav.gym')} />
        </Section>
      )}

      {/* 02 — Histoire */}
      {gym?.story && (
        <Section index="02" label={t('gymPage.story')} divider={!gym.heroVideo} aria-labelledby="gym-story">
          <div className={gymStyles.story}>
            <Heading id="gym-story" size="xl" className={gymStyles.storyTitle}>
              {t('gymPage.story')}
            </Heading>
            <RichText text={gym.story} />
          </div>
        </Section>
      )}

      {/* 03 — Prestations de coaching : domicile, salle, Aura Gym */}
      <Section
        index="03"
        label={t('coachPage.services')}
        divider={Boolean(gym?.heroVideo || gym?.story)}
        aria-labelledby="services-title"
      >
        <Heading id="services-title" size="2xl" className={gymStyles.blockTitle}>
          {t('coachPage.services')}
        </Heading>
        <p className={perfStyles.lead}>{t('coachPage.servicesLead')}</p>
        <DataState query={coaching} isEmpty={(s) => s.length === 0} loading={<SkeletonGrid count={3} ratio="3 / 2" />}>
          {(list) => (
            <ul role="list" className={gymStyles.services}>
              {list.map((s, i) => {
                const Icon = SERVICE_ICONS[s.slug];
                return (
                  <li key={s.id} className={gymStyles.service}>
                    <p className={cx('mono', gymStyles.serviceLevel)}>
                      {Icon ? <Icon size={14} aria-hidden="true" /> : null} {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className={cx('display', gymStyles.serviceTitle)}>{s.title}</h3>
                    {s.description && <p className={gymStyles.serviceDesc}>{s.description}</p>}
                  </li>
                );
              })}
            </ul>
          )}
        </DataState>
        <div className={gymStyles.servicesCta}>
          <Button href={localePath(lang, 'contact')}>{t('coachPage.bookCta')}</Button>
        </div>
      </Section>

      {/* 04 — Les piliers : contenus éditoriaux de la base */}
      <Section index="04" label={t('performancePage.pillars')} spacing="tight" aria-label={t('performancePage.pillars')}>
        <DataState query={contents} isEmpty={(c) => c.length === 0} loading={<Skeleton height="24rem" />}>
          {() => (
            <div className={perfStyles.pillars}>
              {pillars.map((c, i) => (
                <article key={c.id} className={cx(perfStyles.pillar, i % 2 === 1 && perfStyles.pillarFlip)}>
                  <div className={perfStyles.pillarText}>
                    <p className={cx('mono', perfStyles.pillarMeta)}>
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      <span>{t(`enums.performanceCategory.${c.category}`)}</span>
                    </p>
                    <h2 className={cx('display', perfStyles.pillarTitle)}>{c.title}</h2>
                    {c.excerpt && <p className={perfStyles.pillarExcerpt}>{c.excerpt}</p>}
                    {c.body && <RichText text={c.body} className={perfStyles.pillarBody} />}
                  </div>
                  <div className={perfStyles.pillarMedia}>
                    {c.videoUrl ? (
                      <VideoBlock url={c.videoUrl} poster={c.cover?.url} title={c.title} />
                    ) : (
                      <RevealImage src={c.cover?.url} alt={c.cover?.alt || c.title} placeholderLabel={t('media.placeholder')} ratio="4 / 5" />
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </DataState>
      </Section>

      {/* 05 — Conseils (catégorie dédiée, affichage distinct) */}
      {advice.length > 0 && (
        <Section index="05" label={t('performancePage.advice')} tone="elevated" aria-labelledby="advice-title">
          <Heading id="advice-title" size="2xl" className={perfStyles.blockTitle}>
            {t('performancePage.advice')}
          </Heading>
          <ul role="list" className={perfStyles.advice}>
            {advice.map((c) => (
              <li key={c.id} className={perfStyles.adviceItem}>
                <h3 className={cx('display', perfStyles.adviceTitle)}>{c.title}</h3>
                {c.excerpt && <p className={perfStyles.adviceExcerpt}>{c.excerpt}</p>}
                {c.body && <RichText text={c.body} />}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* 05–07 — Disciplines / Cours / Équipements */}
      {SERVICE_GROUPS.map((group) => (
        <Section key={group.kind} index={group.index} label={t(`gymPage.${group.key}`)} divider aria-labelledby={`gym-${group.kind}`}>
          <Heading id={`gym-${group.kind}`} size="2xl" className={gymStyles.blockTitle}>
            {t(`gymPage.${group.key}`)}
          </Heading>
          <DataState
            query={services}
            isEmpty={(s) => !s.some((x) => x.kind === group.kind)}
            loading={<SkeletonGrid count={3} ratio="3 / 2" />}
          >
            {(list) => (
              <ul role="list" className={gymStyles.services}>
                {list
                  .filter((s) => s.kind === group.kind)
                  .map((s) => (
                    <li key={s.id} className={gymStyles.service}>
                      <p className={cx('mono', gymStyles.serviceLevel)}>{t(`enums.level.${s.level}`)}</p>
                      <h3 className={cx('display', gymStyles.serviceTitle)}>{s.title}</h3>
                      {s.description && <p className={gymStyles.serviceDesc}>{s.description}</p>}
                    </li>
                  ))}
              </ul>
            )}
          </DataState>
        </Section>
      ))}

      {/* 09 — Horaires */}
      <Section index="09" label={t('gymPage.schedule')} tone="elevated" aria-labelledby="schedule-title">
        <Heading id="schedule-title" size="2xl" className={gymStyles.blockTitle}>
          {t('gymPage.schedule')}
        </Heading>
        <DataState query={schedules} isEmpty={(s) => s.length === 0} emptyTitle={t('gymPage.noSchedule')} loading={<Skeleton height="14rem" />}>
          {(slots) => (
            <ol className={gymStyles.schedule}>
              {DAYS.map((day) => {
                const daySlots = slots.filter((s) => s.dayOfWeek === day);
                if (daySlots.length === 0) return null;
                return (
                  <li key={day} className={gymStyles.day}>
                    <span className={cx('display', gymStyles.dayName)}>{t(`enums.days.${day}`)}</span>
                    <ul className={gymStyles.slots}>
                      {daySlots.map((s) => (
                        <li key={s.id} className={gymStyles.slot}>
                          <span className="mono">
                            {s.startsAt} — {s.endsAt}
                          </span>
                          <span className={gymStyles.slotLabel}>{s.label}</span>
                          <span className={cx('mono', gymStyles.slotMeta)}>
                            {[s.coachName, s.room, s.level && t(`enums.level.${s.level}`)].filter(Boolean).join(' · ')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          )}
        </DataState>
      </Section>

      {/* 10 — Coachs */}
      <Section index="10" label={t('gymPage.coaches')} divider aria-labelledby="coaches-title">
        <Heading id="coaches-title" size="2xl" className={gymStyles.blockTitle}>
          {t('gymPage.coaches')}
        </Heading>
        <DataState query={coaches} isEmpty={(c) => c.length === 0}>
          {(list) => (
            <ul role="list" className={gymStyles.coaches}>
              {list.map((c) => (
                <li key={c.id} className={gymStyles.coach}>
                  <div className={gymStyles.coachPhoto}>
                    {c.photo ? <img src={c.photo.url} alt={c.photo.alt || c.fullName} loading="lazy" decoding="async" /> : <span className={gymStyles.coachPlaceholder} aria-hidden="true" />}
                  </div>
                  <div className={gymStyles.coachBody}>
                    <h3 className={cx('display', gymStyles.coachName)}>{c.fullName}</h3>
                    {c.role && <p className={cx('mono', gymStyles.coachRole)}>{c.role}</p>}
                    {c.specialties.length > 0 && (
                      <ul className={gymStyles.specialties}>
                        {c.specialties.map((sp) => (
                          <li key={sp} className="mono">
                            {sp}
                          </li>
                        ))}
                      </ul>
                    )}
                    {c.bio && <p className={gymStyles.coachBio}>{c.bio}</p>}
                    {c.instagramUrl && (
                      <a href={c.instagramUrl} target="_blank" rel="noopener noreferrer" className={cx('mono', gymStyles.coachInsta)}>
                        Instagram <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </DataState>
      </Section>

      {/* 11 — Formules */}
      <Section index="11" label={t('gymPage.memberships')} tone="elevated" aria-labelledby="memberships-title">
        <Heading id="memberships-title" size="2xl" className={gymStyles.blockTitle}>
          {t('gymPage.memberships')}
        </Heading>
        <DataState query={memberships} isEmpty={(m) => m.length === 0}>
          {(list) => (
            <ul role="list" className={gymStyles.memberships}>
              {list.map((m) => (
                <li key={m.id} className={cx(gymStyles.membership, m.isFeatured && gymStyles.featured)}>
                  {m.isFeatured && <span className={cx('mono', gymStyles.featuredTag)}>★</span>}
                  <h3 className={cx('display', gymStyles.membershipName)}>{m.name}</h3>
                  <p className={gymStyles.price}>
                    {m.priceCents !== null ? (
                      <>
                        <span className={cx('display', gymStyles.priceValue)}>{formatPrice(lang, m.priceCents, m.currency)}</span>
                        <span className={cx('mono', gymStyles.pricePeriod)}>{t('gymPage.per', { period: t(`enums.billing.${m.billingPeriod}`) })}</span>
                      </>
                    ) : (
                      <span className={cx('display', gymStyles.priceValue, gymStyles.priceOnRequest)}>{t('gymPage.priceOnRequest')}</span>
                    )}
                  </p>
                  {m.description && <p className={gymStyles.membershipDesc}>{m.description}</p>}
                  {m.features.length > 0 && (
                    <ul className={gymStyles.features}>
                      {m.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </DataState>
      </Section>

      {/* 12 — Galerie entraînement */}
      <Section index="12" label={t('performancePage.gallery')} divider aria-labelledby="perf-gallery-title">
        <Heading id="perf-gallery-title" size="2xl" className={perfStyles.blockTitle}>
          {t('performancePage.gallery')}
        </Heading>
        <DataState query={trainingGallery} isEmpty={(g) => g.items.length === 0}>
          {(g) => <MediaGallery items={g.items} layout="grid" />}
        </DataState>
      </Section>

      {/* 13 — Vidéos : entraînements et séances de coaching (seulement si publiées) */}
      <DataState query={videos} isEmpty={(v) => v.items.length === 0} hideWhenEmpty loading={null}>
        {(v) => (
          <Section index="13" label={t('coachPage.videos')} divider aria-labelledby="videos-title">
            <Heading id="videos-title" size="2xl" className={perfStyles.blockTitle}>
              {t('coachPage.videos')}
            </Heading>
            <p className={perfStyles.lead}>{t('coachPage.videosLead')}</p>
            <MediaGallery items={v.items} layout="grid" />
          </Section>
        )}
      </DataState>

      {/* 14 — Galerie de la salle */}
      <Section index="14" label={t('gymPage.gallery')} aria-labelledby="gym-gallery-title">
        <Heading id="gym-gallery-title" size="2xl" className={gymStyles.blockTitle}>
          {t('gymPage.gallery')}
        </Heading>
        <DataState query={gymGallery} isEmpty={(g) => g.items.length === 0}>
          {(g) => <MediaGallery items={g.items} layout="grid" />}
        </DataState>
      </Section>

      {/* 15 — Nous trouver + inscription */}
      <Section index="15" label={t('gymPage.location')} tone="elevated" aria-labelledby="location-title">
        <div className={gymStyles.location}>
          <div className={gymStyles.locationText}>
            <Heading id="location-title" size="2xl" className={gymStyles.locationTitle}>
              {t('gymPage.location')}
            </Heading>
            {hasLocation ? (
              <address className={gymStyles.address}>
                {gym?.name && <strong>{gym.name}</strong>}
                {addressLines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
            ) : (
              <p className={gymStyles.noLocation}>{t('contactPage.noDetails')}</p>
            )}
            {gym?.openingHours && (
              <div className={gymStyles.hours}>
                <p className={cx('mono', gymStyles.hoursLabel)}>{t('gymPage.openingHours')}</p>
                <p>{gym.openingHours}</p>
              </div>
            )}
            {gym?.mapsUrl && (
              <Button href={gym.mapsUrl} variant="ghost" icon={<MapPin size={16} aria-hidden="true" />}>
                {t('gymPage.directions')}
              </Button>
            )}
          </div>
          <div className={gymStyles.join}>
            <Heading size="xl">{t('gymPage.join')}</Heading>
            <p className={gymStyles.joinBody}>{t('gymPage.joinBody')}</p>
            <GymRegistrationForm
              memberships={(memberships.data ?? []).map((m) => ({ id: m.id, name: m.name }))}
              disciplines={(services.data ?? [])
                .filter((s) => s.kind === 'discipline')
                .map((s) => ({ slug: s.slug, label: s.title }))}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
