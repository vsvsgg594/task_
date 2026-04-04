import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import { UserRole } from "../models/user.model";

dotenv.config();

const ACCESS_TOKEN = process.env.ACCESS_TOKEN!;

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. No token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, ACCESS_TOKEN) as {
      id: string;
      role: string;
    };

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

export const authAdmin=async(req:Request, res:Response,next:NextFunction)=>{
  try{
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. No token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, ACCESS_TOKEN) as {
      id: string;
      role: string;
    };
    req.user=decoded.role;
    if(decoded.role!==UserRole.ADMIN){
      return res.status(401).json({message:"Access denied"})
    }
    next();

  }catch(error){
    return res.status(401).json({
      message: "Invalid or expired token",
    });

  }
}