# URL Shortener (MERN)

A simple URL shortener built with MongoDB, Express, React and Node.js.

## Features
- Submit a long URL and receive a short URL
- Visiting the short URL redirects to the original
- Admin page to list all short URLs and view visit counts (protected by ADMIN_KEY)

## Structure
- `server/` — Express backend (API + redirect)
- `client/` — React frontend

## Setup

### Backend
1. `cd server`
2. `cp .env.example .env` and set `MONGO_URI`, `BASE_URL`, `PORT`, `ADMIN_KEY`
3. `npm install`
4. `npm run dev` (requires nodemon) or `npm start`

### Frontend
1. `cd client`
2. `npm install`
3. `npm start` (runs on port 3000 by default)

## Notes
- The backend uses `nanoid` to generate short codes.
- Admin endpoints are protected by an `ADMIN_KEY` header token.

