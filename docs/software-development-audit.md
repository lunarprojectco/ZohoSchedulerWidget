# Software Development Audit

Status: working audit
Scope: current repository, local developer experience, and the build-your-own-x reference repo folded into the docs layer.

## Executive Summary

The repository now has a working CRA widget, a docs skeleton for the broader Lunar OS plan, and a runnable local dev server. The main software-development gap is not runtime behavior; it is repository discipline. Root-level legacy files existed outside the application tree, and the repo now has an explicit software-engineering reference layer instead of leaving that knowledge implicit.

## What Is Working

- `npm start` runs locally on `http://localhost:3000`.
- `npm test -- --watchAll=false --runInBand` passes.
- `npm run build` passes.
- The scheduler widget is normalized around `Event_Title`, `Start_Time`, `End_Time`, `Service_Experts`, and `status-se`.
- Demo data is available when no backend proxy is configured.
- The repository now has a canonical docs skeleton for governance, mobile, integrations, services, packages, and knowledge.

## What Was Folded In

- Archived root artifacts:
  - `docs/archive/legacy-widget-artifacts/Timeline.css`
  - `docs/archive/legacy-widget-artifacts/fallback.js`
- The `build-your-own-x` reference repo has been folded in as a research target, not copied wholesale.
- The relevant categories for this repo are:
  - Web Server
  - Docker
  - Command-Line Tool
  - Database
  - Git
  - Shell
  - Operating System

## Current Gaps

- There is no backend proxy service implemented yet for Zoho reads.
- There is no AppSheet implementation yet, only a plan skeleton.
- There is no permissions model, tenant model, or webhook worker in code yet.
- There is no runtime use of the research material yet beyond docs.
- Root-level legacy files needed archival cleanup, which is now done for the two orphaned items that were still tracked at the top level.

## Implementation Matrix

### Code

- Keep the CRA widget runnable from the repo root.
- Move Zoho reads behind `services/scheduler-proxy` before adding live auth logic.
- Add `services/webhook-worker` only when there is a concrete event contract to process.
- Keep browser code free of secrets, tenant logic, and direct provider credentials.

### Docs

- Keep the governance plan canonical in `docs/governance`.
- Keep the AppSheet / internal mobile plan canonical in `docs/mobile`.
- Keep software engineering references in `docs/research`.
- Keep legacy runtime files only in `docs/archive/legacy-widget-artifacts`.

### Research

- Treat `build-your-own-x` as an implementation reference for web server, Docker, CLI, database, Git, shell, and operating-system patterns.
- Use the local-hosting index as the bridge between the reference repo and this workspace.

### Repository Discipline

- No orphaned root-level runtime files.
- No duplicate source of truth across docs.
- No copied reference content in runtime code.
- No new folder without a README and an owner.

## Local Hosting Notes

- The repository should keep local developer workflows runnable from the root with `npm start`, `npm test`, and `npm run build`.
- Any future backend or worker should have a separate local entry point and a documented port.
- External services should be reached through adapters or proxies, not from browser code.
- If a dependency is only needed for reference, it belongs in docs or research, not in app runtime code.

## Next Fold-In Targets

1. Build a scheduler proxy service for Zoho reads.
2. Add a doc index for software-engineering and local-hosting references.
3. Convert the AppSheet plan into implementation tickets or subdocs.
4. Add ADRs for any new service boundaries.
5. Keep legacy files archived instead of leaving them at the repo root.
