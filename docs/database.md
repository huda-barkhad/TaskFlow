# Storage

[SQLite schema](../backend/migrations/001.sql) initializes a new taskflow.sqlite file. Use a fresh DB_FILE for the sample. No legacy data is migrated automatically.

- members maps a SHA-256 key digest to tenant and role.
- projects stores validated project metadata.
- tasks references the tenant and project together. The compound index supports tenant lookups.
- seed_log prevents duplicate demo imports.
- history records assistant exchanges by tenant and member.

Back up the database before changing the schema.
