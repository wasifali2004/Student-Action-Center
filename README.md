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
