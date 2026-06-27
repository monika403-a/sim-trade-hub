# SimTrade Hub

Full-stack virtual stock trading simulator built with React, Redux, Material UI, Express, and MongoDB. Users can trade simulated stocks (buy, sell, short-sell), follow market news updates, and compare portfolio net worth on a leaderboard.

## Structure

- `app.js` - Express server entry point
- `config/` - Database connection and JWT config
- `models/` - Mongoose schemas (`User`, `Portfolio`, `Stock`, `News`)
- `routes/api/` - REST endpoints for auth, stocks, news, portfolio, and results
- `client/` - React + Redux frontend (`SiteHeader`, `MarketBoard`, `PortfolioOverview`, `TradeHistory`, `LeaderboardTable`)

## Setup

1. Install backend and frontend dependencies:

```bash
npm install
cd client && npm install
```

2. Set environment variables before running the server:

```env
mongoUri=your_mongodb_connection_string
LOGIN_PASSCODE=your_event_passcode
ADMIN_CODE=your_admin_code
```

3. Run both backend and client in development:

```bash
npm run dev
```

To point the frontend at a non-local backend, set `REACT_APP_API_URL` in `client/.env`.
