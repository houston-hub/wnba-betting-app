import axios from 'axios';
import { PlayerProp } from '../types';

const API_BASE_URL = process.env.BETTING_ODDS_API_URL || 'https://api.the-odds-api.com/v4';
const API_KEY = process.env.BETTING_ODDS_API_KEY;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const bettingOddsService = {
  // Get WNBA player props odds
  async getPlayerProps(): Promise<PlayerProp[]> {
    try {
      const response = await apiClient.get('/sports/basketball_wnba/odds', {
        params: {
          apiKey: API_KEY,
          regions: 'us',
          markets: 'player_props',
          oddsFormat: 'american',
        },
      });

      // Transform the API response to our PlayerProp format
      const props: PlayerProp[] = [];
      
      response.data?.forEach((game: any) => {
        game.bookmakers?.forEach((bookmaker: any) => {
          bookmaker.markets?.forEach((market: any) => {
            if (market.key.includes('player_')) {
              market.outcomes?.forEach((outcome: any) => {
                // Extract prop type from market key
                const propType = this.extractPropType(market.key);
                if (propType) {
                  props.push({
                    id: `${game.id}_${outcome.name}_${market.key}`,
                    playerId: this.extractPlayerId(outcome.name),
                    gameId: game.id,
                    propType,
                    line: parseFloat(outcome.point || outcome.total || '0'),
                    overOdds: outcome.name.includes('Over') ? outcome.price : 0,
                    underOdds: outcome.name.includes('Under') ? outcome.price : 0,
                    confidence: 0, // Will be calculated by our confidence algorithm
                    lastUpdated: new Date(),
                  });
                }
              });
            }
          });
        });
      });

      return props;
    } catch (error) {
      console.error('Error fetching player props:', error);
      return [];
    }
  },

  // Extract prop type from market key
  extractPropType(marketKey: string): 'points' | 'assists' | 'rebounds' | 'steals' | 'blocks' | 'threePointers' | null {
    if (marketKey.includes('points')) return 'points';
    if (marketKey.includes('assists')) return 'assists';
    if (marketKey.includes('rebounds')) return 'rebounds';
    if (marketKey.includes('steals')) return 'steals';
    if (marketKey.includes('blocks')) return 'blocks';
    if (marketKey.includes('threes') || marketKey.includes('3pt')) return 'threePointers';
    return null;
  },

  // Extract player ID from outcome name (this will need to be mapped to your player IDs)
  extractPlayerId(outcomeName: string): string {
    // This is a placeholder - you'll need to implement proper player name to ID mapping
    // For now, we'll use a hash of the player name
    return btoa(outcomeName.split(' ')[0] + outcomeName.split(' ')[1]).slice(0, 8);
  },

  // Test API connection
  async testConnection(): Promise<boolean> {
    try {
      const response = await apiClient.get('/sports', {
        params: {
          apiKey: API_KEY,
        },
      });
      return response.status === 200;
    } catch (error) {
      console.error('Betting Odds API connection failed:', error);
      return false;
    }
  },

  // Get available sports (for testing)
  async getAvailableSports() {
    try {
      const response = await apiClient.get('/sports', {
        params: {
          apiKey: API_KEY,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching available sports:', error);
      return [];
    }
  },
};