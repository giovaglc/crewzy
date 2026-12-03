export type CareerStatus = 'active' | 'retired' | 'free_agent';
export type DriverTier = 'f1' | 'f2';
export type ContractStatus = 'active' | 'expired' | 'terminated';
export type RaceStatus = 'scheduled' | 'practice' | 'qualifying' | 'race' | 'finished';
export type TeamRole = 'driver' | 'reserve' | 'test';

export interface CareerDriver {
  id: string;
  userId: string;
  name: string;
  nickname?: string;
  nationality: string;
  number: number;
  tier: DriverTier;
  status: CareerStatus;
  teamId?: string;
  role: TeamRole;
  createdAt: number;
  avatar?: string;
  backstory?: string;
  drivingStyle?: 'aggressive' | 'consistent' | 'qualifier' | 'racer';
  weakness?: string;
  strength?: string;
}

export interface CareerTeam {
  id: string;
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
  year: number;
  tier: DriverTier;
  name: string;
  isActive: boolean;
  createdAt: number;
}

export interface CareerRace {
  id: string;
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
  driverId: string;
  seasonId: string;
  amount: number;
  paidAt: number;
}

export interface CareerRivalry {
  id: string;
  driver1Id: string;
  driver2Id: string;
  intensity: number;
  origin: string;
  createdAt: number;
}

export interface CareerNews {
  id: string;
  title: string;
  body: string;
  type: 'transfer' | 'race' | 'rivalry' | 'contract' | 'general';
  relatedDriverId?: string;
  relatedTeamId?: string;
  seasonId: string;
  createdAt: number;
}

export interface CareerAppState {
  drivers: CareerDriver[];
  teams: CareerTeam[];
  seasons: CareerSeason[];
  races: CareerRace[];
  contracts: CareerContract[];
  salaries: CareerSalary[];
  rivalries: CareerRivalry[];
  news: CareerNews[];
}

export interface CareerActions {
  createDriver: (d: Omit<CareerDriver, 'id' | 'createdAt'>) => CareerDriver;
  updateDriver: (id: string, patch: Partial<CareerDriver>) => void;
  deleteDriver: (id: string) => void;
  createTeam: (t: Omit<CareerTeam, 'id' | 'createdAt'>) => CareerTeam;
  createSeason: (s: Omit<CareerSeason, 'id' | 'createdAt'>) => CareerSeason;
  createRace: (r: Omit<CareerRace, 'id'>) => CareerRace;
  saveRaceResults: (raceId: string, results: CareerRaceResult[]) => void;
  saveQualifyingResults: (raceId: string, results: CareerQualifyingResult[]) => void;
  signContract: (c: Omit<CareerContract, 'id'>) => CareerContract;
  addNews: (n: Omit<CareerNews, 'id' | 'createdAt'>) => void;
  loadCareerData: () => Promise<void>;
}