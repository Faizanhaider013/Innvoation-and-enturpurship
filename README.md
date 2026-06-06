# CliniqFlow

A beautiful, fully clickable **frontend-only** demo of a clinic & pharmacy SaaS
platform for Pakistan. No backend, no database, no API calls — all data is
hardcoded mock data in `src/data/mockData.js`.

## Tech Stack

- **React 18** + **Vite**
- **React Router v6**
- **Tailwind CSS**
- **Framer Motion** (page transitions & animations)
- **Lucide React** (icons)
- **Recharts** (admin analytics)

## Getting Started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build
npm run preview  # preview the production build
```

## Demo Login

Open the app → you land on `/login`. Pick **any** role and click
**Login to Dashboard**. Credentials are prefilled (demo mode).

| Role         | Lands on                  |
| ------------ | ------------------------- |
| Doctor       | `/doctor/queue`           |
| Receptionist | `/receptionist/register`  |
| Pharmacist   | `/pharmacist/incoming`    |
| Admin        | `/admin/overview`         |

The **WhatsApp Preview** page is reachable from the sidebar for every role.

## Project Structure

```
src/
├── App.jsx              # Router + page transitions
├── context/             # AuthContext (role + user)
├── data/                # All mock/static data
├── layouts/             # MainLayout, Topbar, Sidebar
├── components/          # Reusable UI (StatCard, Badge, Toast, …)
├── pages/               # One file per screen, grouped by role
└── utils/               # formatDate, getInitials, helpers
```

## Notes

- Every button does something (navigate, toast, toggle panel, etc.).
- Fully responsive: sidebar on desktop, bottom nav on mobile.
- Tailwind-only styling; the only stylesheet is `src/index.css`.
