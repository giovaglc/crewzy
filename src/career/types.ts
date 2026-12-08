export type CareerStatus = 'active' | 'retired' | 'free_agent';
export type DriverTier = 'f1' | 'f2';
export type CareerGame = 'f1-2022' | 'f1-2023';
export type ContractStatus = 'active' | 'expired' | 'terminated';
export type RaceStatus = 'scheduled' | 'practice' | 'qualifying' | 'race' | 'finished';
export type TeamRole = 'driver' | 'reserve' | 'test';
export type CareerModeType = 'career' | 'championship' | 'custom';
export type AIDifficulty = 'easy' | 'medium' | 'hard' | 'legend';

export interface CareerMode {
  id: string;
  name: string;
  tier: DriverTier;
  game?: CareerGame;
  type: CareerModeType;
  isActive: boolean;
  maxDrivers: number;
  createdAt: number;
  createdBy: string;
  participants?: string[]; // userIds de los integrantes que participan
}

export interface CareerDriver {
  id: string;
  userId: string;
  modeId: string;
  name: string;
  nickname?: string;
  nationality: string;
  number: number;
  tier: DriverTier;
  status: CareerStatus;
  teamId?: string;
  startTeamId?: string;
  originTeamId?: string;
  role: TeamRole;
  createdAt: number;
  avatar?: string;
  backstory?: string;
  drivingStyle?: 'aggressive' | 'consistent' | 'qualifier' | 'racer';
  weakness?: string;
  strength?: string;
  isAI: boolean;
  aiDifficulty?: AIDifficulty;
  skillLevel: number; // 1-100
}

export interface CareerTeam {
  id: string;
  modeId: string;
  name: string;
  tier: DriverTier;
  baseBudget: number;
  currentBudget: number;
  driver1Id?: string;
  driver2Id?: string;
  reserveDriverId?: string;
  createdBy?: string;
  createdAt: number;
}

export interface CareerSeason {
  id: string;
  modeId: string;
  year: number;
  tier: DriverTier;
  name: string;
  isActive: boolean;
  createdAt: number;
}

export interface CareerRace {
  id: string;
  modeId: string;
  seasonId: string;
  name: string;
  circuit: string;
  country: string;
  date: number;
  status: RaceStatus;
  practiceDuration: number;
  qualifyingDuration: number;
  raceDuration: number;
  raceLaps?: number;
  location?: { lat: number; lng: number; address?: string; name?: string };
  results?: CareerRaceResult[];
  qualifyingResults?: CareerQualifyingResult[];
  members?: any[];
}

export interface CareerRaceResult {
  driverId: string;
  position: number;
  timeMs?: number;
  fastestLap: boolean;
  points: number;
  status: 'finished' | 'dnf' | 'dns' | 'dsq';
}

export interface CareerQualifyingResult {
  driverId: string;
  position: number;
  timeMs: number;
}

export interface CareerContract {
  id: string;
  modeId: string;
  driverId: string;
  teamId: string;
  seasonId: string;
  salary: number;
  startDate: number;
  endDate: number;
  status: ContractStatus;
}

export interface CareerSalary {
  id: string;
  modeId: string;
  driverId: string;
  seasonId: string;
  amount: number;
  paidAt: number;
}

export interface CareerRivalry {
  id: string;
  modeId: string;
  driver1Id: string;
  driver2Id: string;
  intensity: number;
  origin: string;
  createdAt: number;
}

export interface CareerNews {
  id: string;
  modeId: string;
  title: string;
  body: string;
  type: 'transfer' | 'race' | 'rivalry' | 'contract' | 'general' | 'social';
  relatedDriverId?: string;
  relatedTeamId?: string;
  seasonId: string;
  createdAt: number;
}

export interface CareerSettings {
  modeId: string;
  aiDifficulty: AIDifficulty;
  autoGenerateNews: boolean;
  autoGenerateRivalries: boolean;
  raceLength: 'short' | 'medium' | 'long';
  pointsSystem: 'f1' | 'custom';
  teamPrincipal?: string;
  teamPrincipalRating?: number;
  createdAt: number;
}

export interface CareerAppState {
  modes: CareerMode[];
  drivers: CareerDriver[];
  teams: CareerTeam[];
  seasons: CareerSeason[];
  races: CareerRace[];
  contracts: CareerContract[];
  salaries: CareerSalary[];
  rivalries: CareerRivalry[];
  news: CareerNews[];
  settings: CareerSettings[];
  activeModeId: string | null;
}

export interface CareerActions {
  // Modes
  createMode: (m: Omit<CareerMode, 'id' | 'createdAt'>) => CareerMode;
  deleteMode: (id: string) => void;
  switchMode: (id: string) => void;
  updateMode: (id: string, patch: Partial<CareerMode>) => void;

  // Drivers
  createDriver: (d: Omit<CareerDriver, 'id' | 'createdAt'>) => CareerDriver;
  updateDriver: (id: string, patch: Partial<CareerDriver>) => void;
  deleteDriver: (id: string) => void;

  // Teams
  createTeam: (t: Omit<CareerTeam, 'id' | 'createdAt'>) => CareerTeam;
  updateTeam: (id: string, patch: Partial<CareerTeam>) => void;
  deleteTeam: (id: string) => void;

  // Seasons
  createSeason: (s: Omit<CareerSeason, 'id' | 'createdAt'>) => CareerSeason;
  updateSeason: (id: string, patch: Partial<CareerSeason>) => void;
  deleteSeason: (id: string) => void;

  // Races
  createRace: (r: Omit<CareerRace, 'id'>) => CareerRace;
  saveRaceResults: (raceId: string, results: CareerRaceResult[]) => void;
  saveQualifyingResults: (raceId: string, results: CareerQualifyingResult[]) => void;

  // Contracts & Transfers
  signContract: (c: Omit<CareerContract, 'id'>) => CareerContract;
  terminateContract: (id: string) => void;
  transferDriver: (driverId: string, fromTeamId: string, toTeamId: string, seasonId: string) => void;

  // Salaries
  paySalary: (driverId: string, seasonId: string, amount: number) => void;

  // AI & Rivalries
  generateAIDriver: (modeId: string, tier: DriverTier, difficulty: AIDifficulty) => CareerDriver;
  generateAIDriversForMode: (modeId: string) => void;
  createRivalry: (r: Omit<CareerRivalry, 'id' | 'createdAt'>) => CareerRivalry;
  generateRivalries: (modeId: string) => void;

  // AI vacancy fill
  fillTeamVacancy: (teamId: string, seasonId: string) => void;

  // Season evaluation: fichajes según el rendimiento del piloto en la temporada
  evaluateSeasonAndSign: (modeId: string, seasonId: string) => void;

  // Evaluación del jefe de equipo
  evaluateTeamPrincipal: (modeId: string, teamId: string, rating: number, comment: string) => void;

  // Sign a free agent into a team (user-driven hiring)
  signFreeAgent: (teamId: string, driverId: string, seasonId: string, salary: number) => void;

  // News
  addNews: (n: Omit<CareerNews, 'id' | 'createdAt'>) => void;
  generateNews: (modeId: string, type: CareerNews['type'], title: string, body: string, relatedDriverId?: string, relatedTeamId?: string, seasonId?: string) => void;

  // Press & social media
  generateSocialPosts: (modeId: string, seasonId: string, driverId?: string) => void;

  // Settings
  createSettings: (s: Omit<CareerSettings, 'createdAt'>) => CareerSettings;
  updateSettings: (modeId: string, patch: Partial<CareerSettings>) => void;

  // F1 2022
  generateF12022Grid: (modeId: string, seasonName?: string) => void;

  // Utils
  loadCareerData: () => Promise<void>;
}