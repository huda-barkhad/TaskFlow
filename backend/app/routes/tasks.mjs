import * as controller from "../controllers/tasks.mjs";
export const routes = {
  "POST /api/v1/tasks": [controller.create, true],
  "PATCH /api/v1/tasks": [controller.change, true],
};
