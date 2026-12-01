import { lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router';
import { AppLayout } from '@/components/layout/AppLayout/AppLayout';
import { LangLayout } from './LangLayout';
import { RootRedirect } from './RootRedirect';
import { ROUTES } from './paths';

// Code splitting par route.
const HomePage = lazy(() => import('@/pages/home/HomePage'));
const ChampionPage = lazy(() => import('@/pages/champion/ChampionPage'));
const CoachPage = lazy(() => import('@/pages/coach/CoachPage'));
const ConsultantPage = lazy(() => import('@/pages/consultant/ConsultantPage'));
const FightDetailPage = lazy(() => import('@/pages/fights/FightDetailPage'));
const NewsPage = lazy(() => import('@/pages/news/NewsPage'));
const NewsDetailPage = lazy(() => import('@/pages/news/NewsDetailPage'));
const MediaPage = lazy(() => import('@/pages/media/MediaPage'));
const SponsorsPage = lazy(() => import('@/pages/sponsors/SponsorsPage'));
const ContactPage = lazy(() => import('@/pages/contact/ContactPage'));
const LegalPage = lazy(() => import('@/pages/legal/LegalPage'));
const NotFoundPage = lazy(() => import('@/pages/notFound/NotFoundPage'));

/** Ancienne URL → nouvelle rubrique (même langue). */
function LegacyRedirect({ to }: { to: string }) {
  const { lang } = useParams();
  return <Navigate to={`/${lang}/${to}`} replace />;
}
// Back-office (hors préfixe de langue).
const AdminRoot = lazy(() => import('@/pages/admin/AdminRoot'));
const AdminLayout = lazy(() => import('@/pages/admin/AdminLayout'));
const AdminLoginPage = lazy(() => import('@/pages/admin/LoginPage'));
const AdminDashboardPage = lazy(() => import('@/pages/admin/DashboardPage'));
const AdminRequestsPage = lazy(() => import('@/pages/admin/RequestsPage'));
const AdminResourceListPage = lazy(() => import('@/pages/admin/ResourceListPage'));
const AdminResourceEditPage = lazy(() => import('@/pages/admin/ResourceEditPage'));
const AdminSettingsPage = lazy(() => import('@/pages/admin/SettingsPage'));

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<RootRedirect />} />
        <Route path="admin" element={<AdminRoot />}>
          <Route path="login" element={<AdminLoginPage />} />
          <Route element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="demandes" element={<AdminRequestsPage />} />
            <Route path="contenus/:resource" element={<AdminResourceListPage />} />
            <Route path="contenus/:resource/nouveau" element={<AdminResourceEditPage />} />
            <Route path="contenus/:resource/:id" element={<AdminResourceEditPage />} />
            <Route path="reglages" element={<AdminSettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
        <Route path=":lang" element={<LangLayout />}>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path={ROUTES.champion} element={<ChampionPage />} />
            <Route path={ROUTES.coach} element={<CoachPage />} />
            <Route path={ROUTES.consultant} element={<ConsultantPage />} />
            <Route path={`${ROUTES.fights}/:slug`} element={<FightDetailPage />} />
            <Route path={ROUTES.fights} element={<LegacyRedirect to={ROUTES.champion} />} />
            <Route path={ROUTES.performance} element={<LegacyRedirect to={ROUTES.coach} />} />
            <Route path={ROUTES.gym} element={<LegacyRedirect to={ROUTES.coach} />} />
            <Route path={ROUTES.commentator} element={<LegacyRedirect to={ROUTES.consultant} />} />
            <Route path={ROUTES.news} element={<NewsPage />} />
            <Route path={`${ROUTES.news}/:slug`} element={<NewsDetailPage />} />
            <Route path={ROUTES.media} element={<MediaPage />} />
            <Route path={ROUTES.sponsors} element={<SponsorsPage />} />
            <Route path="sponsors" element={<LegacyRedirect to={ROUTES.sponsors} />} />
            <Route path={ROUTES.contact} element={<ContactPage />} />
            <Route path={ROUTES.legal} element={<LegalPage page="legal" />} />
            <Route path={ROUTES.privacy} element={<LegalPage page="privacy" />} />
            <Route path={ROUTES.cookies} element={<LegalPage page="cookies" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
