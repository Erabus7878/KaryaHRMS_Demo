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

## Demo login accounts

All demo accounts use the password: `Karya@123`

| Role | Demo email | Landing page |
|---|---|---|
| Employee | aarav.mehta@abcorg.in | My Space / Overview |
| Manager | arjun.bhatia@abcorg.in | Team Space |
| HR Admin | neha.kapoor@abcorg.in | Employee directory |
| Organization Admin | rohan.khanna@abcorg.in | Organization Space |

The login page also lets you select an account to auto-fill its email and password.

## Demo scope
Overview, employee directory, employee profile, team, organisation chart, attendance, leave management, **Payroll** (monthly fixed-30 demo calculations, salary package preview, team payout, payroll master preview and scheduled payslip email settings), performance, announcements, documents, assets, expenses, travel, calendar and workspace settings.

## Demo limitations
This is a frontend-only demonstration. Login and role selection are simulated in the browser and are not secure authentication. Demo data and state changes are local and are not persisted to a backend. There is no database, API, Karya Master Console, tenant provisioning or platform admin UI. Payroll screens use sample values and browser-local state only. Payroll approval, statutory calculations, PDF generation, scheduled email delivery, payment processing and audit persistence are not connected to production services.
