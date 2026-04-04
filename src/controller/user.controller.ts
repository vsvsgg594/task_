import { Request, Response } from "express";
import { UserService } from "../service/user.service";

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService(); 
  }

  userCreate = async (req: Request, res: Response) => {
    try {
      const user = await this.userService.userCreate(req.body);

      return res.status(201).json({
        message: "User created successfully",
        data: user,
      });

    } catch (error: any) {
      return res.status(error.status || 500).json({
        message: error.message || "Internal server error",
      });
    }
  };
  loginUser=async(req:Request,res:Response)=>{
    try{
      const user=await this.userService.loginUser(req.body);
      return res.status(200).json({message:user.message,data:user.data})

    }catch(error:any){
      return res.status(error.status || 500).json({
        message: error.message || "Internal server error",
      });

    }
  }
  logout=async(req:Request,res:Response)=>{
    try{
      const users=await this.userService.logout(req.body);
      return res.status(200).json({message:users.message})

    }catch(error:any){
      return res.status(error.status || 500).json({
        message: error.message || "Internal server error",
      });

    }
  }
  getAllUser=async(req:Request,res:Response)=>{
   return this.userService.getAllUser()
  }
  regenerateAccessToken=async(req:Request,res:Response)=>{
    try
    {
      const users=await this.userService.refreshToken(req.body);
      return res.status(201).json({data:users.accessToken})

    }catch(error:any)
    {
      return res.status(error.status || 500).json({
        message: error.message || "Internal server error",
      });

    }
  }
}