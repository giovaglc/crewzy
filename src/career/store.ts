import { create } from 'zustand';
import type {
  CareerAppState,
  CareerActions,
  CareerDriver,
  CareerTeam,
  CareerSeason,
  CareerRace,
  CareerRaceResult,
  CareerQualifyingResult,
  CareerContract,
  CareerNews,
} from './types';

function uid(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export const useCareerStore = create<CareerAppState & CareerActions>((set) => ({
  drivers: [],
  teams: [],
  seasons: [],
  races: [],
  contracts: [],
  salaries: [],
  rivalries: [],
  news: [],

  createDriver: (d: Omit<CareerDriver, 'id' | 'createdAt'>) => {
    const driver: CareerDriver = { ...d, id: uid(), createdAt: Date.now() };
    set((s: CareerAppState) => ({ drivers: [...s.drivers, driver] }));
    return driver;
  },

  updateDriver: (id: string, patch: Partial<CareerDriver>) => {
    set((s: CareerAppState) => ({
      drivers: s.drivers.map((dr: CareerDriver) => (dr.id === id ? { ...dr, ...patch } : dr)),
    }));
  },

  deleteDriver: (id: string) => {
    set((s: CareerAppState) => ({ drivers: s.drivers.filter((dr: CareerDriver) => dr.id !== id) }));
  },

  createTeam: (t: Omit<CareerTeam, 'id' | 'createdAt'>) => {
    const team: CareerTeam = { ...t, id: uid(), createdAt: Date.now() };
    set((s: CareerAppState) => ({ teams: [...s.teams, team] }));
    return team;
  },

  createSeason: (s: Omit<CareerSeason, 'id' | 'createdAt'>) => {
    const season: CareerSeason = { ...s, id: uid(), createdAt: Date.now() };
    set((st: CareerAppState) => ({ seasons: [...st.seasons, season] }));
    return season;
  },

  createRace: (r: Omit<CareerRace, 'id'>) => {
    const race: CareerRace = { ...r, id: uid(), results: [], qualifyingResults: [] };
    set((st: CareerAppState) => ({ races: [...st.races, race] }));
    return race;
  },

  saveRaceResults: (raceId: string, results: CareerRaceResult[]) => {
    set((st: CareerAppState) => ({
      races: st.races.map((r: CareerRace) =>
        r.id === raceId ? { ...r, results, status: 'finished' as const } : r
      ),
    }));
  },

  saveQualifyingResults: (raceId: string, results: CareerQualifyingResult[]) => {
    set((st: CareerAppState) => ({
      races: st.races.map((r: CareerRace) =>
        r.id === raceId ? { ...r, qualifyingResults: results } : r
      ),
    }));
  },

  signContract: (c: Omit<CareerContract, 'id'>) => {
    const contract: CareerContract = { ...c, id: uid() };
    set((st: CareerAppState) => ({ contracts: [...st.contracts, contract] }));
    return contract;
  },

  addNews: (n: Omit<CareerNews, 'id' | 'createdAt'>) => {
    const news: CareerNews = { ...n, id: uid(), createdAt: Date.now() };
    set((st: CareerAppState) => ({ news: [news, ...st.news] }));
  },

  loadCareerData: async () => {
    // Placeholder para carga desde Supabase en modo cloud
  },
}));