import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { User } from "../models/user.model";
import { Task } from "../models/task.model";
dotenv.config();

export const AppDataSource= new DataSource({
  type: process.env.TYPE as "mysql",
  host: process.env.HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password:process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  logging: true,
  entities:[User,Task]
})