import { TaskDto, UpdateDto } from "../dto/task.dto";
import { taskRepository } from "../repo/task.repository";
import { userRepository } from "../repo/user.repository";
import { generateuuId } from "../utils/generate-uuid";

export class TaskService {
  createTask = async (data: TaskDto, userId: string) => {
    try {
      console.log(taskRepository.metadata.name);
      const users = await userRepository.findOne({ where: { id: userId } });
      if (!users) {
        throw {
          status: 404,
          message: "User not found",
        };
      }
      const task = taskRepository.create({
        taskId: generateuuId(),
        taskName: data.taskName,
        description: data.description,
        priority: data.priority,
        status: data.status,
        user: users,
      });
      const savedTask = await taskRepository.save(task);
      return { message: "Task created successfully", task: savedTask };
    } catch (error: any) {
      console.log("TaskService Error:", error);

      throw {
        status: error.status || 500,
        message: error.message || "Internal server error",
      };
    }
  };
  getTask = async (
    userId: string,
    page: number = 1,
    limit: number = 10,
    sortBy: string = "createdAt",
    order: "ASC" | "DESC" = "DESC",
  ) => {
    try {
      const user = await userRepository.findOne({
        where: { id: userId },
      });

      if (!user) {
        throw {
          status: 404,
          message: "User not found",
        };
      }

      const skip = (page - 1) * limit;

      const [tasks, total] = await taskRepository.findAndCount({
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
    } catch (error: any) {
      throw {
        status: error.status || 500,
        message: error.message || "Internal server error",
      };
    }
  };
  deleteTask = async (userId: string, taskId: string) => {
    try {
      const users = await userRepository.findOne({ where: { id: userId } });
      if (!users) {
        throw {
          status: 404,
          message: "User not found",
        };
      }
      const tasks = await taskRepository.findOne({ where: { taskId: taskId } });
      if (!tasks) {
        throw {
          status: 404,
          messagge: "Task not found",
        };
      }
      return await taskRepository.delete(taskId);
    } catch (error: any) {
      throw {
        status: error.status || 500,
        message: error.message || "Internal server error",
      };
    }
  };
  updateTask = async (userId: string, taskId: string, data: UpdateDto) => {
    try {
      const user = await userRepository.findOne({
        where: { id: userId },
      });

      if (!user) {
        throw {
          status: 404,
          message: "User not found",
        };
      }

      const task = await taskRepository.findOne({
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
      const updatedTask = await taskRepository.save(task);
      console.log("task after update", task);

      return {
        message: "Task updated successfully",
        data: updatedTask,
      };
    } catch (error: any) {
      console.log(error);
      throw {
        status: error.status || 500,
        message: error.message || "Internal server error",
      };
    }
  };
  getAllTask=async(userId:string)=>{
    const users=await userRepository.findOne({where:{id:userId}});
    if(!users)
    {
      throw{status:404,message:"User not found"};
    }
    const task= await taskRepository.find();
    return task;

  }
}
