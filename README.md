# TaskFlow

**Project & task management SaaS**

Plan projects, assign tasks and move work across a team board.

![Backend](https://github.com/huda-barkhad/TaskFlow/actions/workflows/backend-ci.yml/badge.svg) ![Frontend](https://github.com/huda-barkhad/TaskFlow/actions/workflows/frontend-ci.yml/badge.svg)

## Explore TaskFlow

[Frontend](frontend/src/features/tasks/) · [Backend](backend/app/) · [Controllers](backend/app/controllers/) · [Routes](backend/app/routes/) · [Models](backend/app/models/) · [Services](backend/app/services/) · [API reference](docs/api.md)

**Follow a request**

[routes/tasks.mjs](backend/app/routes/tasks.mjs) → [controllers/tasks.mjs](backend/app/controllers/tasks.mjs) → [services/tasks.mjs](backend/app/services/tasks.mjs) → [repositories/tasks.mjs](backend/app/repositories/tasks.mjs)

## What you can do

- Switch between projects and see who leads each one.
- Assign tasks with owners, priorities and due dates.
- Move tasks through To do, In progress and Done. Overdue counts exclude completed work.

## Try it locally

Install Node.js 24+ with npm. In one terminal, run the following from the project root.

~~~sh
cd backend
npm run provision -- demo admin
npm run seed -- demo
npm start
~~~

Save the generated key privately. The optional seed imports three projects and twelve tasks once per workspace. In a second terminal, start the frontend from the project root.

~~~sh
cd frontend
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000) and enter the key. Use a fresh workspace name instead of demo for an empty workspace. To add a viewer, run npm run provision -- demo viewer inside backend.

## Walkthrough

Create a project, assign a high-priority task with a due date, then move it to Done. The board recalculates completion and overdue counts.

## How it works

| Layer | Implementation |
|---|---|
| UI | Next.js App Router, React, feature components |
| API | Node.js REST, controllers, role checks, validation |
| Storage | SQLite, tenant-scoped repositories, migrations |
| Assistant | Optional OpenRouter integration with scoped citations |
| Tests | Node test runner, Playwright, GitHub Actions |

Copy [backend/.env.example](backend/.env.example) to backend/.env for optional AI. Set OPENROUTER_API_KEY and AI_DEFAULT_MODEL. The server sends selected records and questions to OpenRouter only on request. Keep keys private and use fictional data.

## Checks

~~~sh
npm test --prefix backend
npm test --prefix frontend
npm run build --prefix frontend
npm install --no-save @playwright/test@1.66.1
npx playwright install chromium
npx playwright test
~~~

Stop local servers before browser tests and use a disposable database. CI builds and tests both layers.

## Sample scope

Owners are text labels. Invitations, email reminders and recurring tasks are outside the sample. This learning project uses operator-issued workspace keys. Add rate limits, credential rotation and backups before production use.

**Demo timeline · January – March 2026.** The [sample records](backend/fixtures/tasks.json) use fictional dates. Commits labeled Sample timeline have matching simulated author dates for the contribution calendar. Git retains the actual commit timestamps.

[Specification](docs/system-spec.md) · [Architecture](docs/architecture.md) · [Database](docs/database.md) · [API](docs/api.md) · [License](LICENSE)
