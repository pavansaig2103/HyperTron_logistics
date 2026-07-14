# HyperTron Logistics Pvt. Ltd. Logistics Operations Platform

Enterprise logistics, fleet, shipment, warehouse, driver, GPS tracking, billing, payment, reporting, and AI-assistant prototype for **HyperTron Logistics Pvt. Ltd.**

Tagline: **Delivering Trust. Driving Excellence.**

## Company Overview

HyperTron Logistics Pvt. Ltd. is an Indian logistics and transportation company based in Hyderabad, Telangana. The platform models operations for steel transportation, JSW Steel material movements as mock logistics cargo, industrial raw materials, heavy cargo, construction materials, warehouse inventory, fleet operations, interstate deliveries, client billing, payment tracking, and GPS vehicle tracking.

## Features

- Branded landing page with hero, about, services, fleet statistics, testimonials, clients, contact, Google Maps, careers, and footer
- Demo login with React Hook Form and Zod validation
- Executive dashboard with internally consistent logistics KPIs and Recharts analytics
- Shipment management with search, status filter, pagination, export feedback, print/PDF fallback, and delivery timeline drawer
- Live GPS tracking simulation with realistic Indian routes and animated vehicles
- Inventory, fleet, drivers, clients, invoices, payments, reports, notifications, and settings modules
- HyperTron AI Logistics Copilot with 100 local FAQ responses and demo-mode fallback
- Dark and light mode, mobile bottom navigation, responsive tables, loading state, error boundary, and custom not-found page
- Vercel-ready Next.js App Router architecture

## Technology Stack

Next.js 15, React 19, TypeScript, TailwindCSS, Framer Motion, React Hook Form, Zod, Zustand, TanStack Table, Recharts, Lucide Icons, and date-fns.

## Folder Structure

```text
app/          Next.js app router pages, metadata, loading, error, and not-found UI
components/   Branded UI, landing page, login, dashboard, data table, and chatbot
lib/          Mock data and formatting utilities
store/        Zustand UI state
types/        Logistics domain types
```

## Installation

```bash
git clone <repository-url>
cd <project-folder>
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

```env
NEXT_PUBLIC_APP_NAME="HyperTron Logistics Pvt. Ltd."
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_DEMO_MODE="true"
AI_SERVER_API_KEY=""
```

`AI_SERVER_API_KEY` is optional and must remain server-only. The current prototype works fully in demo mode without an external AI service.

## Demo Credentials

The login form is prefilled for demo use:

- Email: `ops@hypertronlogistics.in`
- Password: `hypertron`

These are non-production demo credentials only.

## Production Verification

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Vercel Deployment

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Select the Next.js framework preset.
4. Add required environment variables from `.env.example`.
5. Deploy.
6. Verify landing, login, dashboard, maps, chatbot, tables, reports, and assets in production.

No custom server, Dockerfile, filesystem runtime writes, or custom Vercel configuration is required.

## Screenshots

Add production screenshots after the first Vercel deployment:

- Landing page
- Login page
- Executive dashboard
- Shipment table and timeline
- Live tracking
- AI copilot

## Troubleshooting

- On Windows PowerShell, run npm commands with `npm.cmd` if script execution policy blocks `npm.ps1`.
- If port `3000` is busy, run `npm run dev -- -p 3001`.
- If charts look compressed, refresh after the page finishes loading; all chart containers are responsive.

## Future Backend Integration

- Replace mock data in `lib/mock-data.ts` with API-backed services.
- Add authenticated route protection and role-based access control.
- Move invoice PDF generation to a server route or browser print workflow.
- Connect GPS tracking to a provider API through server-side environment variables.
- Optionally connect AI responses through a secure server route when `AI_SERVER_API_KEY` is present.
