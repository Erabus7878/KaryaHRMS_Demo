# Karya HRMS Demo — ABC Org

Organisation-facing HRMS frontend demo for ABC Org. This repository intentionally excludes the Karya platform admin console.

## Stack
- React + Vite
- lucide-react icons
- Recharts for dashboard visualisations
- Responsive CSS

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Demo scope
Overview, employee directory, employee profile, team, organisation chart, attendance, leave management, performance, announcements, documents, assets, expenses, travel, calendar and workspace settings.

Data is seeded locally in `src/data.js`. State changes are demo-only and are not persisted to a backend. No authentication, database, API, Karya Master Console, tenant provisioning or platform admin UI is included.
