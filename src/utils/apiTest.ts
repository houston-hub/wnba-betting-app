import { wnbaStatsService } from '../services/wnbaStatsApi';
import { bettingOddsService } from '../services/bettingOddsApi';

export const testApiConnections = async () => {
  console.log('🧪 Testing API Connections...\n');

  // Test WNBA Stats API
  console.log('📊 Testing WNBA Stats API...');
  const statsApiWorking = await wnbaStatsService.testConnection();
  
  if (statsApiWorking) {
    console.log('✅ WNBA Stats API: Connected successfully');
    
    // Try to fetch some sample data
    try {
      const players = await wnbaStatsService.getPlayers();
      console.log(`   📝 Sample: Found ${players.length} players`);
      if (players.length > 0) {
        console.log(`   👤 First player: ${players[0].name} (${players[0].team})`);
      }
    } catch (error) {
      console.log('   ⚠️  Could not fetch sample player data');
    }
  } else {
    console.log('❌ WNBA Stats API: Connection failed');
    console.log('   💡 Check your API key and URL in .env file');
  }

  console.log('');

  // Test Betting Odds API
  console.log('🎰 Testing Betting Odds API...');
  const oddsApiWorking = await bettingOddsService.testConnection();
  
  if (oddsApiWorking) {
    console.log('✅ Betting Odds API: Connected successfully');
    
    // Try to fetch available sports
    try {
      const sports = await bettingOddsService.getAvailableSports();
      console.log(`   📝 Sample: Found ${sports.length} available sports`);
      const wnbaSport = sports.find((sport: any) => 
        sport.key === 'basketball_wnba' || sport.title?.includes('WNBA')
      );
      if (wnbaSport) {
        console.log(`   🏀 WNBA found: ${wnbaSport.title}`);
      } else {
        console.log('   ⚠️  WNBA not found in available sports');
      }
    } catch (error) {
      console.log('   ⚠️  Could not fetch available sports');
    }
  } else {
    console.log('❌ Betting Odds API: Connection failed');
    console.log('   💡 Check your API key and URL in .env file');
  }

  console.log('\n' + '='.repeat(50));
  console.log('🎯 API Test Summary:');
  console.log(`   WNBA Stats API: ${statsApiWorking ? '✅ Working' : '❌ Failed'}`);
  console.log(`   Betting Odds API: ${oddsApiWorking ? '✅ Working' : '❌ Failed'}`);
  
  if (statsApiWorking && oddsApiWorking) {
    console.log('\n🚀 All APIs connected! Ready to build your WNBA betting app!');
  } else {
    console.log('\n⚠️  Some APIs need configuration. Create a .env file with your API keys.');
  }

  return {
    statsApi: statsApiWorking,
    oddsApi: oddsApiWorking,
    allWorking: statsApiWorking && oddsApiWorking,
  };
};