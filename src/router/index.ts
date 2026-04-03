import express from "express";
import UserRouters from "./user.routes";
import TaskRouters from "./task.routes";

const routes = express();

routes.use("/auth", UserRouters);
routes.use("/tasks",TaskRouters);

export default routes;