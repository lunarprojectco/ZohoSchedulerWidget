# Lunar Operating System Master Plan

Status: skeleton
Owner: Alberta Indoor Comfort / Project Lunar
Canonical scope: repository governance, platform architecture, knowledge operating system, and implementation standards.

## Purpose

This document is the governance charter for the Project Lunar operating system. It defines how code, documentation, AppSheet prototypes, future custom apps, integrations, AI agents, and operational knowledge stay connected as one system.

## Source Of Truth Rules

- The canonical operational database owns business records.
- External SaaS systems are integrations, not permanent canonical owners, unless an ADR says otherwise.
- Every module must have a README, owner, dependencies, and consumers.
- Every architecture change requires an ADR.
- Every integration must use an adapter boundary.
- Every AI agent must have scope, permissions, evals, and audit logs.
- Every automation must be observable and reversible.
- No credentials in browser source, markdown notes, or user-editable tables.
- No destructive migrations without backup and rollback documentation.

## Workstreams

1. Knowledge Operating System
2. Platform Foundation
3. CRM Layer
4. Dispatch and Scheduling
5. Communications
6. Inventory
7. Payroll
8. Marketing
9. AI Workforce
10. Analytics
11. Technician Mobile and AppSheet MVP
12. Governance and Compliance

## Canonical Plan Links

- AppSheet and technician mobile plan: [../mobile/APPSHEET_INTERNAL_MOBILE_APP_PLAN.md](../mobile/APPSHEET_INTERNAL_MOBILE_APP_PLAN.md)
- Zoho Creator scheduler workflow: [../zoho-creator-status-se-workflow.md](../zoho-creator-status-se-workflow.md)

## Drift Guardrails

- No duplicate business logic across modules.
- No direct database access from UI components.
- No hard-coded credentials or tenant-specific values.
- No bypassing the API layer.
- No undocumented tables or endpoints.
- No orphaned documentation.
- No AI-generated code merged without tests and review.
- No changes to canonical schemas without updating ontology, documentation, and graph references.

## Pull Request Compliance Checklist

- Repository structure updated when new folders are introduced.
- README updated for every new module.
- ADR added for architecture, schema, auth, tenant, or integration changes.
- API contract documented for new public interfaces.
- Permission impact reviewed.
- Knowledge graph links updated.
- Agent registry updated when AI behavior changes.
- Tests added or an explicit test gap is documented.
- Security and dependency risks reviewed.
