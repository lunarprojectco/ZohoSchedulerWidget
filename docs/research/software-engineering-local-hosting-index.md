# Software Engineering And Local Hosting Index

Source reference: https://github.com/codecrafters-io/build-your-own-x

This document translates the reference repo into the parts that matter for this workspace.

## Relevant Tutorial Families

- Web Server
- Docker
- Command-Line Tool
- Database
- Git
- Shell
- Operating System
- Front-end Framework / Library
- Network Stack
- Search Engine
- Template Engine
- Text Editor

## Local Hosting Takeaways

1. Keep the browser app runnable from the repo root.
2. Put backend boundaries behind a local service instead of browser secrets.
3. Treat Docker as the portable wrapper for local parity and deployment.
4. Keep developer scripts in repo, not in ad hoc one-off commands.
5. Separate runtime code from reference material.
6. Use Git as the release and archival boundary.
7. Use Shell and CLI tools for maintenance, not for hidden business logic.
8. Preserve the canonical data model in one place.

## Mapping To This Repo

| Build-your-own-x category | Repo application |
| --- | --- |
| Web Server | Zoho scheduler proxy and webhook service |
| Docker | Local parity and future packaging |
| Command-Line Tool | Maintenance scripts and repo automation |
| Database | Canonical operational and tenant-scoped data |
| Git | Branching, merge, release, archive |
| Shell | Local developer workflows |
| Operating System | Lunar OS governance and platform plan |
| Front-end Framework / Library | React scheduler widget and future UI packages |
| Network Stack | Webhook transport, sync queues, integration boundaries |
| Search Engine | Knowledge retrieval and future RAG layers |
| Template Engine | Document and prompt templates |
| Text Editor | Obsidian / knowledge authoring workflows |

## Local Hosting Standard

- The app should start from `npm start`.
- The production build should succeed from `npm run build`.
- Tests should run from `npm test -- --watchAll=false --runInBand`.
- Any new service should have a local port, a README, and a clear launch command.
- Any tutorial-derived learning should land in docs or research, not in runtime code until needed.
