"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskRepository = void 0;
const db_source_1 = require("../db/db.source");
const task_model_1 = require("../models/task.model");
console.log(db_source_1.AppDataSource.getRepository(task_model_1.Task));
exports.taskRepository = db_source_1.AppDataSource.getRepository(task_model_1.Task);
