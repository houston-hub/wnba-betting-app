// Core Types for WNBA Betting App

export interface Player {
  id: string;
  name: string;
  team: string;
  position: string;
  isActive: boolean;
  isFollowed?: boolean;
}

export interface Game {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: Date;
  status: 'scheduled' | 'live' | 'completed';
}

export interface PlayerProp {
  id: string;
  playerId: string;
  gameId: string;
  propType: 'points' | 'assists' | 'rebounds' | 'steals' | 'blocks' | 'threePointers';
  line: number;
  overOdds: number;
  underOdds: number;
  confidence: number; // 0-100 confidence score
  lastUpdated: Date;
}

export interface UserBet {
  id: string;
  propId: string;
  betType: 'over' | 'under';
  amount: number;
  odds: number;
  placedAt: Date;
  result?: 'win' | 'loss' | 'pending';
}

export interface UserPreferences {
  userId: string;
  favoriteTeams: string[];
  followedPlayers: string[];
  bettingStyle: {
    pointsWeight: number;
    assistsWeight: number;
    reboundsWeight: number;
    stealsWeight: number;
    blocksWeight: number;
    threesWeight: number;
    recentFormWeight: number;
    matchupWeight: number;
    homeAwayWeight: number;
  };
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
}

export interface BettingStory {
  id: string;
  userId: string;
  title: string;
  description: string;
  statistic: string;
  recommendation: string;
  createdAt: Date;
}

export interface PlayerStats {
  playerId: string;
  gameId: string;
  points: number;
  assists: number;
  rebounds: number;
  steals: number;
  blocks: number;
  threePointersMade: number;
  minutesPlayed: number;
}