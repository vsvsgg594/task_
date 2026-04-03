import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { Jwtload } from "./user.interface";
dotenv.config();

const ACCESS_TOKEN=process.env.ACCESS_TOKEN!;

export const generateAccessToken=(paylaod:object)=>{
    return jwt.sign(paylaod,ACCESS_TOKEN,{expiresIn:"24h"})

}


export const verifyToken=(token:string)=>{
    return jwt.verify(token, ACCESS_TOKEN) as unknown as Jwtload;
}