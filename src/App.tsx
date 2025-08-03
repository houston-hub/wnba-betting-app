import { useState, useEffect } from 'react'
import './App.css'
import { testApiConnections } from './utils/apiTest'

function App() {
  const [apiStatus, setApiStatus] = useState<{
    statsApi: boolean;
    oddsApi: boolean;
    allWorking: boolean;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTestApis = async () => {
    setIsLoading(true);
    const results = await testApiConnections();
    setApiStatus(results);
    setIsLoading(false);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🏀 WNBA Betting Intelligence Platform</h1>
        <p>Your personalized sports betting companion</p>
        
        <div className="api-test-section">
          <h2>🧪 API Connection Test</h2>
          <button 
            onClick={handleTestApis} 
            disabled={isLoading}
            className="test-button"
          >
            {isLoading ? 'Testing APIs...' : 'Test API Connections'}
          </button>
          
          {apiStatus && (
            <div className="api-status">
              <div className={`status-item ${apiStatus.statsApi ? 'success' : 'failed'}`}>
                <span>📊 WNBA Stats API: </span>
                <span>{apiStatus.statsApi ? '✅ Connected' : '❌ Failed'}</span>
              </div>
              <div className={`status-item ${apiStatus.oddsApi ? 'success' : 'failed'}`}>
                <span>🎰 Betting Odds API: </span>
                <span>{apiStatus.oddsApi ? '✅ Connected' : '❌ Failed'}</span>
              </div>
              
              {apiStatus.allWorking ? (
                <div className="success-message">
                  🚀 All systems ready! Your WNBA betting app is ready to build.
                </div>
              ) : (
                <div className="warning-message">
                  ⚠️ Create a .env file with your API keys to enable full functionality.
                </div>
              )}
            </div>
          )}
        </div>

        <div className="features-preview">
          <h2>🎯 Coming Soon</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <h3>📈 Confidence Ranking</h3>
              <p>AI-powered prop recommendations</p>
            </div>
            <div className="feature-card">
              <h3>🎛️ Custom Sliders</h3>
              <p>Personalize your betting strategy</p>
            </div>
            <div className="feature-card">
              <h3>👥 Player Following</h3>
              <p>Track your favorite players</p>
            </div>
            <div className="feature-card">
              <h3>📊 Betting Stories</h3>
              <p>Learn from your patterns</p>
            </div>
          </div>
        </div>
      </header>
    </div>
  )
}

export default App
