<!-- Explains how to install and run the Counselor Student Action Center. -->
# Counselor Student Action Center

Professional internal dashboard for school counselors to triage student actions, urgency, and unread messages.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer

## Backend

```bash
cd backend
npm install
npm run dev
```

The backend runs on `http://localhost:3001` by default. Change it by setting `PORT`, for example `PORT=4001 npm run dev`.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` by default. Change the API target with `VITE_API_BASE_URL`, for example `VITE_API_BASE_URL=http://localhost:4001 npm run dev`.

## Running Tests

```bash
# Backend tests
cd backend && npm run test

# Frontend tests
cd frontend && npm run test
```

![Test output](test-output.png)

## Performance & Production Decisions

- In-memory data store: fast reads and no persistence, which is acceptable for this scale; in production this would be replaced with a database.
- Request IDs: every server error can be traced in logs without exposing internal details to the client.
- Morgan logging: low overhead request logs give visibility into slow or failing requests in production.
- Component-level error boundaries: frontend boundaries prevent one broken section from crashing the whole page.
- No global state library: local React state is enough for a single-page tool with one data source.
