# CareerForge AI - Project Documentation

Last verified: 2026-12-09

## 1. Project overview

CareerForge AI is a full-stack React and Express application for AI-assisted interview preparation.
The implemented application provides:

- Public landing, login, and registration pages.
- Cookie-based JWT authentication with session restoration.
- Token revocation on logout.
- A protected interview dashboard.
- Resume PDF text extraction.
- Google Gemini-powered interview report generation.
- Technical questions, behavioral questions, skill-gap analysis, and a seven-day preparation plan.
- Per-user interview report history.
- AI-generated, downloadable resume PDFs.

Several footer links such as Privacy Policy, Terms of Service, and Help Center are
placeholders, and forgot-password is not implemented.

## 2. System architecture

```text
Browser
  |
  | React 19 + React Router + Axios
  | credentials included on API requests
  v
Vite frontend (http://localhost:5173)
  |
  | CORS-enabled HTTP requests
  v
Express 5 API (http://localhost:3000)
  |
  +-- JWT/cookie middleware
  +-- Multer in-memory resume upload
  +-- PDF text extraction
  +-- Google Gemini service
  +-- Puppeteer PDF generation
  |
  | Mongoose
  v
MongoDB
```

### Main responsibilities

| Area | Responsibility |
| --- | --- |
| `frontend/` | React UI, routing, authentication and interview state, API calls |
| `backend/` | Express server, authentication, interview generation, PDF operations |
| MongoDB | User records, revoked JWTs, and generated interview reports |
| Google Gemini | Interview analysis and tailored resume HTML generation |
| Puppeteer | Conversion of generated resume HTML to PDF |
| `docs/` | Project documentation |

## 3. Technology stack

### Frontend

- React 19
- React Router 7
- Axios
- Tailwind CSS 4
- Sass
- Lucide React
- Vite 8
- ESLint 10

### Backend

- Node.js with CommonJS modules
- Express 5
- Mongoose 9
- MongoDB
- JSON Web Tokens
- bcrypt
- cookie-parser
- CORS
- Multer
- pdf-parse
- Google GenAI SDK
- Zod
- Puppeteer

## 4. Application startup flow

### Backend

1. `backend/server.js` loads `backend/.env` with `dotenv`.
2. It imports `backend/src/app.js`.
3. `connectDB()` connects Mongoose using `MONGODB_URI`.
4. The API listens on port `3000`.
5. Express enables JSON and cookie parsing.
6. CORS permits `http://localhost:5173` and credentialed requests.
7. Authentication routes are mounted at `/api/auth`.
8. Interview routes are mounted at `/api/interview`.

### Frontend

1. `frontend/src/main.jsx` mounts the React application.
2. `frontend/src/App.jsx` wraps the router with `AuthProvider` and `InterviewProvider`.
3. `frontend/src/app.routes.jsx` creates the browser routes.
4. `AuthProvider` calls `GET /api/auth/get-me` to restore a cookie-backed session.
5. `Protected` renders private routes only after session loading finishes and a user exists.
6. `InterviewProvider` stores loading, error, current report, and report-list state.

## 5. Frontend routes

| Path | Component | Access | Purpose |
| --- | --- | --- | --- |
| `/` | `LandingPage` | Public | Product landing page |
| `/login` | `Login` | Public | Sign in |
| `/register` | `Register` | Public | Create an account |
| `/home` | `Protected(Home)` | Private | Create a report and list recent reports |
| `/interview/:interviewId` | `Protected(Interview)` | Private | View questions, roadmap, score, and skill gaps |

The login page links to `/forgot-password`, but no route or backend flow currently
implements password recovery.

## 6. Backend API

All endpoints use `http://localhost:3000` by default.

### Authentication

#### `POST /api/auth/register`

Creates a user and sets a `token` cookie.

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

The backend rejects missing fields and duplicate email addresses.

#### `POST /api/auth/login`

Authenticates with email and password. Valid credentials set a one-day JWT in the
`token` cookie. Invalid credentials return `400`.

#### `GET /api/auth/get-me`

Returns the current user. Requires the `token` cookie and authentication middleware.
Missing, expired, invalid, or revoked tokens return `401`.

#### `GET /api/auth/logout`

Adds the current JWT to the blacklist collection, clears the cookie, and returns
`200`.

### Interview reports

All interview endpoints require the `token` cookie.

#### `POST /api/interview/`

Creates an AI-generated interview report.

Multipart form fields:

| Field | Type | Requirement |
| --- | --- | --- |
| `resume` | PDF file | Used for resume text extraction; maximum size is 3 MB |
| `jobDescription` | Text | Target role description |
| `selfDescription` | Text | Candidate experience and strengths |

The UI accepts either a resume or a self-description, but the current backend route
requires `resume` and currently returns `400` when no file is uploaded.

Success: `201`, including the saved interview report.

#### `GET /api/interview/report/:interviewId`

Returns one report only when it belongs to the authenticated user.

Success: `200`. An unknown or unauthorized report returns `404`.

#### `GET /api/interview/`

Returns the authenticated user's report summaries, newest first. Full report content
and source resume/job-description text are excluded from list responses.

#### `POST /api/interview/resume/pdf/:interviewReportId`

Uses the saved resume, self-description, and job description to generate HTML with
Gemini, converts it to PDF with Puppeteer, and returns a PDF download.

The current controller loads the report by ID without an explicit user ownership
check, so this endpoint should be hardened before production use.

## 7. User flows

### Registration

1. The user submits username, email, and password.
2. Required fields are checked and the email is checked for uniqueness.
3. The password is hashed with bcrypt using 10 rounds.
4. The user is stored in MongoDB.
5. A one-day JWT is issued and placed in the `token` cookie.
6. `AuthContext` receives the user and the frontend navigates to `/home`.

### Login

1. The user submits email and password.
2. The backend finds the user and compares the password using bcrypt.
3. Valid credentials issue a JWT and update `AuthContext`.
4. The frontend navigates to `/home`.

### Session restoration

1. `AuthProvider` calls `get-me` on application mount.
2. The cookie is sent automatically because Axios uses `withCredentials: true`.
3. Authentication middleware checks the blacklist and verifies the JWT.
4. The provider sets or clears the current user.
5. `Protected` waits while loading, then redirects unauthenticated users.

### Logout

1. `handleLogout()` calls `GET /api/auth/logout`.
2. The backend stores the token in the blacklist collection.
3. The backend clears the `token` cookie.
4. `AuthContext` is cleared.

There is currently no visible logout button in the implemented dashboard UI.

### Interview generation

1. The user enters a job description and optionally a self-description.
2. The user uploads a PDF resume from `/home`.
3. The frontend sends a multipart request to `/api/interview/`.
4. pdf-parse extracts text from the PDF.
5. Gemini generates a match score, questions, skill gaps, and a seven-day plan.
6. Zod validates the returned JSON.
7. The report is stored against the authenticated user.
8. The frontend navigates to `/interview/:interviewId`.

### Recent reports

The home provider loads report summaries. Report cards show title, creation date,
and match score and navigate to the full report page.

### Resume download

The interview screen calls the PDF generation endpoint and downloads the returned
blob as `resume_<interviewId>.pdf`.

## 8. Data model

### User

Defined in `backend/src/models/user.model.js`.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `username` | String | Yes | Stored as supplied |
| `email` | String | Yes | Unique |
| `password` | String | Yes | bcrypt hash |

### Blacklisted token

Defined in `backend/src/models/blacklist.model.js`.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `token` | String | Yes | Revoked JWT |
| `createdAt` | Date | Generated | Expiration timestamp is configured |

### Interview report

Defined in `backend/src/models/interviewReport.model.js`.

| Field | Type | Notes |
| --- | --- | --- |
| `user` | ObjectId | References the owning user |
| `title` | String | Required report title |
| `resume` | String | Extracted PDF text |
| `selfDescription` | String | Candidate description |
| `jobDescription` | String | Required target role description |
| `matchScore` | Number | Range 0-100 |
| `technicalQuestions` | Array | Question, intention, and model answer |
| `behavioralQuestions` | Array | Question, intention, and model answer |
| `skillGaps` | Array | Skill and severity (`low`, `medium`, or `high`) |
| `preparationPlan` | Array | Day, focus, and tasks |
| `createdAt` / `updatedAt` | Dates | Automatically maintained |

## 9. Local development setup

### Prerequisites

- Node.js and npm
- MongoDB or MongoDB Atlas
- A Google Gemini API key
- A Chromium installation compatible with Puppeteer, or a Puppeteer-supported browser environment

### Backend environment variables

Create `backend/.env` locally. Do not commit `.env`.

```dotenv
MONGODB_USERNAME=<optional database username>
MONGODB_PASSWORD=<optional database password>
MONGODB_URI=<MongoDB connection string>
JWT_SECRET=<long random signing secret>
GOOGLE_GENAI_API_KEY=<Google Gemini API key>
```

`MONGODB_URI` is used directly by Mongoose. `MONGODB_USERNAME` and
`MONGODB_PASSWORD` are present in the local environment but are not currently read by
the database configuration.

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

The API listens at `http://localhost:3000`.

### Run the frontend

Open a second terminal:

```powershell
cd "D:\BEE SEM 5\frontend"
npm run dev
```

Vite normally serves the frontend at `http://localhost:5173`.

### Validation commands

```powershell
cd "D:\BEE SEM 5\frontend"
npm run build
npm run lint

cd "D:\BEE SEM 5\backend"
npm test
```

As of 2026-12-09:

- The frontend production build succeeds.
- The frontend lint command reports existing unused imports/variables and React hook dependency warnings.
- Sass emits deprecation warnings for `darken()` and `lighten()`.
- The backend has no real test suite. `npm test` exits with an intentional placeholder error.

## 10. Directory guide

```text
backend/
  server.js                         HTTP server entry point
  src/app.js                        Express middleware and route registration
  src/config/database.js            MongoDB connection
  src/controller/auth.controller.js Registration, login, logout, profile
  src/controller/interview.controller.js Report and PDF handlers
  src/middlewares/auth.middleware.js JWT and blacklist validation
  src/middlewares/file.middleware.js Multer upload limits
  src/models/user.model.js          User schema
  src/models/blacklist.model.js     Revoked JWT schema
  src/models/interviewReport.model.js Generated report schema
  src/routes/auth.routes.js         Authentication routes
  src/routes/interview.routes.js    Interview routes
  src/services/ai.service.js        Gemini report and resume generation

frontend/
  src/main.jsx                      React entry point
  src/App.jsx                       Provider composition
  src/app.routes.jsx                Browser routes
  src/features/auth/                Authentication UI, state, and API
  src/features/interview/           Dashboard, report UI, state, and API

docs/
  PROJECT_DOCUMENTATION.md          Detailed project guide
```

## 11. Current implementation notes and known gaps

- Frontend and backend URLs are fixed to localhost.
- CORS is limited to `http://localhost:5173`.
- JWT cookies do not explicitly set `httpOnly`, `secure`, or `sameSite`.
- Authentication middleware rejects blacklisted, expired, missing, and invalid tokens.
- The backend resume endpoint requires an uploaded PDF despite UI copy mentioning resume or self-description alternatives.
- The resume PDF endpoint needs an ownership check equivalent to report retrieval.
- The dashboard UI does not expose logout.
- `/forgot-password` is linked but not routed.
- Footer Privacy Policy, Terms of Service, and Help Center links are placeholders.
- Dashboard report data is persisted; no job-matching or separate settings feature is implemented.
- There are no automated backend tests.
- The frontend has lint errors and Sass deprecation warnings.

## 12. Recommended next steps

1. Add password recovery or remove the existing login link.
2. Add a visible, user-triggered logout action.
3. Support the documented resume-or-self-description behavior in the backend.
4. Enforce report ownership on the resume PDF endpoint.
5. Add secure, environment-aware cookie settings and configurable frontend origins.
6. Add backend and frontend tests for auth and interview flows.
7. Fix frontend lint errors and replace deprecated Sass color functions.
8. Replace placeholder footer links or implement their pages.
9. Add API startup error handling and avoid connecting with missing environment configuration.
