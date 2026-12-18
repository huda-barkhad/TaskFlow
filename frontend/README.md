# TaskFlow client samples

Plain JavaScript modules for working with projects and tasks. The folder contains source code, executable examples and tests. There is no browser entry point, rendering framework or build step.

## Start with a report

From this directory, run these commands with Node.js 24 or later.

~~~sh
npm run sample
npm test
~~~

[offline.mjs](examples/offline.mjs) reads fictional [tasks](../backend/fixtures/tasks.json) and returns a JSON report for each project. It does not need credentials, a database or a network connection.

## Read the source

~~~text
frontend/
├── examples/                  Offline report and read-only API script
├── src/
│   ├── config/                Versioned API resource names
│   ├── constants/             Accepted task states
│   ├── features/
│   │   ├── projects/        Project validation
│   │   └── tasks/           Filters, input checks and workload calculations
│   ├── services/              HTTP transport and domain operations
│   ├── stores/                In-memory workspace snapshots
│   ├── utils/                 Fixture conversion
│   ├── validators/            Shared input constraints
│   └── index.mjs              Public module exports
└── tests/                     Client and business-rule tests
~~~

| File | Responsibility |
| --- | --- |
| [Public exports](src/index.mjs) | Import the client, selectors, statuses and summary functions. |
| [Project checks](src/features/projects/validate.mjs) | Validate the parent fields before a request. |
| [Task checks](src/features/tasks/validate.mjs) | Check input and allowed state changes. |
| [Selectors](src/features/tasks/selectors.mjs) | Select one project by ID and search by text. |
| [Workload calculation](src/features/tasks/workload.mjs) | Derive the report from the selected records. |
| [Service](src/services/tasks.mjs) | Run REST operations and update local state after success. |
| [Store](src/stores/workspace.mjs) | Copy snapshots and unsubscribe listeners when no longer needed. |

## How the calculation works

- Projects have a title and a lead. Each task has an owner, priority and due date.
- A task due today is still on time. A task due before the comparison date is overdue only while unfinished.
- The workload report groups unfinished tasks by owner and lists overdue titles in deadline order.
- Example: Amina has two open tasks and one completed task. If one open task is past its deadline, the report shows two assigned and one overdue.

## Read a running API

Start the [backend](../backend/README.md). Set WORKSPACE_KEY in the process environment and run npm run live. The script reads one workspace and prints reports. API_URL defaults to http://127.0.0.1:4000. Use HTTPS for remote endpoints. The client refuses redirects.

See the [main guide](../README.md) for a write example and the [integration test](../tests/client-api.test.mjs) for an isolated run.
