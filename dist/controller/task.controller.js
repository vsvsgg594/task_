"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
const task_service_1 = require("../service/task.service");
class TaskController {
    constructor() {
        this.createTask = async (req, res) => {
            try {
                const userId = req.user?.id;
                if (!userId) {
                    return res.status(401).json({
                        message: "Unauthorized",
                    });
                }
                const task = await this.taskService.createTask(req.body, userId);
                return res.status(201).json(task);
            }
            catch (error) {
                return res.status(error.status || 500).json({
                    message: error.message || "Internal server error",
                });
            }
        };
        this.getTask = async (req, res) => {
            try {
                const userId = req.user.id;
                const page = Number(req.query.page) || 1;
                const limit = Number(req.query.limit) || 10;
                const sortBy = req.query.sortBy || "createdAt";
                const order = req.query.order || "DESC";
                const result = await this.taskService.getTask(userId, page, limit, sortBy, order);
                return res.json(result);
            }
            catch (error) {
                return res.status(error.status || 500).json({
                    message: error.message,
                });
            }
        };
        this.deleteTask = async (req, res) => {
            try {
                const taskId = req.params.taskId;
                const userId = req.user?.id;
                const task = await this.taskService.deleteTask(userId, taskId);
                return res.status(200).json({ message: task.affected });
            }
            catch (error) {
                return res.status(error.status || 500).json({
                    message: error.message || "Internal server error",
                });
            }
        };
        this.updateTask = async (req, res) => {
            try {
                const taskId = req.params.taskId;
                const userId = req.user?.id;
                if (!taskId) {
                    throw {
                        status: 500,
                        message: "Task is not be none"
                    };
                }
                const task = await this.taskService.updateTask(userId, taskId, req.body);
                return res.status(201).json({ message: task.message, data: task.data });
            }
            catch (error) {
            }
        };
        this.taskService = new task_service_1.TaskService();
    }
}
exports.TaskController = TaskController;
