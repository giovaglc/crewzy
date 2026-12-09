import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store';
import { hasSupabase } from './config';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import Onboarding from './pages/Onboarding';
import Auth from './pages/Auth';
import Birthday from './pages/Birthday';
import MeetupDetail from './pages/MeetupDetail';
import CareerHome from './pages/CareerHome';
import CreateDriver from './pages/CreateDriver';
import CareerDriver from './pages/CareerDriver';
import CareerSeasons from './pages/CareerSeasons';
import CareerSeason from './pages/CareerSeason';
import CreateRace from './pages/CreateRace';
import CareerRace from './pages/CareerRace';
import CareerTeams from './pages/CareerTeams';
import CareerMarket from './pages/CareerMarket';
import CareerNews from './pages/CareerNews';
import CareerModes from './pages/CareerModes';
import CareerSettings from './pages/CareerSettings';

const Home = lazy(() => import('./pages/Home'));
const GroupDetail = lazy(() => import('./pages/GroupDetail'));
const PlanDetail = lazy(() => import('./pages/PlanDetail'));
const ChampionshipDetail = lazy(() => import('./pages/ChampionshipDetail'));
const Bets = lazy(() => import('./pages/Bets'));
const BetDetail = lazy(() => import('./pages/BetDetail'));
const Profile = lazy(() => import('./pages/Profile'));
const Legal = lazy(() => import('./pages/Legal'));

export default function App() {
  const initAuth = useStore((s) => s.initAuth);
  const authLoading = useStore((s) => s.authLoading);
  const session = useStore((s) => s.session);
  const currentUser = useStore((s) => s.currentUser);
  const theme = useStore((s) => s.theme);
  const reduceMotion = useStore((s) => s.reduceMotion);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  // Apply the saved theme (system / light / dark) to the document.
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: light)');

    const apply = () => {
      const resolved = theme === 'system' ? (media.matches ? 'light' : 'dark') : theme;
      root.dataset.theme = resolved;
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', resolved === 'light' ? '#f2f2f5' : '#0a0a0b');
      document
        .querySelector('meta[name="apple-mobile-web-app-status-bar-style"]')
        ?.setAttribute('content', resolved === 'light' ? 'default' : 'black-translucent');
    };

    apply();
    if (theme === 'system') {
      media.addEventListener('change', apply);
      return () => media.removeEventListener('change', apply);
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion);
  }, [reduceMotion]);

  if (authLoading) return <Splash />;

  // Cloud mode
  if (hasSupabase) {
    if (!session || !currentUser) {
      const currentPath = window?.location?.pathname ?? '';
      if (currentPath !== '/birthday') {
        return <Auth />;
      }
    }
  } else {
    // Local mode
    if (!currentUser) {
      const currentPath = window?.location?.pathname ?? '';
      if (currentPath !== '/birthday') {
        return (
          <Routes>
            <Route path="*" element={<Onboarding />} />
          </Routes>
        );
      }
    }
  }

  return (
    <ErrorBoundary>
      <Suspense fallback={<Splash />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/groups/:id" element={<GroupDetail />} />
            <Route path="/plans/:id" element={<PlanDetail />} />
            <Route path="/championships/:id" element={<ChampionshipDetail />} />
            <Route path="/groups/:id/bets" element={<Bets />} />
            <Route path="/bets/:id" element={<BetDetail />} />
            <Route path="/meetups/:id" element={<MeetupDetail />} />
            <Route path="/career" element={<CareerHome />} />
            <Route path="/career/modes" element={<CareerModes />} />
            <Route path="/career/mode/:id" element={<CareerHome />} />
            <Route path="/career/settings" element={<CareerSettings />} />
            <Route path="/career/create-driver" element={<CreateDriver />} />
            <Route path="/career/driver/:id" element={<CareerDriver />} />
            <Route path="/career/seasons" element={<CareerSeasons />} />
            <Route path="/career/season/:id" element={<CareerSeason />} />
            <Route path="/career/race/create" element={<CreateRace />} />
            <Route path="/career/race/:id" element={<CareerRace />} />
            <Route path="/career/teams" element={<CareerTeams />} />
            <Route path="/career/market" element={<CareerMarket />} />
            <Route path="/career/news" element={<CareerNews />} />
            <Route path="/career/modes" element={<CareerModes />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/birthday" element={<Birthday />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

function Splash() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5">
      <div className="splash-mark flex h-20 w-20 items-center justify-center rounded-[22px] bg-zinc-200 text-4xl font-bold text-zinc-900 shadow-lg">
        C
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-lg font-semibold tracking-tight text-zinc-100">Crewzy</span>
        <span className="text-sm text-zinc-500">Cargando…</span>
      </div>
      <div className="mt-2 h-1 w-24 overflow-hidden rounded-full bg-zinc-800">
        <div className="h-full w-1/3 animate-pulse rounded-full bg-zinc-400" />
      </div>
    </div>
  );
}
