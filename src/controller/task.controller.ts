import { Request, Response } from "express";
import { TaskService } from "../service/task.service";

export class TaskController {
  private taskService: TaskService;

  constructor() {
    this.taskService = new TaskService();
  }

  createTask = async (req: Request, res: Response) => {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      }

      const task = await this.taskService.createTask(
        req.body,
        userId
      );

      return res.status(201).json(task);

    } catch (error: any) {
      return res.status(error.status || 500).json({
        message: error.message || "Internal server error",
      });
    }
  };
 getTask = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const sortBy = (req.query.sortBy as string) || "createdAt";
    const order = (req.query.order as "ASC" | "DESC") || "DESC";

    const result = await this.taskService.getTask(
      userId,
      page,
      limit,
      sortBy,
      order
    );

    return res.json(result);

  } catch (error: any) {
    return res.status(error.status || 500).json({
      message: error.message,
    });
  }
};
  deleteTask=async(req:Request,res:Response)=>{
    try{
      const taskId=req.params.taskId as string;
      const userId=req.user?.id;
      const task=await this.taskService.deleteTask(userId,taskId);
      return res.status(200).json({message:task.affected})

    }catch(error:any){
       return res.status(error.status || 500).json({
        message: error.message || "Internal server error",
      });

    }
  }
  updateTask=async(req:Request,res:Response)=>{
    try{
      const taskId=req.params.taskId as string;
      const userId=req.user?.id;
      if(!taskId)
      {
        throw {
          status:500,
          message:"Task is not be none"
        }
      }
      const task=await this.taskService.updateTask(userId,taskId,req.body);
      return res.status(201).json({message:task.message,data:task.data})

    }catch(error:any){

    }
  }
  getAllTask = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId as string;

    if (!userId) {
      return res.status(401).json({ message: "Invalid userId" });
    }

    const tasks = await this.taskService.getAllTask(userId);

    return res.status(200).json({
      message: "Tasks fetched successfully",
      data: tasks,
    });

  } catch (error: any) {
    return res.status(500).json({
      message: error.message || "Something went wrong",
    });
  }
};
  
}