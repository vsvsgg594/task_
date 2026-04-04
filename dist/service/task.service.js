"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const task_repository_1 = require("../repo/task.repository");
const user_repository_1 = require("../repo/user.repository");
const generate_uuid_1 = require("../utils/generate-uuid");
class TaskService {
    constructor() {
        this.createTask = async (data, userId) => {
            try {
                console.log(task_repository_1.taskRepository.metadata.name);
                const users = await user_repository_1.userRepository.findOne({ where: { id: userId } });
                if (!users) {
                    throw {
                        status: 404,
                        message: "User not found",
                    };
                }
                const task = task_repository_1.taskRepository.create({
                    taskId: (0, generate_uuid_1.generateuuId)(),
                    taskName: data.taskName,
                    description: data.description,
                    priority: data.priority,
                    status: data.status,
                    user: users,
                });
                const savedTask = await task_repository_1.taskRepository.save(task);
                return { message: "Task created successfully", task: savedTask };
            }
            catch (error) {
                console.log("TaskService Error:", error);
                throw {
                    status: error.status || 500,
                    message: error.message || "Internal server error",
                };
            }
        };
        this.getTask = async (userId, page = 1, limit = 10, sortBy = "createdAt", order = "DESC") => {
            try {
                const user = await user_repository_1.userRepository.findOne({
                    where: { id: userId },
                });
                if (!user) {
                    throw {
                        status: 404,
                        message: "User not found",
                    };
                }
                const skip = (page - 1) * limit;
                const [tasks, total] = await task_repository_1.taskRepository.findAndCount({
                    where: {
                        user: {
                            id: userId,
                        },
                    },
                    order: {
                        [sortBy]: order,
                    },
                    skip: skip,
                    take: limit,
                });
                if (!tasks.length) {
                    return {
                        message: "No tasks available",
                        data: [],
                        meta: {
                            total: 0,
                            page,
                            limit,
                        },
                    };
                }
                return {
                    message: "Tasks fetched successfully",
                    data: tasks,
                    meta: {
                        total,
                        page,
                        limit,
                        totalPages: Math.ceil(total / limit),
                    },
                };
            }
            catch (error) {
                throw {
                    status: error.status || 500,
                    message: error.message || "Internal server error",
                };
            }
        };
        this.deleteTask = async (userId, taskId) => {
            try {
                const users = await user_repository_1.userRepository.findOne({ where: { id: userId } });
                if (!users) {
                    throw {
                        status: 404,
                        message: "User not found",
                    };
                }
                const tasks = await task_repository_1.taskRepository.findOne({ where: { taskId: taskId } });
                if (!tasks) {
                    throw {
                        status: 404,
                        messagge: "Task not found",
                    };
                }
                return await task_repository_1.taskRepository.delete(taskId);
            }
            catch (error) {
                throw {
                    status: error.status || 500,
                    message: error.message || "Internal server error",
                };
            }
        };
        this.updateTask = async (userId, taskId, data) => {
            try {
                const user = await user_repository_1.userRepository.findOne({
                    where: { id: userId },
                });
                if (!user) {
                    throw {
                        status: 404,
                        message: "User not found",
                    };
                }
                const task = await task_repository_1.taskRepository.findOne({
                    where: {
                        taskId: taskId,
                        user: {
                            id: userId,
                        },
                    },
                });
                if (!task) {
                    throw {
                        status: 404,
                        message: "Task not found or unauthorized",
                    };
                }
                console.log("task before update", task);
                task.taskName = data.taskName ?? task.taskName;
                task.description = data.description ?? task.description;
                task.priority = data.priority ?? task.priority;
                task.status = data.status ?? task.status;
                const updatedTask = await task_repository_1.taskRepository.save(task);
                console.log("task after update", task);
                return {
                    message: "Task updated successfully",
                    data: updatedTask,
                };
            }
            catch (error) {
                console.log(error);
                throw {
                    status: error.status || 500,
                    message: error.message || "Internal server error",
                };
            }
        };
    }
}
exports.TaskService = TaskService;
