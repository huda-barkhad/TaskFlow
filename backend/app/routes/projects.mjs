import * as controller from "../controllers/projects.mjs";
export const routes = { "POST /api/v1/projects": [controller.create, true] };
