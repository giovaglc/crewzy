import { create } from 'zustand';
import type {
  CareerAppState,
  CareerActions,
  CareerDriver,
  CareerTeam,
  CareerSeason,
  CareerRace,
  CareerContract,
  CareerSalary,
  CareerRivalry,
  CareerNews,
  CareerSettings,
  CareerMode,
  CareerGame,
  DriverTier,
  AIDifficulty,
} from './types';

function uid(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// Pilotos F1 2022 reales
const F1_2022_DRIVERS = [
  { name: 'Max Verstappen', number: 1, nationality: 'Países Bajos', tier: 'f1' as DriverTier, team: 'Red Bull Racing' },
  { name: 'Sergio Pérez', number: 11, nationality: 'México', tier: 'f1' as DriverTier, team: 'Red Bull Racing' },
  { name: 'Charles Leclerc', number: 16, nationality: 'Mónaco', tier: 'f1' as DriverTier, team: 'Ferrari' },
  { name: 'Carlos Sainz', number: 55, nationality: 'España', tier: 'f1' as DriverTier, team: 'Ferrari' },
  { name: 'Lewis Hamilton', number: 44, nationality: 'Reino Unido', tier: 'f1' as DriverTier, team: 'Mercedes' },
  { name: 'George Russell', number: 63, nationality: 'Reino Unido', tier: 'f1' as DriverTier, team: 'Mercedes' },
  { name: 'Lando Norris', number: 4, nationality: 'Reino Unido', tier: 'f1' as DriverTier, team: 'McLaren' },
  { name: 'Daniel Ricciardo', number: 3, nationality: 'Australia', tier: 'f1' as DriverTier, team: 'McLaren' },
  { name: 'Fernando Alonso', number: 14, nationality: 'España', tier: 'f1' as DriverTier, team: 'Alpine' },
  { name: 'Esteban Ocon', number: 31, nationality: 'Francia', tier: 'f1' as DriverTier, team: 'Alpine' },
  { name: 'Valtteri Bottas', number: 77, nationality: 'Finlandia', tier: 'f1' as DriverTier, team: 'Alfa Romeo' },
  { name: 'Guanyu Zhou', number: 24, nationality: 'China', tier: 'f1' as DriverTier, team: 'Alfa Romeo' },
  { name: 'Mick Schumacher', number: 47, nationality: 'Alemania', tier: 'f1' as DriverTier, team: 'Haas' },
  { name: 'Kevin Magnussen', number: 20, nationality: 'Dinamarca', tier: 'f1' as DriverTier, team: 'Haas' },
  { name: 'Sebastian Vettel', number: 5, nationality: 'Alemania', tier: 'f1' as DriverTier, team: 'Aston Martin' },
  { name: 'Lance Stroll', number: 18, nationality: 'Canadá', tier: 'f1' as DriverTier, team: 'Aston Martin' },
  { name: 'Pierre Gasly', number: 10, nationality: 'Francia', tier: 'f1' as DriverTier, team: 'AlphaTauri' },
  { name: 'Yuki Tsunoda', number: 22, nationality: 'Japón', tier: 'f1' as DriverTier, team: 'AlphaTauri' },
  { name: 'Nicholas Latifi', number: 6, nationality: 'Canadá', tier: 'f1' as DriverTier, team: 'Williams' },
  { name: 'Alex Albon', number: 23, nationality: 'Tailandia', tier: 'f1' as DriverTier, team: 'Williams' },
];

const F1_2022_TEAMS = [
  { name: 'Red Bull Racing', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Ferrari', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Mercedes', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'McLaren', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Alpine', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Alfa Romeo', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Haas', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Aston Martin', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'AlphaTauri', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Williams', tier: 'f1' as DriverTier, budget: 145000000 },
];

const F1_2023_DRIVERS = [
  { name: 'Max Verstappen', number: 1, nationality: 'Países Bajos', tier: 'f1' as DriverTier, team: 'Red Bull Racing' },
  { name: 'Sergio Pérez', number: 11, nationality: 'México', tier: 'f1' as DriverTier, team: 'Red Bull Racing' },
  { name: 'Charles Leclerc', number: 16, nationality: 'Mónaco', tier: 'f1' as DriverTier, team: 'Ferrari' },
  { name: 'Carlos Sainz', number: 55, nationality: 'España', tier: 'f1' as DriverTier, team: 'Ferrari' },
  { name: 'Lewis Hamilton', number: 44, nationality: 'Reino Unido', tier: 'f1' as DriverTier, team: 'Mercedes' },
  { name: 'George Russell', number: 63, nationality: 'Reino Unido', tier: 'f1' as DriverTier, team: 'Mercedes' },
  { name: 'Lando Norris', number: 4, nationality: 'Reino Unido', tier: 'f1' as DriverTier, team: 'McLaren' },
  { name: 'Oscar Piastri', number: 81, nationality: 'Australia', tier: 'f1' as DriverTier, team: 'McLaren' },
  { name: 'Fernando Alonso', number: 14, nationality: 'España', tier: 'f1' as DriverTier, team: 'Aston Martin' },
  { name: 'Lance Stroll', number: 18, nationality: 'Canadá', tier: 'f1' as DriverTier, team: 'Aston Martin' },
  { name: 'Esteban Ocon', number: 31, nationality: 'Francia', tier: 'f1' as DriverTier, team: 'Alpine' },
  { name: 'Pierre Gasly', number: 10, nationality: 'Francia', tier: 'f1' as DriverTier, team: 'Alpine' },
  { name: 'Valtteri Bottas', number: 77, nationality: 'Finlandia', tier: 'f1' as DriverTier, team: 'Alfa Romeo' },
  { name: 'Guanyu Zhou', number: 24, nationality: 'China', tier: 'f1' as DriverTier, team: 'Alfa Romeo' },
  { name: 'Alexander Albon', number: 23, nationality: 'Tailandia', tier: 'f1' as DriverTier, team: 'Williams' },
  { name: 'Daniel Ricciardo', number: 3, nationality: 'Australia', tier: 'f1' as DriverTier, team: 'Williams' },
  { name: 'Kevin Magnussen', number: 20, nationality: 'Dinamarca', tier: 'f1' as DriverTier, team: 'Haas' },
  { name: 'Nico Hülkenberg', number: 27, nationality: 'Alemania', tier: 'f1' as DriverTier, team: 'Haas' },
  { name: 'Yuki Tsunoda', number: 22, nationality: 'Japón', tier: 'f1' as DriverTier, team: 'AlphaTauri' },
  { name: 'Jules Bianchi', number: 9, nationality: 'Italia', tier: 'f1' as DriverTier, team: 'AlphaTauri' },
];

const F1_2023_TEAMS = [
  { name: 'Red Bull Racing', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Ferrari', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Mercedes', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'McLaren', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Aston Martin', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Alpine', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Alfa Romeo', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Williams', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'Haas', tier: 'f1' as DriverTier, budget: 145000000 },
  { name: 'AlphaTauri', tier: 'f1' as DriverTier, budget: 145000000 },
];

const AI_FIRST_NAMES = ['Carlos', 'Lewis', 'Max', 'Charles', 'Lando', 'Fernando', 'Valtteri', 'Daniel', 'Esteban', 'Pierre', 'Yuki', 'Kimi', 'Sebastian', 'Romain', 'Nico', 'Jenson', 'Mark', 'Felipe', 'Daniel', 'Robert'];
const AI_LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Rodriguez', 'Wilson', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Hernandez', 'Moore', 'Martin', 'Jackson', 'Thompson', 'White'];
const AI_NATIONALITIES = ['Reino Unido', 'Alemania', 'Francia', 'Italia', 'España', 'Brasil', 'Australia', 'Finlandia', 'Suecia', 'Noruega', 'Dinamarca', 'Suiza', 'Austria', 'Bélgica', 'Países Bajos'];
const DRIVING_STYLES: ('aggressive' | 'consistent' | 'qualifier' | 'racer')[] = ['aggressive', 'consistent', 'qualifier', 'racer'];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const useCareerStore = create<CareerAppState & CareerActions>((set, get) => ({
  modes: [],
  drivers: [],
  teams: [],
  seasons: [],
  races: [],
  contracts: [],
  salaries: [],
  rivalries: [],
  news: [],
  settings: [],
  activeModeId: null,

  // ---------- MODES ----------
  createMode: (m) => {
    const mode: CareerMode = { ...m, id: uid(), createdAt: Date.now() };
    set((s) => ({ modes: [...s.modes, mode] }));
    if (!get().activeModeId) {
      set({ activeModeId: mode.id });
    }
    return mode;
  },

  deleteMode: (id) => {
    set((s) => ({
      modes: s.modes.filter((m) => m.id !== id),
      drivers: s.drivers.filter((d) => d.modeId !== id),
      teams: s.teams.filter((t) => t.modeId !== id),
      seasons: s.seasons.filter((s) => s.modeId !== id),
      races: s.races.filter((r) => r.modeId !== id),
      contracts: s.contracts.filter((c) => c.modeId !== id),
      salaries: s.salaries.filter((sa) => sa.modeId !== id),
      rivalries: s.rivalries.filter((r) => r.modeId !== id),
      news: s.news.filter((n) => n.modeId !== id),
      settings: s.settings.filter((st) => st.modeId !== id),
      activeModeId: s.activeModeId === id ? null : s.activeModeId,
    }));
  },

  switchMode: (id) => {
    set({ activeModeId: id });
  },

  updateMode: (id, patch) => {
    set((s) => ({ modes: s.modes.map((m) => (m.id === id ? { ...m, ...patch } : m)) }));
  },

  // ---------- DRIVERS ----------
  createDriver: (d) => {
    const driver: CareerDriver = { ...d, id: uid(), createdAt: Date.now() };
    set((s) => ({ drivers: [...s.drivers, driver] }));
    return driver;
  },

  updateDriver: (id, patch) => {
    set((s) => ({ drivers: s.drivers.map((dr) => (dr.id === id ? { ...dr, ...patch } : dr)) }));
  },

  deleteDriver: (id) => {
    set((s) => ({ drivers: s.drivers.filter((dr) => dr.id !== id) }));
  },

  // ---------- TEAMS ----------
  createTeam: (t) => {
    const team: CareerTeam = { ...t, id: uid(), createdAt: Date.now() };
    set((s) => ({ teams: [...s.teams, team] }));
    return team;
  },

  updateTeam: (id, patch) => {
    set((s) => ({ teams: s.teams.map((t) => (t.id === id ? { ...t, ...patch } : t)) }));
  },

  deleteTeam: (id) => {
    set((s) => ({ teams: s.teams.filter((t) => t.id !== id) }));
  },

  // ---------- SEASONS ----------
  createSeason: (s) => {
    const season: CareerSeason = { ...s, id: uid(), createdAt: Date.now() };
    set((st) => ({ seasons: [...st.seasons, season] }));
    return season;
  },

  updateSeason: (id, patch) => {
    set((s) => ({ seasons: s.seasons.map((s) => (s.id === id ? { ...s, ...patch } : s)) }));
  },

  deleteSeason: (id) => {
    set((s) => ({ seasons: s.seasons.filter((s) => s.id !== id) }));
  },

  // ---------- RACES ----------
  createRace: (r) => {
    const race: CareerRace = { ...r, id: uid(), results: [], qualifyingResults: [] };
    set((st) => ({ races: [...st.races, race] }));
    return race;
  },

  saveRaceResults: (raceId, results) => {
    set((st) => ({
      races: st.races.map((r) =>
        r.id === raceId ? { ...r, results, status: 'finished' as const } : r
      ),
    }));
  },

  saveQualifyingResults: (raceId, results) => {
    set((st) => ({
      races: st.races.map((r) =>
        r.id === raceId ? { ...r, qualifyingResults: results } : r
      ),
    }));
  },

  // ---------- CONTRACTS & TRANSFERS ----------
  signContract: (c) => {
    const contract: CareerContract = { ...c, id: uid() };
    set((st) => ({ contracts: [...st.contracts, contract] }));
    return contract;
  },

  terminateContract: (id) => {
    const contract = get().contracts.find((c) => c.id === id);
    if (!contract) return;
    set((s) => ({ contracts: s.contracts.filter((c) => c.id !== id) }));
    const team = get().teams.find((t) => t.id === contract.teamId);
    if (team && (!team.driver1Id || !team.driver2Id)) {
      // Equipo sin titular -> la IA ficha al peor piloto disponible
      get().fillTeamVacancy(team.id, contract.seasonId);
    }
  },

  // La IA no se mueve en el mercado salvo que haya una plaza vacante:
  // ficha al peor piloto (skill más baja) si el presupuesto lo permite.
  fillTeamVacancy: (teamId, seasonId) => {
    const state = get();
    const team = state.teams.find((t) => t.id === teamId);
    if (!team) return;
    const vacant = !team.driver1Id || !team.driver2Id;
    if (!vacant) return;

    const candidates = state.drivers.filter(
      (d) => d.modeId === team.modeId && d.isAI && !d.teamId && d.status === 'free_agent'
    );
    if (candidates.length === 0) return;

    const worst = candidates.reduce((a, b) => (a.skillLevel < b.skillLevel ? a : b));
    const salary = Math.min(Math.round(worst.skillLevel * 100000), team.currentBudget);
    if (salary <= 0) return;

    const driverId = worst.id;
    set((st) => ({
      drivers: st.drivers.map((d) =>
        d.id === driverId ? { ...d, teamId, status: 'active' as const, role: 'driver' as const } : d
      ),
      teams: st.teams.map((t) =>
        t.id === teamId
          ? { ...t, driver1Id: t.driver1Id || driverId, driver2Id: t.driver2Id || driverId }
          : t
      ),
      contracts: [
        ...st.contracts,
        {
          id: uid(),
          modeId: team.modeId,
          driverId,
          teamId,
          seasonId,
          salary,
          startDate: Date.now(),
          endDate: Date.now() + 365 * 24 * 60 * 60 * 1000,
          status: 'active',
        },
      ],
    }));

    get().addNews({
      modeId: team.modeId,
      title: `${worst.name} fichado por ${team.name}`,
      body: `${team.name} cubre la plaza vacante fichando a ${worst.name}.`,
      type: 'transfer',
      relatedDriverId: driverId,
      relatedTeamId: teamId,
      seasonId,
    });
  },

  transferDriver: (driverId, fromTeamId, toTeamId, seasonId) => {
    const state = get();
    const driver = state.drivers.find((d) => d.id === driverId);
    if (!driver) return;

    // Liberar al piloto del equipo anterior
    if (fromTeamId) {
      set((s) => ({
        teams: s.teams.map((t) => {
          if (t.id === fromTeamId) {
            if (t.driver1Id === driverId) return { ...t, driver1Id: undefined };
            if (t.driver2Id === driverId) return { ...t, driver2Id: undefined };
            if (t.reserveDriverId === driverId) return { ...t, reserveDriverId: undefined };
          }
          return t;
        }),
      }));
    }

    // Asignar al nuevo equipo
    set((s) => ({
      drivers: s.drivers.map((d) =>
        d.id === driverId ? { ...d, teamId: toTeamId, role: 'driver' as const } : d
      ),
      teams: s.teams.map((t) => {
        if (t.id === toTeamId) {
          if (!t.driver1Id) return { ...t, driver1Id: driverId };
          if (!t.driver2Id) return { ...t, driver2Id: driverId };
          if (!t.reserveDriverId) return { ...t, reserveDriverId: driverId };
        }
        return t;
      }),
      contracts: s.contracts.map((c) =>
        c.driverId === driverId && c.teamId === fromTeamId
          ? { ...c, status: 'terminated' as const, endDate: Date.now() }
          : c
      ),
    }));

    // Si el equipo anterior quedó sin titular, la IA ficha al peor disponible
    const vacatedTeam = get().teams.find((t) => t.id === fromTeamId);
    if (vacatedTeam && (!vacatedTeam.driver1Id || !vacatedTeam.driver2Id)) {
      get().fillTeamVacancy(fromTeamId, seasonId);
    }

    // Generar noticia de traspaso
    const newTeam = state.teams.find((t) => t.id === toTeamId);
    const oldTeam = state.teams.find((t) => t.id === fromTeamId);
    const modeId = driver.modeId;
    get().addNews({
      modeId,
      title: `${driver.name} ficha por ${newTeam?.name}`,
      body: `${driver.name} deja ${oldTeam?.name} y firma por ${newTeam?.name} para la temporada actual.`,
      type: 'transfer',
      relatedDriverId: driverId,
      relatedTeamId: toTeamId,
      seasonId: seasonId || '',
    });
  },

  // Firma manual (usuario) de un agente libre a un equipo
  signFreeAgent: (teamId, driverId, seasonId, salary) => {
    const state = get();
    const driver = state.drivers.find((d) => d.id === driverId);
    const team = state.teams.find((t) => t.id === teamId);
    if (!driver || !team) return;
    const modeId = team.modeId;
    set((s) => ({
      drivers: s.drivers.map((d) =>
        d.id === driverId ? { ...d, teamId, status: 'active' as const, role: 'driver' as const } : d
      ),
      teams: s.teams.map((t) =>
        t.id === teamId
          ? { ...t, driver1Id: t.driver1Id || driverId, driver2Id: t.driver2Id || driverId }
          : t
      ),
      contracts: [
        ...s.contracts,
        {
          id: uid(),
          modeId,
          driverId,
          teamId,
          seasonId,
          salary,
          startDate: Date.now(),
          endDate: Date.now() + 365 * 24 * 60 * 60 * 1000,
          status: 'active',
        },
      ],
    }));
    get().addNews({
      modeId,
      title: `${driver.name} fichado por ${team.name}`,
      body: `${team.name} ficha a ${driver.name} para la temporada actual.`,
      type: 'transfer',
      relatedDriverId: driverId,
      relatedTeamId: teamId,
      seasonId,
    });
  },

  // Evaluación de temporada: si el piloto contratado no sumó puntos, la escudería ficha un agente libre
  evaluateSeasonAndSign: (modeId: string, seasonId: string) => {
    const state = get();
    const season = state.seasons.find((s) => s.id === seasonId);
    if (!season) return;

    const finishedRaces = state.races.filter((r) => r.modeId === modeId && r.seasonId === seasonId && r.status === 'finished');
    if (finishedRaces.length === 0) return;

    const pointsByDriver: Record<string, number> = {};
    finishedRaces.forEach((r) => {
      (r.results ?? []).forEach((res) => {
        if (res.status === 'finished') {
          pointsByDriver[res.driverId] = (pointsByDriver[res.driverId] ?? 0) + res.points;
        }
      });
    });

    const contracts = state.contracts.filter((c) => c.modeId === modeId && c.seasonId === seasonId && c.status === 'active');
    contracts.forEach((c) => {
      const driver = state.drivers.find((d) => d.id === c.driverId);
      const team = state.teams.find((t) => t.id === c.teamId);
      if (!driver || !team) return;
      const pts = pointsByDriver[driver.id] ?? 0;
      if (pts >= 8) return; // El piloto rindió decentemente -> no se toca nada

      const freeAgents = state.drivers.filter((d) => d.modeId === modeId && d.isAI && !d.teamId && d.status === 'free_agent');
      const worst = freeAgents.reduce((a, b) => ((a.skillLevel ?? 0) < (b.skillLevel ?? 0) ? a : b), freeAgents[0]);
      if (!worst) return;

      get().signFreeAgent(team.id, worst.id, seasonId, Math.min(Math.round((worst.skillLevel ?? 80) * 100000), team.currentBudget));
    });
  },

  // Evaluación del jefe de equipo
  evaluateTeamPrincipal: (modeId, teamId, rating, comment) => {
    const state = get();
    const team = state.teams.find((t) => t.id === teamId);
    if (!team) return;
    const cleanComment = (comment || '').trim();
    const cleanRating = Math.max(1, Math.min(10, Math.round(rating) || 5));

    const existing = state.settings.find((s) => s.modeId === modeId);
    if (existing) {
      set((s) => ({
        settings: s.settings.map((st) =>
          st.modeId === modeId ? { ...st, teamPrincipal: cleanComment, teamPrincipalRating: cleanRating } : st
        ),
      }));
    } else {
      set((s) => ({
        settings: [
          ...s.settings,
          {
            id: uid(),
            modeId,
            aiDifficulty: 'medium',
            autoGenerateNews: true,
            autoGenerateRivalries: true,
            raceLength: 'medium',
            pointsSystem: 'f1',
            teamPrincipal: cleanComment,
            teamPrincipalRating: cleanRating,
            createdAt: Date.now(),
          },
        ],
      }));
    }

    get().addNews({
      modeId,
      title: 'Evaluación del jefe de equipo',
      body: `${team.name}: ${cleanComment || `Calificación ${cleanRating}/10`}`,
      type: 'general',
      relatedTeamId: teamId,
      seasonId: '',
    });
  },

  // ---------- SALARIES ----------
  paySalary: (driverId, seasonId, amount) => {
    const state = get();
    const driver = state.drivers.find((d) => d.id === driverId);
    const modeId = driver?.modeId || '';
    const salary: CareerSalary = {
      id: uid(),
      modeId,
      driverId,
      seasonId,
      amount,
      paidAt: Date.now(),
    };
    set((s) => ({ salaries: [...s.salaries, salary] }));
  },

  // ---------- AI ----------
  generateAIDriver: (modeId, tier, difficulty) => {
    const skillMap: Record<AIDifficulty, number> = { easy: 60, medium: 75, hard: 90, legend: 95 };
    const driver: CareerDriver = {
      id: uid(),
      userId: '',
      modeId,
      name: `${randomElement(AI_FIRST_NAMES)} ${randomElement(AI_LAST_NAMES)}`,
      nationality: randomElement(AI_NATIONALITIES),
      number: randomInt(1, 99),
      tier,
      status: 'active',
      role: 'driver',
      createdAt: Date.now(),
      isAI: true,
      aiDifficulty: difficulty,
      skillLevel: skillMap[difficulty] + randomInt(-10, 10),
      drivingStyle: randomElement(DRIVING_STYLES),
      strength: 'Velocidad en clasificación',
      weakness: 'Gestión de neumáticos',
    };
    set((s) => ({ drivers: [...s.drivers, driver] }));
    return driver;
  },

  generateAIDriversForMode: (modeId) => {
    const state = get();
    const existingDrivers = state.drivers.filter((d) => d.modeId === modeId && d.isAI);
    const needed = 20 - existingDrivers.length;
    for (let i = 0; i < needed; i++) {
      get().generateAIDriver(modeId, 'f1', 'medium');
    }
  },

  createRivalry: (r) => {
    const rivalry: CareerRivalry = { ...r, id: uid(), createdAt: Date.now() };
    set((s) => ({ rivalries: [...s.rivalries, rivalry] }));
    return rivalry;
  },

  generateRivalries: (modeId) => {
    const state = get();
    const drivers = state.drivers.filter((d) => d.modeId === modeId && d.role === 'driver');
    for (let i = 0; i < drivers.length; i++) {
      for (let j = i + 1; j < drivers.length; j++) {
        if (Math.random() < 0.3) {
          get().createRivalry({
            modeId,
            driver1Id: drivers[i].id,
            driver2Id: drivers[j].id,
            intensity: randomInt(30, 90),
            origin: 'Rivalidad en pista',
          });
        }
      }
    }
  },

  // ---------- NEWS ----------
  addNews: (n) => {
    const news: CareerNews = { ...n, id: uid(), createdAt: Date.now() };
    set((s) => ({ news: [news, ...s.news] }));
  },

  generateNews: (modeId, type, title, body, relatedDriverId, relatedTeamId, seasonId) => {
    get().addNews({
      modeId,
      title,
      body,
      type,
      relatedDriverId,
      relatedTeamId,
      seasonId: seasonId || '',
    });
  },

  // Prensa y redes sociales: generar publicaciones a partir de eventos del modo
  generateSocialPosts: (modeId, seasonId, driverId) => {
    const state = get();
    const driver = driverId ? state.drivers.find((d) => d.id === driverId) : null;
    const team = driver?.teamId ? state.teams.find((t) => t.id === driver.teamId) : null;

    const posts: { title: string; body: string }[] = [];
    if (driver && team) {
      posts.push(
        { title: `${driver.name} impulsa a ${team.name}`, body: `La escudería ${team.name} comunica su apoyo total al piloto ${driver.name} en esta nueva temporada.` },
        { title: 'Rivalidad en el paddock', body: `Los equipos se preparan para una nueva temporada con ${driver.name} al frente.` }
      );
    }
    posts.push(
      { title: 'Noticia de mercado', body: 'El mercado de la temporada está abierto con varios equipos evaluando opciones.' },
      { title: 'Hilo de opinión', body: 'La nueva temporada promete emoción: estrategia y velocidad al máximo nivel.' }
    );

    posts.forEach((p) => {
      get().addNews({
        modeId,
        title: p.title,
        body: p.body,
        type: 'social',
        relatedDriverId: driverId || undefined,
        relatedTeamId: team?.id || undefined,
        seasonId: seasonId || '',
      });
    });
  },

  // ---------- SETTINGS ----------
  createSettings: (s) => {
    const settings: CareerSettings = { ...s, createdAt: Date.now() };
    set((st) => ({ settings: [...st.settings, settings] }));
    return settings;
  },

  updateSettings: (modeId, patch) => {
    set((s) => ({ settings: s.settings.map((st) => (st.modeId === modeId ? { ...st, ...patch } : st)) }));
  },

  // ---------- F1 2022 / F1 2023 ----------
  generateF12022Grid: (modeId: string, seasonName?: string) => {
    const state = get();
    const mode = state.modes.find((m) => m.id === modeId);
    const game: CareerGame = mode?.game ?? 'f1-2022';
    const year = game === 'f1-2023' ? 2023 : 2022;
    const drivers = game === 'f1-2023' ? F1_2023_DRIVERS : F1_2022_DRIVERS;
    const teams = game === 'f1-2023' ? F1_2023_TEAMS : F1_2022_TEAMS;
    const existingTeams = state.teams.filter((t) => t.modeId === modeId);
    if (existingTeams.length > 0) return;

    // Crear equipos
    const teamMap: Record<string, string> = {};
    teams.forEach((t) => {
      const team = get().createTeam({
        modeId,
        name: t.name,
        tier: t.tier,
        baseBudget: t.budget,
        currentBudget: t.budget,
      });
      teamMap[t.name] = team.id;
    });

    // Crear pilotos y asignarlos a equipos
    drivers.forEach((d, i) => {
      const teamId = teamMap[d.team];
      const isDriver1 = i % 2 === 0;
      const driver = get().createDriver({
        modeId,
        userId: '',
        name: d.name,
        nationality: d.nationality,
        number: d.number,
        tier: d.tier,
        status: 'active',
        teamId,
        role: 'driver',
        isAI: true,
        aiDifficulty: 'hard',
        skillLevel: randomInt(85, 95),
        drivingStyle: randomElement(DRIVING_STYLES),
        strength: 'Velocidad pura',
        weakness: 'Consistencia en carrera',
      });

      // Asignar al equipo
      set((s) => ({
        teams: s.teams.map((t) => {
          if (t.id === teamId) {
            if (isDriver1 && !t.driver1Id) return { ...t, driver1Id: driver.id };
            if (!isDriver1 && !t.driver2Id) return { ...t, driver2Id: driver.id };
          }
          return t;
        }),
      }));

      // Crear contrato
      get().signContract({
        modeId,
        driverId: driver.id,
        teamId,
        seasonId: '',
        salary: randomInt(1000000, 30000000),
        startDate: Date.now(),
        endDate: Date.now() + 365 * 24 * 60 * 60 * 1000,
        status: 'active',
      });
    });

    // Crear temporada
    get().createSeason({
      modeId,
      year,
      tier: 'f1',
      name: seasonName?.trim() || `Temporada ${year}`,
      isActive: true,
    });

    // Generar rivalidades iniciales
    get().generateRivalries(modeId);

    // Crear ajustes por defecto
    get().createSettings({
      modeId,
      aiDifficulty: 'hard',
      autoGenerateNews: true,
      autoGenerateRivalries: true,
      raceLength: 'medium',
      pointsSystem: 'f1',
    });
  },

  // ---------- UTILS ----------
  loadCareerData: async () => {
    // Placeholder para carga desde Supabase en modo cloud
  },
}));