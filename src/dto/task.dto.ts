import { TaskPriority, TaskStatus } from "../models/task.model";

export class TaskDto {
  taskName!: string;
  description!: string;
  priority!: TaskPriority;   
  status!: TaskStatus;  
}
export class UpdateDto{
  taskName!: string;
  description!: string;
  priority!: TaskPriority;   
  status!: TaskStatus;
}