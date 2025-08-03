-- WNBA Betting App Database Schema

-- Players table
CREATE TABLE players (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    team VARCHAR(50) NOT NULL,
    position VARCHAR(10) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Games table
CREATE TABLE games (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    home_team VARCHAR(50) NOT NULL,
    away_team VARCHAR(50) NOT NULL,
    game_date TIMESTAMP NOT NULL,
    status VARCHAR(20) DEFAULT 'scheduled',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Player props table
CREATE TABLE player_props (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    player_id UUID REFERENCES players(id),
    game_id UUID REFERENCES games(id),
    prop_type VARCHAR(20) NOT NULL,
    line DECIMAL(4,1) NOT NULL,
    over_odds INTEGER NOT NULL,
    under_odds INTEGER NOT NULL,
    confidence INTEGER DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User bets table
CREATE TABLE user_bets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    prop_id UUID REFERENCES player_props(id),
    bet_type VARCHAR(10) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    odds INTEGER NOT NULL,
    placed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    result VARCHAR(10) DEFAULT 'pending'
);

-- User preferences table
CREATE TABLE user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(100) NOT NULL UNIQUE,
    favorite_teams TEXT[],
    followed_players UUID[],
    points_weight INTEGER DEFAULT 50,
    assists_weight INTEGER DEFAULT 50,
    rebounds_weight INTEGER DEFAULT 50,
    steals_weight INTEGER DEFAULT 50,
    blocks_weight INTEGER DEFAULT 50,
    threes_weight INTEGER DEFAULT 50,
    recent_form_weight INTEGER DEFAULT 50,
    matchup_weight INTEGER DEFAULT 50,
    home_away_weight INTEGER DEFAULT 50,
    risk_tolerance VARCHAR(20) DEFAULT 'moderate',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Player stats table (for historical data)
CREATE TABLE player_stats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    player_id UUID REFERENCES players(id),
    game_id UUID REFERENCES games(id),
    points INTEGER DEFAULT 0,
    assists INTEGER DEFAULT 0,
    rebounds INTEGER DEFAULT 0,
    steals INTEGER DEFAULT 0,
    blocks INTEGER DEFAULT 0,
    three_pointers_made INTEGER DEFAULT 0,
    minutes_played INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Betting stories table
CREATE TABLE betting_stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(100) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    statistic VARCHAR(500) NOT NULL,
    recommendation TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better performance
CREATE INDEX idx_player_props_player_id ON player_props(player_id);
CREATE INDEX idx_player_props_game_id ON player_props(game_id);
CREATE INDEX idx_player_props_confidence ON player_props(confidence DESC);
CREATE INDEX idx_user_bets_prop_id ON user_bets(prop_id);
CREATE INDEX idx_player_stats_player_id ON player_stats(player_id);
CREATE INDEX idx_player_stats_game_id ON player_stats(game_id);
CREATE INDEX idx_games_date ON games(game_date);