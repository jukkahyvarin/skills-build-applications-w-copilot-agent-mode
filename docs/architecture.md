# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Use React 19 route components for presentation and the shared `getJson` API client for HTTP access. Keep loading, empty, success, and accessible error states in the components while leaving persistence and business rules in the backend.
- Logic tier decision: Keep Express routes limited to request/response handling and put validation, data lookup, aggregation, and workout matching in `octofit-tracker/backend/src/services/octofitService.ts`.
- Data tier decision: Define required, typed Mongoose fields for users, teams, activities, and workouts. Use ObjectId references for users and teams and preserve unrelated data during idempotent seed upserts.
- Activity tracking approach: Validate body fields and ObjectIds, verify that both referenced records exist, compute a positive points value from minutes, set `occurredAt` when creating the activity, and return deliberate 4xx responses for invalid input.
- Team management approach: Require a team name and mascot, default `members` to an empty array, validate Mongoose ObjectIds, and expose submitted team and member data through list/create responses.
- Leaderboard approach: Aggregate activity `points` by team, sort totals in descending order, and assign a 1-based rank while exposing `teamName`, `totalPoints`, and `rank`.
- Workout suggestions approach: Find the seeded user by email, determine a focus from recent activity or `fitnessGoal`, select workouts matching that focus, and return a 404-style 4xx response when the user or matching data is missing.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`
  - Failure means Mongoose model validation or seeded fixture behavior does not satisfy the data contract.
- API command: `npm run test:api --prefix octofit-tracker/backend`
  - Failure means routes or services do not satisfy activity, team, leaderboard, or workout API behavior.
- Frontend command: `npm test --prefix octofit-tracker/frontend`
  - Failure means route components, API loading, or accessible loading/empty/error states do not satisfy the presentation contract.
- Backend build command: `npm run build --prefix octofit-tracker/backend`
  - Failure means the Express/TypeScript implementation has type or compilation errors.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`
  - Failure means the React/TypeScript application has type or production-build errors.
