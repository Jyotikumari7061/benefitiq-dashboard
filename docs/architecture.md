# BenefitIQ — Architecture Overview

## System diagram

```
Browser
  └── React SPA (Vite)
        ├── React Router v6  (client-side routing)
        ├── AuthContext       (JWT token lifecycle)
        ├── Axios API client  (centralized, interceptors)
        └── Pages → Components → Charts / Tables / UI primitives

Nginx (reverse proxy)
  ├── / → React SPA (served as static files)
  └── /api/ → FastAPI backend

FastAPI (Python)
  ├── JWT middleware  (validate Bearer token on every protected route)
  ├── CORS middleware (allow configured origins)
  ├── Routes          (/api/v1/...)
  ├── Services        (business logic, pure functions)
  ├── SQLAlchemy ORM  (models)
  └── PostgreSQL      (via psycopg2)
```

## Data flow

```
User action (slider / filter / click)
  → Page component updates local state
  → useApi / useDebounce triggers Axios call
  → Axios interceptor injects JWT header
  → FastAPI validates token → calls service → queries DB
  → Response → React state → re-render
```

## Auth flow

```
POST /api/v1/auth/login  →  JWT access token
  → stored in localStorage
  → injected by Axios interceptor on every request
  → 401 from any endpoint → logout + redirect /login
```

## Frontend module map

| Module | Responsibility |
|--------|---------------|
| `services/api.js` | Single Axios instance, all endpoint helpers |
| `context/AuthContext.jsx` | Token storage, login/logout, user state |
| `hooks/useApi.js` | Generic async data fetcher with loading/error |
| `hooks/useDebounce.js` | Delay reactive effects (slider → API) |
| `components/ui/` | KPICard, Spinner, ErrorMessage, Badge, ProgressBar, AIInsightBox |
| `components/layout/` | AppShell, Sidebar, Topbar |
| `components/charts/` | RevenueChart, SegmentDonut, SpendBarChart, NegotiationRadar |
| `components/tables/` | PartnerTable (sortable, animated) |
| `pages/` | Route-level components, compose everything above |
| `utils/formatters.js` | Pure formatting functions (currency, %, counts) |

## Backend module map

| Module | Responsibility |
|--------|---------------|
| `main.py` | FastAPI app setup, middleware, route registration |
| `config.py` | Pydantic Settings — env vars with defaults |
| `database/engine.py` | SQLAlchemy engine, session factory, Base |
| `database/seed.py` | Demo data seeder |
| `models/` | SQLAlchemy ORM table definitions |
| `schemas/` | Pydantic v2 request/response shapes |
| `routes/` | FastAPI router files (thin — delegate to services) |
| `services/` | Business logic (pure functions, unit-testable) |
| `middleware/auth.py` | JWT validation FastAPI dependency |
| `utils/security.py` | bcrypt hashing, JWT encode/decode |

## Scalability notes

- Services layer is stateless → horizontal scaling ready
- DB sessions are per-request (no shared state)
- Frontend API layer is centralized → easy to swap base URL per environment
- All secrets in env vars → twelve-factor compliant
