# Zoho Scheduler Widget Fork

This repository contains a React scheduler board for Zoho CRM / Zoho Creator booking records. It also includes the first Project Lunar repository skeleton for AppSheet, technician mobile, integrations, services, agents, governance documentation, and research notes.

## Current Widget Scope

- Timeline view grouped by service expert.
- Status filtering with `status-se` as the primary status field alias.
- Record inspector for the selected booking.
- Demo data when no backend proxy is configured.
- Proxy-based loading for real Zoho data.
- Standard Create React App layout under `src/` and `public/`.

The browser app does not store or send Zoho OAuth tokens directly. Use a backend/proxy endpoint for live Zoho API calls and expose only the scheduler records needed by the widget.

## Repository Skeleton

- `apps/`: AppSheet MVP, future technician field app, scheduler-widget packaging notes.
- `services/`: scheduler proxy and webhook worker placeholders.
- `integrations/`: Zoho and payment adapter placeholders.
- `packages/ui/`: future shared UI/design-system package.
- `agents/`: future AI agent registry and governance.
- `knowledge/`: ontology and prompt governance skeleton.
- `docs/`: governance, mobile plan, architecture, SOPs, research, and Zoho Creator workflow docs.
- `deployment/`: local and future hosted deployment notes.

Canonical plan files:

- [docs/governance/LUNAR_OPERATING_SYSTEM_MASTER_PLAN.md](docs/governance/LUNAR_OPERATING_SYSTEM_MASTER_PLAN.md)
- [docs/mobile/APPSHEET_INTERNAL_MOBILE_APP_PLAN.md](docs/mobile/APPSHEET_INTERNAL_MOBILE_APP_PLAN.md)
- [docs/zoho-creator-status-se-workflow.md](docs/zoho-creator-status-se-workflow.md)
- [docs/software-development-audit.md](docs/software-development-audit.md)
- [docs/research/build-your-own-x-fold-in.md](docs/research/build-your-own-x-fold-in.md)
- [docs/research/software-engineering-local-hosting-index.md](docs/research/software-engineering-local-hosting-index.md)

## Folded-In Reference

The `build-your-own-x` repository is being used as a software-engineering reference for categories that matter here, especially web servers, Docker, command-line tools, databases, Git, Shell, operating systems, and local hosting discipline. The reference is documented in [docs/research/build-your-own-x-fold-in.md](docs/research/build-your-own-x-fold-in.md) and [docs/research/software-engineering-local-hosting-index.md](docs/research/software-engineering-local-hosting-index.md).

## Field Mapping

The widget normalizes these Zoho fields:

| Widget field | Preferred Zoho field | Fallback aliases |
| --- | --- | --- |
| Booking ID | `ID` | `id`, `record_id`, `Record_ID` |
| Title | `Event_Title` | `Event Title`, `Booking Number`, `Deal_Name`, `Subject`, `Name` |
| Start | `Start_Time` | `Start Time`, `Start_DateTime`, `Start DateTime`, `Start_Date_Time` |
| End | `End_Time` | `End Time`, `End_DateTime`, `End DateTime`, `End_Date_Time` |
| Service expert | `Service_Experts` | `Service Experts`, `Service Provider`, `Service_Provider`, `Technician`, `Technicians` |
| Status | `status-se` | `Status_SE`, `Status_Se`, `status_se`, `Status`, `status` |

## Local Setup

```powershell
npm install
npm start
```

Open `http://localhost:3000`.

## Live Data

Create a local `.env` file from `.env.example` and point the widget at a backend endpoint:

```powershell
REACT_APP_ZOHO_SCHEDULER_PROXY_URL=http://localhost:8787/zoho/scheduler-records
```

The endpoint may return either an array of records or an object shaped like one of these:

```json
{ "data": [] }
{ "records": [] }
{ "appointments": [] }
```

Each record should include the mapped fields listed above.

## Verification

```powershell
npm test -- --watchAll=false --runInBand
npm run build
```

## Zoho Creator Workflow

See [docs/zoho-creator-status-se-workflow.md](docs/zoho-creator-status-se-workflow.md) for the Creator form/report workflow and the service-expert insertion pattern.
