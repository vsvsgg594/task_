import { AppDataSource } from "../db/db.source";
import { User } from "../models/user.model";
export const userRepository= AppDataSource.getRepository(User);
