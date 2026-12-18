# Architecture
Next.js App Router → tickets feature → REST v1 → tickets service → repository → SQLite.

The Node modular monolith runs separately from Next.js. The service validates input before opening a write transaction. A SHA-256 digest maps each random bearer key to a workspace and role.

## AI boundary
One fixed read tool, `get_ticket_queue`, runs with the authenticated principal. The assistant submits up to 30 recent records and workspace metrics to OpenRouter. One model call per request, no retries. Output must reference supplied IDs. Citation checks establish provenance, not semantic correctness. Review every answer. History is stored locally and never automatically replayed.

## Operations
Serve both processes over HTTPS behind a rate-limiting reverse proxy. Configure WEB_ORIGIN to the exact frontend origin. Set HOST=0.0.0.0 only behind a protected network boundary. Use persistent storage for DB_FILE and back it up. CI produces build artifacts. Hosting, external deployment and provider billing require separate configuration.
