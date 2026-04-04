"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_service_1 = require("../service/user.service");
class UserController {
    constructor() {
        this.userCreate = async (req, res) => {
            try {
                const user = await this.userService.userCreate(req.body);
                return res.status(201).json({
                    message: "User created successfully",
                    data: user,
                });
            }
            catch (error) {
                return res.status(error.status || 500).json({
                    message: error.message || "Internal server error",
                });
            }
        };
        this.loginUser = async (req, res) => {
            try {
                const user = await this.userService.loginUser(req.body);
                return res.status(200).json({ message: user.message, data: user.data });
            }
            catch (error) {
                return res.status(error.status || 500).json({
                    message: error.message || "Internal server error",
                });
            }
        };
        this.logout = async (req, res) => {
            try {
                const users = await this.userService.logout(req.body);
                return res.status(200).json({ message: users.message });
            }
            catch (error) {
                return res.status(error.status || 500).json({
                    message: error.message || "Internal server error",
                });
            }
        };
        this.regenerateAccessToken = async (req, res) => {
            try {
                const users = await this.userService.refreshToken(req.body);
                return res.status(201).json({ data: users.accessToken });
            }
            catch (error) {
                return res.status(error.status || 500).json({
                    message: error.message || "Internal server error",
                });
            }
        };
        this.userService = new user_service_1.UserService();
    }
}
exports.UserController = UserController;
