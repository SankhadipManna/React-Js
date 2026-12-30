# MERN Starter

## Setup
1. `npm run install:all`
2. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and `JWT_SECRET`.
3. `npm run dev` starts the API on http://localhost:5000 and the client on http://localhost:5173.

## Structure
- `server/` Express API (config, models, routes, controllers, middleware)
- `client/` React app built with Vite (api, context, pages, components)
