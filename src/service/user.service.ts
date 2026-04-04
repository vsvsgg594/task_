import { LoginDto } from "../dto/login.dto";
import { RegisterDto } from "../dto/register.dto";
import { generateAccessToken, verifyToken } from "../middleware/generate.token";
import { UserRole } from "../models/user.model";
import { userRepository } from "../repo/user.repository";
import bcrypt from "bcrypt";
import { generateuuId } from "../utils/generate-uuid";
export class UserService {
  async userCreate(data: RegisterDto) {
    try {
      const existUser = await userRepository.findOne({
        where: { email: data.email },
      });
      if (existUser) {
        throw {
          status: 400,
          message: "User already exists",
        };
      }
      const hashPassword = await bcrypt.hash(data.password, 10);
      const user = userRepository.create({
        id: generateuuId(),
        name: data.name,
        email: data.email,
        password: hashPassword,
        role: UserRole.USER,
      });
      const savedUser = await userRepository.save(user);
      return {
        id: savedUser.id,
        name: savedUser.name,
        email: savedUser.email,
        role: savedUser.role,
      };
    } catch (error: any) {
      console.log("UserService Error:", error);

      if (error.status) {
        throw error;
      }
    }
  }
  async loginUser(data: LoginDto) {
    try {
      const exitsUser = await userRepository.findOne({
        where: { email: data.email },
      });
      if (!exitsUser) {
        throw {
          status: 404,
          message: "User not exits",
        };
      }
      const match_password = bcrypt.compare(data.password, exitsUser.password);
      if (!match_password) {
        throw {
          status: 400,
          message: "creditail does not match",
        };
      }
      const paylaod = {
        id: exitsUser.id,
        email: exitsUser.email,
        name: exitsUser.name,
        role: exitsUser.role,
      };
      const accesstoken = generateAccessToken(paylaod);
      const userData={
        id:exitsUser.id,
        name:exitsUser.name,
        email:exitsUser.email,
        role:exitsUser.role,
        accesstoken:accesstoken,
        
      }
    
      return {
        message: "Login successfully",
        data:userData,
      };
    } catch (error: any) {
      console.log("error", error);
      throw error;
    }
  }
  getAllUser=async()=>{
    try{
      const users=await userRepository.find();
      if(users.length<0){
        throw {
          status:404,
          message:"User not found"
        }
      }

    }catch(error){

    }
  }
  async logout(userId: string) {
    const user = await userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw {
        status: 404,
        message: "User not found",
      };
    }
    return {
      message: "Logged out successfully",
    };
  }


async refreshToken(token: string) {
  if (!token) {
    throw {
      status: 401,
      message: "Refresh token required",
    };
  }
  const decoded: any =verifyToken(token);
  const user = await userRepository.findOne({
    where: { id: decoded.id },
  });

  if (!user || !user.refreshToken) {
    throw {
      status: 401,
      message: "Invalid refresh token",
    };
  }
  const isMatch = await bcrypt.compare(token, user.refreshToken);

  if (!isMatch) {
    throw {
      status: 401,
      message: "Invalid refresh token",
    };
  }
    const paylaod = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      };
  const newAccessToken =generateAccessToken(paylaod);

  return {
    accessToken: newAccessToken,
  };
}
  
}
