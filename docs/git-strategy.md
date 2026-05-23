# Git Commit Strategy

## Initial push sequence

```bash
# 1. Initialise
git init
git branch -M main

# 2. Add remote
git remote add origin https://github.com/YOUR_USERNAME/benefitiq-dashboard.git

# 3. First commit — project scaffold
git add .gitignore README.md LICENSE .env.example docker-compose.yml
git commit -m "chore: initialise BenefitIQ project scaffold"

# 4. Backend
git add backend/
git commit -m "feat(backend): FastAPI app with JWT auth, SQLAlchemy models, and seeder"

# 5. Frontend foundation
git add frontend/package.json frontend/vite.config.js frontend/tailwind.config.js \
        frontend/postcss.config.js frontend/index.html frontend/src/main.jsx \
        frontend/src/App.jsx frontend/src/styles/ frontend/src/context/ \
        frontend/src/hooks/ frontend/src/services/ frontend/src/utils/
git commit -m "feat(frontend): Vite + React scaffold with auth, routing, and API layer"

# 6. UI components
git add frontend/src/components/
git commit -m "feat(frontend): layout, UI primitives, charts, and table components"

# 7. Pages
git add frontend/src/pages/
git commit -m "feat(frontend): all six dashboard pages complete"

# 8. Infra
git add nginx/ frontend/Dockerfile backend/Dockerfile
git commit -m "chore: Docker and Nginx configuration"

# 9. Docs
git add docs/
git commit -m "docs: architecture overview and commit strategy"

# 10. Push
git push -u origin main
```

## Ongoing branch strategy

```
main         ← production-ready only, PR-merge only
  └── develop ← integration branch
        ├── feature/partner-detail-modal
        ├── feature/export-csv
        ├── fix/segment-chart-responsive
        └── chore/upgrade-dependencies
```

## Commit message format (Conventional Commits)

```
<type>(<scope>): <short description>

Types:
  feat     — new feature
  fix      — bug fix
  chore    — tooling, deps, config
  docs     — documentation only
  refactor — no behaviour change
  test     — adding or updating tests
  perf     — performance improvement
  style    — formatting, no logic change

Examples:
  feat(backend): add partner tier filter to GET /partners
  fix(frontend): correct donut chart dark mode colors
  chore: bump chart.js to 4.4.3
  docs: update README setup instructions
```
