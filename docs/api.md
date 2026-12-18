# REST v1
[OpenAPI contract](../backend/openapi.json) · Also available at /openapi.json

Send Authorization with Bearer and a provisioned workspace key. Writes use JSON.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/v1/tickets | Read workspace records and totals |
| POST | /api/v1/tickets | Open ticket |
| POST | /api/v1/ask | Ask with scoped sources |
| PATCH | /api/v1/tickets | Update ticket |

## Create example
```json
{
  "title": "Cannot export report",
  "priority": "Normal",
  "owner": "Unassigned",
  "text": "Export stops on the last page."
}
```

Invalid data returns 400, missing keys 401, restricted operations 403 and missing records 404. An unconfigured model returns 503. Health checks use GET /health.
