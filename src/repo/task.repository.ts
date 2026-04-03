import { AppDataSource } from "../db/db.source";
import { Task } from "../models/task.model";

console.log(AppDataSource.getRepository(Task));
export const taskRepository=AppDataSource.getRepository(Task);