# CareerForge AI - Frontend

The frontend is a React 19 and Vite application with React Router, Axios,
Tailwind CSS, and Sass.

## Run locally

```powershell
npm install
npm run dev
```

Vite normally serves the application at `http://localhost:5173`. The frontend
expects the Express API at `http://localhost:3000` and sends cookie credentials
with Axios requests.

## Main routes

- `/` - landing page
- `/login` - login
- `/register` - registration
- `/home` - protected interview plan dashboard
- `/interview/:interviewId` - protected interview report

## Validation

```powershell
npm run build
npm run lint
```

The production build succeeds. ESLint currently reports existing unused imports,
hook dependency, and Fast Refresh warnings/errors. Sass also emits deprecation
warnings for legacy `darken()` and `lighten()` functions.

See [PROJECT_DOCUMENTATION.md](../docs/PROJECT_DOCUMENTATION.md) for the complete
project guide.
