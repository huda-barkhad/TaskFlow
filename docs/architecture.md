# TaskFlow architecture

Next.js App Router → REST routes → authentication and JSON middleware → controllers → services → repositories → SQLite.

The project controller creates the parent. The task service verifies membership before writing. Models validate the domain fields and analytics derives task counts and overdue work using the UTC date.

The optional assistant uses one bounded call to OpenRouter with up to 20 recent tasks from the selected project. Only IDs included in the supplied evidence are accepted as citations. Validate the answer before use. Questions and answers are stored locally.
