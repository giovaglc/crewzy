export type ID = string;

export type Theme = 'system' | 'dark' | 'light';

export interface User {
  id: ID;
  name: string;
  avatar?: string;
  coins?: number; // app internal coin balance
  createdAt: number;
}

export interface GroupMember {
  userId: ID;
  role: 'admin' | 'member';
  joinedAt: number;
}

export interface Group {
  id: ID;
  name: string;
  description?: string;
  ownerId: ID;
  members: GroupMember[];
  inviteCode?: string;
  createdAt: number;
  disableChampionships?: boolean;
}

export type TaskStatus = 'todo' | 'doing' | 'done';

export interface Task {
  id: ID;
  title: string;
  assigneeId?: ID;
  status: TaskStatus;
  dueDate?: number; // timestamp
  notes?: string;
}

export interface Expense {
  id: ID;
  title: string;
  amount: number; // total
  paidById: ID;
  splitAmong: ID[]; // userIds
  createdAt: number;
  settled?: boolean;
}

export interface Location {
  lat: number;
  lng: number;
  address?: string;
  name?: string;
}

export interface MeetupMember {
  userId: ID;
  role: 'admin' | 'member';
  joinedAt: number;
  location?: Location;
  transportMode?: 'walking' | 'car' | 'bus';
}

export interface Meetup {
  id: ID;
  groupId: ID;
  title: string;
  description?: string;
  date?: number; // event date
  location?: Location;
  members: MeetupMember[];
  createdAt: number;
  createdBy: ID;
  status: 'open' | 'closed' | 'finished';
}

export interface Plan {
  id: ID;
  groupId: ID;
  title: string;
  description?: string;
  date?: number; // event date
  location?: Location;
  tasks: Task[];
  expenses: Expense[];
  createdAt: number;
  createdBy: ID;
}

export type BetStatus = 'open' | 'resolved' | 'cancelled';

export interface BetOption {
  id: ID;
  label: string;
}

export interface BetWager {
  userId: ID;
  optionId: ID;
  amount?: number; // optional stake
  createdAt: number;
}

export interface Bet {
  id: ID;
  groupId: ID;
  title: string;
  description?: string;
  targetUserId: ID; // the person the bet is about -> cannot see it
  options: BetOption[];
  wagers: BetWager[];
  status: BetStatus;
  winningOptionId?: ID;
  createdAt: number;
  createdBy: ID;
  resolvedAt?: number;
}

export interface Message {
  id: ID;
  groupId: ID;
  userId: ID;
  body: string;
  replyToId?: ID;
  createdAt: number;
}

export type PollStatus = 'open' | 'closed';

export interface PollOption {
  id: ID;
  label: string;
  voterIds?: ID[];
}

export interface Poll {
  id: ID;
  groupId: ID;
  question: string;
  options: PollOption[];
  status: PollStatus;
  createdBy: ID;
  createdAt: number;
  closesAt?: number;
}

export type ScoringType = 'points' | 'times';

export interface ChampionshipResult {
  userId: ID;
  position: number;
  points: number;
  timeMs?: number;
  tandaTimes?: number[]; // tiempos individuales por tanda
}

export interface ChampionshipEvent {
  id: ID;
  championshipId: ID;
  name: string;
  date?: number;
  createdAt: number;
  tandas?: number; // nº de rondas/heats (ej. 3 tandas del rally)
  results: ChampionshipResult[];
}

export interface Championship {
  id: ID;
  groupId: ID;
  name: string;
  description?: string;
  scoringType: ScoringType;
  pointsSystem: number[];
  createdAt: number;
  createdBy: ID;
  events: ChampionshipEvent[];
}

export interface AppState {
  currentUser: User | null;
  users: User[];
  groups: Group[];
  plans: Plan[];
  bets: Bet[];
  messages: Message[];
  polls: Poll[];
  championships: Championship[];
  meetups: Meetup[];
}