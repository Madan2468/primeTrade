# PrimeTradeAI — Scalable Full-Stack Task Management

A production-ready REST API and React frontend featuring JWT authentication and Role-Based Access Control (RBAC).

## 🚀 Quick Start (Docker)

1. **Clone & Setup**:
   ```bash
   # Add your MongoDB URI to backend/.env (if not using local)
   docker-compose up --build
   ```
2. **Access**:
   - Frontend: `http://localhost:3001`
   - Backend API: `http://localhost:5001/api/v1`
   - Health Check: `http://localhost:5001/api/v1/health`

## 🛠 Tech Stack

- **Backend**: Node.js + Express + TypeScript
- **Database**: MongoDB + Mongoose
- **Caching**: Redis (Service included in compose)
- **Auth**: JWT (Access + Refresh Tokens) + bcrypt
- **UI**: React 18 + Vite + TailwindCSS + Lucide Icons + Framer Motion
- **DevOps**: Docker + Docker Compose

## 🗝 Scalability Note

This architecture was designed with growth and performance in mind:

1. **Horizontal Scaling (Statelessness)**: 
   - The backend uses JWTs for authentication, making it completely stateless. You can spin up multiple instances of the backend container behind a Load Balancer (like Nginx) without needing session sticking.
   - All session validation (Refresh Tokens) happens against the central MongoDB cluster.

2. **Microservices Readiness**:
   - The codebase is structured into "Modules" (Auth, Tasks, Users). Each module is logically isolated and can be extracted into a separate microservice with minimal refactoring.
   - The standard `sendResponse` and `errorHandler` ensure consistent communication across potential microservices.

3. **Database Performance**:
   - **Mongoose / MongoDB**: Uses sharding-ready collections. Connection pooling is handled automatically by the driver.
   - **Indexing**: Frequent queries (like `user` tasks and `token` lookups) are indexed. 
   - **TTL (Time To Live)**: Refresh tokens automatically expire and are purged by MongoDB using a TTL index, keeping the database lean.

4. **Caching Strategy (Active)**:
   - **Redis Integration**: Implemented a high-speed caching layer for `GET /tasks`.
   - **Read-Aside Pattern**: Fetches from Redis first; falls back to MongoDB and populates cache on miss.
   - **Smart Invalidation**: Cache is automatically purged on any mutation (Create/Update/Delete) to ensure data freshless.

5. **Security & Observability**:
   - **Input Validation**: Custom `validate` middleware using **Zod** schemas prevents malformed data from reaching the controllers.
   - **NoSQL Injection Protection**: `express-mongo-sanitize` is active at the middleware level to scrub malicious MongoDB operators.
   - **Structured Logging**: Replaced standard console logs with **Winston**, providing distinct levels (`info`, `warn`, `error`) and structured timestamps for tactical troubleshooting.

## 📡 API Endpoints

### Auth
- `POST /register`: Create a new user (USER or ADMIN)
- `POST /login`: Get Access Token + Refresh Token
- `POST /refresh`: Revive session with Refresh Token

### Tasks (CRUD)
- `GET /tasks`: List my tasks (Admins see all)
- `POST /tasks`: Create a new task
- `PUT /tasks/:id`: Update status/priority
- `DELETE /tasks/:id`: Delete task

### Admin
- `GET /users`: List all users (Admin only)
- `PUT /users/:id/role`: Promote/Demote user (Admin only)
