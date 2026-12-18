export default {
  name: "TaskFlow",
  heading: "Project board",
  blurb: "Plan projects, assign tasks and move work across a team board.",
  parent: "project",
  item: "task",
  P: "projects",
  I: "tasks",
  groupFields: {
    title: "Launch checklist",
    lead: "Samira",
  },
  fields: {
    title: "Review landing page",
    owner: "Ali",
    priority: ["Normal", "High", "Low"],
    due: "2026-01-21",
  },
  states: ["To do", "In progress", "Done"],
  question: "Which tasks need attention?",
};
