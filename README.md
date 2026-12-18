# TaskFlow

**Project and task management SaaS · JavaScript code samples**

![Client tests](https://github.com/huda-barkhad/TaskFlow/actions/workflows/frontend-ci.yml/badge.svg) ![Backend tests](https://github.com/huda-barkhad/TaskFlow/actions/workflows/backend-ci.yml/badge.svg)

Use a shared project to assign work, identify missed deadlines and compare the number of open tasks per owner. The sample distinguishes the person responsible for the project from the person who owns an individual task.

This repository contains a headless JavaScript client and a Node.js REST API. The examples run from the command line. There are no web pages, CSS files or visual components.

[Client source](frontend/src/) · [Examples](frontend/examples/) · [Backend](backend/app/) · [Controllers](backend/app/controllers/) · [Routes](backend/app/routes/) · [OpenAPI](backend/openapi.json)

## Run the sample

Use Node.js 24 or later. Run the following from the repository root. The sample uses only built-in modules and fictional data. It does not require an install step, account, API key or server.

~~~sh
npm run sample --prefix frontend
~~~

The [offline script](frontend/examples/offline.mjs) reads twelve records across three projects. It validates the data, groups records by parent ID and prints a JSON array. Here is the first object from that output.

~~~json
{
  "project": "Website launch",
  "open": 4,
  "completed": 0,
  "byOwner": {
    "Amina": 1,
    "Samira": 1,
    "Ali": 1,
    "Hani": 1
  },
  "overdue": [
    "Scope the first milestone",
    "Sketch the workflow",
    "Collect feedback"
  ]
}
~~~

The first group is a website launch. Compare its unfinished deadlines against 1 March 2026. Change the comparison date in the offline example to see which titles enter or leave the overdue list.

## Business rules

1. Projects have a title and a lead. Each task has an owner, priority and due date.
2. A task due today is still on time. A task due before the comparison date is overdue only while unfinished.
3. The workload report groups unfinished tasks by owner and lists overdue titles in deadline order.

> Example: Amina has two open tasks and one completed task. If one open task is past its deadline, the report shows two assigned and one overdue.

Allowed task states are **To do**, **In progress**, **Done**. The sample accepts any listed destination. The server validates each change and checks the caller’s workspace.

## Follow a complete example

A team lead starts a project, assigns a review task and marks it complete. A second team member can retrieve the updated workload using a viewer key.

The [client-to-API test](tests/client-api.test.mjs) runs this sequence against an in-memory database. It opens a temporary port and closes it when the test ends.

~~~sh
node --test tests/client-api.test.mjs
~~~

To issue real writes against a local test workspace, start the backend as described below. Set WORKSPACE_KEY in your process environment and save this snippet as a local .mjs file in the repository root. Every execution creates new records.

~~~js
import { connect } from "./frontend/src/index.mjs";

const api = connect({ key: process.env.WORKSPACE_KEY });
const parent = await api.createProject({
  "title": "Website launch",
  "lead": "Samira"
});
const record = await api.addTask({
  parentId: parent.createdId,
  ...{
    "title": "Scope the first milestone",
    "priority": "Normal",
    "owner": "Amina",
    "due": "2026-01-02"
  }
});
const result = await api.changeStatus({
  id: record.createdId,
  status: "Done"
});
console.log(result.groups.find(g => g.id === parent.createdId).metrics);
~~~

## Where to read the code

| Question | Start here |
| --- | --- |
| How is a project validated? | [Client validator](frontend/src/features/projects/validate.mjs) and [API model](backend/app/models/project.mjs) |
| How are tasks selected? | [Selectors](frontend/src/features/tasks/selectors.mjs) |
| Where is the workload report calculated? | [Client report](frontend/src/features/tasks/workload.mjs) and [server metrics](backend/app/services/analytics.mjs) |
| What happens after an API call? | [Client service](frontend/src/services/tasks.mjs) and [workspace store](frontend/src/stores/workspace.mjs) |
| How are database reads scoped? | [Repository](backend/app/repositories/tasks.mjs) and [schema](backend/migrations/001.sql) |

### Request path

[Task service](frontend/src/services/tasks.mjs) → [router](backend/app/routes/index.mjs) → [controller](backend/app/controllers/tasks.mjs) → [business service](backend/app/services/tasks.mjs) → [SQLite repository](backend/app/repositories/tasks.mjs)

The API derives the workspace from the bearer key. A request body cannot select another workspace. Successful writes return a new snapshot. A failed write leaves the previous client snapshot untouched.

## Run the API locally

From the repository root, use a terminal to provision a disposable administrator key, seed the workspace and start the server.

~~~sh
cd backend
npm run provision -- demo admin
npm run seed -- demo
npm start
~~~

Keep the generated key private. The seed runs once per workspace and can be skipped to start empty. The default database is taskflow.sqlite in the backend working directory. The server binds to 127.0.0.1 on port 4000.

In another terminal at the repository root, supply the key as WORKSPACE_KEY and run the read-only example.

~~~sh
npm run live --prefix frontend
~~~

| Role | Permissions |
| --- | --- |
| Admin | Create projects, add tasks and change task status. |
| Viewer | Read workspace data and reports without changing records. |

Create a second key with npm run provision -- demo viewer from the backend directory. Use it to verify that a write returns HTTP 403.

## REST endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /health | Check the server without credentials. |
| GET | /api/v1/workspace | Read the current workspace and calculated metrics. |
| POST | /api/v1/projects | Create a project and return its ID. |
| POST | /api/v1/tasks | Add a task using parentId. |
| PATCH | /api/v1/tasks | Change a status using id and status. |
| POST | /api/v1/ask | Ask a question about one project. |

### Optional assistant

The ordinary report, state transitions and tests require no model. For an assistant request, copy [backend/.env.example](backend/.env.example) to backend/.env and configure OPENROUTER_API_KEY and AI_DEFAULT_MODEL. The backend sends selected workspace records and a question to OpenRouter. It validates returned reference IDs and stores the exchange locally. Use fictional records and never commit credentials.

## Verify the project

~~~sh
npm test --prefix frontend
npm test --prefix backend
node --test tests/client-api.test.mjs
~~~

The client suite covers validation, reporting, denied requests and snapshot isolation. The API suite checks role boundaries, malformed inputs and workspace isolation. The integration test uses a real local HTTP server. [Client CI](.github/workflows/frontend-ci.yml) and [backend CI](.github/workflows/backend-ci.yml) run on pushes and pull requests.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Missing workspace key | Run the offline sample, or provide WORKSPACE_KEY to the live script. |
| Connection refused | Start the API and check API_URL and PORT. |
| HTTP 401 or 403 | Verify the key belongs to this database and has the required role. |
| HTTP 404 on a record | Check the ID against the current workspace snapshot. |
| Empty report | Seed the same workspace that issued the key, or add tasks manually. |

## Scope and sample data

Owners are text labels. Invitations, email reminders and recurring tasks are outside the sample. The sample uses operator-issued keys. Production use would require key rotation, rate limiting, backups and a retention policy.

**Demo timeline · January – March 2026.** The [sample records](backend/fixtures/tasks.json) use fictional dates. Commits labeled Sample timeline have matching simulated author dates for the contribution calendar. Git retains the actual commit timestamps.

[Specification](docs/system-spec.md) · [Architecture](docs/architecture.md) · [Database](docs/database.md) · [API](docs/api.md) · [License](LICENSE)
