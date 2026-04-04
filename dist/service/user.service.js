"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const generate_token_1 = require("../middleware/generate.token");
const user_model_1 = require("../models/user.model");
const user_repository_1 = require("../repo/user.repository");
const bcrypt_1 = __importDefault(require("bcrypt"));
const generate_uuid_1 = require("../utils/generate-uuid");
class UserService {
    async userCreate(data) {
        try {
            const existUser = await user_repository_1.userRepository.findOne({
                where: { email: data.email },
            });
            if (existUser) {
                throw {
                    status: 400,
                    message: "User already exists",
                };
            }
            const hashPassword = await bcrypt_1.default.hash(data.password, 10);
            const user = user_repository_1.userRepository.create({
                id: (0, generate_uuid_1.generateuuId)(),
                name: data.name,
                email: data.email,
                password: hashPassword,
                role: user_model_1.UserRole.USER,
            });
            const savedUser = await user_repository_1.userRepository.save(user);
            return {
                id: savedUser.id,
                name: savedUser.name,
                email: savedUser.email,
                role: savedUser.role,
            };
        }
        catch (error) {
            console.log("UserService Error:", error);
            if (error.status) {
                throw error;
            }
        }
    }
    async loginUser(data) {
        try {
            const exitsUser = await user_repository_1.userRepository.findOne({
                where: { email: data.email },
            });
            if (!exitsUser) {
                throw {
                    status: 404,
                    message: "User not exits",
                };
            }
            const match_password = bcrypt_1.default.compare(data.password, exitsUser.password);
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
            const accesstoken = (0, generate_token_1.generateAccessToken)(paylaod);
            const userData = {
                id: exitsUser.id,
                name: exitsUser.name,
                email: exitsUser.email,
                accesstoken: accesstoken,
            };
            return {
                message: "Login successfully",
                data: userData,
            };
        }
        catch (error) {
            console.log("error", error);
            throw error;
        }
    }
    async logout(userId) {
        const user = await user_repository_1.userRepository.findOne({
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
    async refreshToken(token) {
        if (!token) {
            throw {
                status: 401,
                message: "Refresh token required",
            };
        }
        const decoded = (0, generate_token_1.verifyToken)(token);
        const user = await user_repository_1.userRepository.findOne({
            where: { id: decoded.id },
        });
        if (!user || !user.refreshToken) {
            throw {
                status: 401,
                message: "Invalid refresh token",
            };
        }
        const isMatch = await bcrypt_1.default.compare(token, user.refreshToken);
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
        const newAccessToken = (0, generate_token_1.generateAccessToken)(paylaod);
        return {
            accessToken: newAccessToken,
        };
    }
}
exports.UserService = UserService;
