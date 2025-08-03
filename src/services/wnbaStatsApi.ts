import axios from 'axios';
import { Player, PlayerStats, Game } from '../types';

const API_BASE_URL = process.env.WNBA_STATS_API_URL || 'https://api.balldontlie.io/v1';
const API_KEY = process.env.WNBA_STATS_API_KEY;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Authorization': API_KEY ? `Bearer ${API_KEY}` : '',
    'Content-Type': 'application/json',
  },
});

export const wnbaStatsService = {
  // Get all WNBA players
  async getPlayers(): Promise<Player[]> {
    try {
      const response = await apiClient.get('/players');
      return response.data.data?.map((player: any) => ({
        id: player.id.toString(),
        name: `${player.first_name} ${player.last_name}`,
        team: player.team?.name || 'Free Agent',
        position: player.position || 'N/A',
        isActive: true,
      })) || [];
    } catch (error) {
      console.error('Error fetching players:', error);
      return [];
    }
  },

  // Get games for a specific date range
  async getGames(startDate: string, endDate: string): Promise<Game[]> {
    try {
      const response = await apiClient.get('/games', {
        params: {
          start_date: startDate,
          end_date: endDate,
        },
      });
      return response.data.data?.map((game: any) => ({
        id: game.id.toString(),
        homeTeam: game.home_team?.name || 'TBD',
        awayTeam: game.visitor_team?.name || 'TBD',
        date: new Date(game.date),
        status: game.status || 'scheduled',
      })) || [];
    } catch (error) {
      console.error('Error fetching games:', error);
      return [];
    }
  },

  // Get player stats for a specific game
  async getPlayerStats(gameId: string): Promise<PlayerStats[]> {
    try {
      const response = await apiClient.get('/stats', {
        params: {
          game_ids: [gameId],
        },
      });
      return response.data.data?.map((stat: any) => ({
        playerId: stat.player?.id.toString(),
        gameId: stat.game?.id.toString(),
        points: stat.pts || 0,
        assists: stat.ast || 0,
        rebounds: stat.reb || 0,
        steals: stat.stl || 0,
        blocks: stat.blk || 0,
        threePointersMade: stat.fg3m || 0,
        minutesPlayed: parseInt(stat.min?.split(':')[0] || '0'),
      })) || [];
    } catch (error) {
      console.error('Error fetching player stats:', error);
      return [];
    }
  },

  // Test API connection
  async testConnection(): Promise<boolean> {
    try {
      const response = await apiClient.get('/teams');
      return response.status === 200;
    } catch (error) {
      console.error('WNBA Stats API connection failed:', error);
      return false;
    }
  },
};