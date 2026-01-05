
export enum MatchType {
  RESMI = "Pertandingan Resmi",
  FRIENDLY = "Friendly Match",
  TURNAMEN = "Turnamen"
}

export enum PlayerRole {
  STARTER = "Starter",
  CADANGAN = "Cadangan"
}

export interface MatchInfo {
  date: string;
  opponent: string;
  venue: string;
  type: MatchType;
}

export interface PlayerStats {
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  ftMade: number;
  fta: number;
  fgMade: number;
  fga: number;
  threePMade: number;
  threePA: number;
}

export interface Player {
  id: string;
  name: string;
  role: PlayerRole;
  isOnCourt: boolean;
  stats: PlayerStats;
}

export type AppStep = "INFO" | "ROSTER" | "STATS";
