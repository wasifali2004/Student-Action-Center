<!-- Summarizes the architecture choices for the action center. -->
# Architecture

The project is split into root-level `backend` and `frontend` folders so each app can keep its own package scripts, dependencies, and runtime settings. This is not a monorepo with shared packages; the folders are simply co-located to make local development straightforward.

Frontend state is managed with local React state only. `App.tsx` owns the loaded action center payload and updates task status in place after the API confirms a change, so there is no external store or client cache layer to maintain.

Urgency is computed on the backend to keep priority interpretation in one source of truth. The UI receives a ready-to-render `urgencyLevel` and task priority labels instead of duplicating business rules in React components.
