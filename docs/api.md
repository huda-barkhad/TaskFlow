# TaskFlow REST API

[OpenAPI schema](../backend/openapi.json) · [Local schema](http://localhost:4000/openapi.json)

Send a bearer workspace key in the Authorization header and JSON for writes. GET /health is public.

| Method | Path | Action |
|---|---|---|
| GET | /api/v1/workspace | List records and metrics |
| POST | /api/v1/projects | Create project |
| POST | /api/v1/tasks | Create task |
| PATCH | /api/v1/tasks | Set status |
| POST | /api/v1/ask | Ask about one project |

## Create a project

POST /api/v1/projects

~~~json
{
  "title": "Launch checklist",
  "lead": "Samira"
}
~~~

## Create a task

Use the returned createdId as parentId in POST /api/v1/tasks.

~~~json
{
  "title": "Review landing page",
  "owner": "Ali",
  "priority": "Normal",
  "due": "2026-01-21",
  "parentId": 1
}
~~~

## Status values

To do · In progress · Done

PATCH /api/v1/tasks accepts id and status. Missing credentials return 401, restricted actions 403 and unknown or foreign records 404.
