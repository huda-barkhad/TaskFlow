# TaskFlow · API source

[routes/tasks.mjs](routes/tasks.mjs) → [controllers/tasks.mjs](controllers/tasks.mjs) → [services/tasks.mjs](services/tasks.mjs) → [repositories/tasks.mjs](repositories/tasks.mjs)

| Backend folder | Purpose |
|---|---|
| [routes](routes/) | Maps HTTP requests to handlers and sets access requirements. |
| [controllers](controllers/) | Connects requests to the projects and tasks services. |
| [services](services/) | Applies workspace rules and calculates dashboard metrics. |
| [models](models/) | Validates projects and tasks before saving. |
| [repositories](repositories/) | Reads and writes workspace records in SQLite. |
| [middleware](middleware/) | Checks keys, parses request bodies and handles errors. |
| [database](database/) | Opens SQLite and runs the initial schema. |
| [config](config/) | Loads the port, database path and web origin. |
| [core](core/) | Provisions keys and enforces roles. |
| [ai](ai/) | Connects authorized records to OpenRouter. |
| [utils](utils/) | Validates shared fields and identifiers. |

[Setup](../README.md) · [Database schema](../migrations/001.sql) · [API examples](../../docs/api.md)
