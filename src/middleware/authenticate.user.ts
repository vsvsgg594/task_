import { Request } from "express";
import { Jwtload } from "./user.interface";

export interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
    role: string;
  };
}