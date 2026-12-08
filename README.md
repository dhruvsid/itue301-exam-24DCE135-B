# MediSlot — Set B ready-to-run implementation

This is a complete React + Express + MongoDB starter implementing the main Set B requirements.

## 1. Requirements
- Node.js 18+ and MongoDB running locally (or a MongoDB connection URI).
- Two terminals: one for backend and one for frontend.

## 2. Setup
### Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and keep the local MongoDB URI or replace it with your own URI. Set a private JWT secret.
```bash
npm run seed
npm run dev
```
Backend runs at `http://localhost:5000`.

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL printed in the terminal.

## 3. Demo
1. Register a patient account (role is forced to `patient` by the server).
2. Sign in with that account.
3. Choose an available doctor, date, slot and visit type; book.
4. Open My appointments; cancel a booked appointment.
5. A video appointment fee is 80% of the in-person fee, calculated on the server.
6. One seeded doctor is unavailable to demonstrate availability validation.

## 4. API endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/auth/register` | Public; creates patient |
| POST | `/api/v1/auth/login` | Public; JWT expires in 1 hour |
| GET | `/api/v1/doctors` | Public; cache enabled |
| PATCH | `/api/v1/doctors/:id` | Doctor |
| POST | `/api/v1/appointments` | Patient |
| GET | `/api/v1/appointments/my` | Patient |
| PATCH | `/api/v1/appointments/:id/cancel` | Owning patient |
| PATCH | `/api/v1/appointments/:id/status` | Doctor |

## 5. Task 5 evidence
### Cache
`GET /api/v1/doctors` returns `X-Cache: MISS` on first request and `X-Cache: HIT` on a repeat request within 60 seconds. Run it three times and record response times from Thunder Client. The cache is invalidated when a doctor availability update succeeds.
### EventEmitter
After a successful booking response, an EventEmitter schedules a reminder log after 2 seconds. This demonstrates asynchronous work without delaying the HTTP response.
### Scaling discussion
For three application instances behind a load balancer, each instance has its own in-memory NodeCache. A cache update on one instance does not invalidate the other two. In production, use shared Redis cache/pub-sub, stateless JWT authentication, a shared MongoDB database, health checks, and a load balancer. The in-process EventEmitter is also instance-local; use a durable queue (e.g. BullMQ/Redis) for reliable cross-instance reminders.

## 6. Build comparison
From `frontend` run:
```bash
npm run build
```
Vite outputs production assets in `frontend/dist`. To demonstrate lazy loading, compare the generated JS chunks: the doctor panel is dynamically imported and should be emitted as a separate chunk. Use browser DevTools Network tab, disable cache, reload `/`, and compare initial JS transferred with the doctor chunk loaded only when the Doctor Panel route is visited. Capture screenshots for practical evidence.

## 7. Evaluation notes / honest limitations
- The DoctorPanel is lazy-loaded and demonstrates Suspense. The backend endpoint for listing doctor-specific appointments is not included in the required eight endpoints, so the page explains that the status endpoint can be tested with Thunder Client using a doctor JWT.
- To test doctor-only endpoints, create a doctor account directly in MongoDB and set its `role` to `doctor`, then sign in with that account to obtain a doctor JWT. Never allow public registration to choose a privileged role.
- Appointment collision is checked at application level. For high-concurrency production systems, add a database-level reservation strategy/transaction to prevent race conditions.
