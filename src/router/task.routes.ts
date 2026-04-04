import { Router } from "express";
import { TaskController } from "../controller/task.controller";
import { authAdmin, authMiddleware } from "../middleware/auth.middleware";

const taskController=new  TaskController();

const router= Router();

router.post("/",authMiddleware,taskController.createTask);
router.get("/",authMiddleware,taskController.getTask);
router.delete("/:taskId/toggle",authMiddleware,taskController.deleteTask);
router.put("/:taskId/toggle",authMiddleware,taskController.updateTask);
router.get("/admin/task",authAdmin,taskController.getTask);


export default router;