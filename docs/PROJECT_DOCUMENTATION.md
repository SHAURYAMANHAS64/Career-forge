# CareerForge AI - Project Documentation

## 1. Project overview

CareerForge AI is a web application for career preparation. The current implementation
provides:

- A public landing page.
- User registration and login.
- Cookie-based JWT authentication.
- A protected career dashboard at `/home`.
- A logout API and token blacklist in the backend.
- Dashboard UI placeholders for resume analysis, interview preparation, job matching,
  settings, and help.

The resume, interview, job matching, settings, and help actions are currently visual
dashboard interactions. They do not yet have separate routes, backend endpoints, or
persistent feature data.

## 2. System architecture

```text
Browser
  |
  | React + React Router + Axios
  | credentials included on API requests
  v
Frontend dev server (http://localhost:5173)
  |
  | CORS-enabled HTTP requests
  v
Express API (http://localhost:3000)
  |
  | Mongoose
  v
MongoDB
```

### Main responsibilities

| Area | Responsibility |
| --- | --- |
| `frontend/` | User interface, routing, authentication state, and API calls |
| `backend/` | HTTP server, authentication controllers, JWT verification, and persistence |
| MongoDB | User records and revoked-token records |
| `docs/` | Project documentation |

## 3. Application startup flow

### Backend

1. `backend/server.js` loads environment variables with `dotenv`.
2. The Express application is imported from `backend/src/app.js`.
3. `connectDB()` connects Mongoose to `MONGODB_URI`.
4. The API listens on port `3000`.
5. Express enables JSON parsing, cookie parsing, and CORS for
   `http://localhost:5173` with credentials.
6. Authentication routes are mounted under `/api/auth`.

### Frontend

1. `frontend/src/main.jsx` mounts the React application.
2. `frontend/src/App.jsx` wraps the router with `AuthProvider`.
3. `frontend/src/app.routes.jsx` creates the browser routes.
4. `useAuth()` performs an initial `GET /api/auth/get-me` request.
5. The result populates the shared authentication context.
6. `Protected` renders `/home` only when a user is present; otherwise it redirects
   to `/login`.

## 4. User flows

### 4.1 First visit

1. The user opens `/`.
2. `LandingPage` is rendered.
3. The user can navigate to `/login` or `/register`.

### 4.2 Registration

1. The user enters a username, email, and password.
2. The browser calls `POST /api/auth/register`.
3. The backend validates required fields.
4. The backend rejects an existing email.
5. The password is hashed with bcrypt.
6. A user document is stored in MongoDB.
7. A JWT containing the user ID and username is generated with a one-day expiry.
8. The JWT is sent in the `token` cookie.
9. The frontend stores the returned user in `AuthContext` and navigates to `/home`.

### 4.3 Login

1. The user enters an email and password on `/login`.
2. The browser calls `POST /api/auth/login`.
3. The backend finds the user by email and compares the password with bcrypt.
4. Invalid credentials return `400` with `Invalid email or password`.
5. Valid credentials produce a one-day JWT in the `token` cookie.
6. The frontend updates `AuthContext` and navigates to `/home`.

### 4.4 Session restoration and route protection

1. `useAuth()` calls `GET /api/auth/get-me` when the provider is mounted.
2. The browser automatically sends the `token` cookie because Axios is configured
   with `withCredentials: true`.
3. `authUser` rejects a missing, blacklisted, expired, or invalid token.
4. A valid token is decoded and attached to `req.user`.
5. The backend returns the current user profile.
6. While the request is pending, `Protected` displays a loading state.
7. If the request fails, the user remains unauthenticated and is redirected to
   `/login` when visiting `/home`.

### 4.5 Logout

1. The client can call `GET /api/auth/logout`.
2. The backend reads the current `token` cookie.
3. If present, the token is saved in the blacklist collection.
4. The cookie is cleared.
5. The client-side auth state is set to `null` by `handleLogout`.

The current dashboard does not render a logout control, so logout is available through
the auth service/hook but is not currently exposed by a visible dashboard action.

## 5. Frontend routes

| Path | Component | Access | Purpose |
| --- | --- | --- | --- |
| `/` | `LandingPage` | Public | Product landing page |
| `/login` | `Login` | Public | Sign in |
| `/register` | `Register` | Public | Create an account |
| `/home` | `Protected(Home)` | Private | Career dashboard |

The login page contains a `/forgot-password` link, but no matching route is currently
registered.

## 6. Backend API

All endpoints are relative to `http://localhost:3000`.

### `POST /api/auth/register`

Creates a user and starts an authenticated session.

Request body:

```json
{
  "username": "Example User",
  "email": "user@example.com",
  "password": "minimum eight characters"
}
```

Success: `201`

```json
{
  "message": "User registered successfully",
  "user": {
    "id": "...",
    "username": "Example User",
    "email": "user@example.com"
  }
}
```

Possible validation responses include `400` for missing fields or an existing email.

### `POST /api/auth/login`

Authenticates an existing user.

Request body:

```json
{
  "email": "user@example.com",
  "password": "your-password"
}
```

Success: `200`. Invalid credentials return `400`.

### `GET /api/auth/get-me`

Returns the currently authenticated user. Requires the `token` cookie.

Success: `200`. Missing, revoked, expired, or invalid tokens return `401`.

### `GET /api/auth/logout`

Revokes the current token, clears the cookie, and returns `200`.

## 7. Data model

### User

Defined in `backend/src/models/user.model.js`.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `username` | String | Yes | Unique |
| `email` | String | Yes | Unique |
| `password` | String | Yes | Stored as a bcrypt hash |

### Blacklisted token

Defined in `backend/src/models/blacklist.model.js`.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `token` | String | Yes | Revoked JWT |
| `createdAt` | Date | Generated | Timestamp enabled |
| `updatedAt` | Date | Generated | Timestamp enabled |

## 8. Local development setup

### Prerequisites

- Node.js and npm.
- A running MongoDB instance or MongoDB Atlas database.

### Environment variables

Create `backend/.env` locally. Do not commit this file or expose its values in
documentation.

```dotenv
MONGODB_URI=<your MongoDB connection string>
JWT_SECRET=<a long random signing secret>
```

The backend reads `MONGODB_URI` in `src/config/database.js` and `JWT_SECRET` when
signing and verifying tokens.

### Install dependencies

```powershell
cd "D:\BEE SEM 5\backend"
npm install

cd "D:\BEE SEM 5\frontend"
npm install
```

### Run the backend

```powershell
cd "D:\BEE SEM 5\backend"
npm run dev
```

The backend runs at `http://localhost:3000`.

### Run the frontend

Open a second terminal:

```powershell
cd "D:\BEE SEM 5\frontend"
npm run dev
```

The frontend normally runs at `http://localhost:5173`.

### Build and lint the frontend

```powershell
cd "D:\BEE SEM 5\frontend"
npm run lint
npm run build
```

The backend currently has no automated test script; its `npm test` command exits
with an intentional placeholder error.

## 9. Directory guide

```text
backend/
  server.js                         Server entry point
  src/app.js                        Express middleware and route registration
  src/config/database.js            MongoDB connection
  src/controller/auth.controller.js Registration, login, logout, and profile handlers
  src/middlewares/auth.middleware.js JWT and blacklist validation
  src/models/user.model.js           User schema
  src/models/blacklist.model.js     Revoked-token schema
  src/routes/auth.routes.js          Authentication route definitions

frontend/
  src/main.jsx                      React entry point
  src/App.jsx                       Provider and router composition
  src/app.routes.jsx                Browser route definitions
  src/features/auth/                Auth context, hook, API, guard, and pages
  src/features/auth/pages/home.jsx  Current dashboard UI
```

## 10. Current implementation notes

- The frontend and backend use fixed local URLs. Deployment requires configurable API
  and frontend origins.
- The backend CORS origin is limited to `http://localhost:5173`.
- The JWT is placed in a cookie, but cookie security attributes such as `httpOnly`,
  `secure`, and `sameSite` are not explicitly configured yet.
- Authentication errors are logged in the frontend and returned to the page as API
  messages.
- The dashboard currently uses local mock values for scores, skills, activity, and
  career recommendations.
- The `frontend/src/features/ai/` directory does not currently contain an
  implemented AI service or screen.
- There are two `AuthProvider` definitions in the auth area; the active one imported
  by `App.jsx` is `auth.provider.jsx`, while `auth.context.jsx` owns the shared
  context.

## 11. Recommended next steps

1. Add a backend `.gitignore` and ensure `.env` is never committed.
2. Configure secure cookie options for production.
3. Add a visible logout action to the dashboard.
4. Add API and UI tests for registration, login, session restoration, protected
   routes, and logout.
5. Replace dashboard mock values with persisted feature APIs.
6. Add or remove the `/forgot-password` link until its route is implemented.
7. Consolidate the duplicate `AuthProvider` implementation.
