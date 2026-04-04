"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const db_source_1 = require("./db/db.source");
const user_model_1 = require("./models/user.model");
const bcrypt_1 = __importDefault(require("bcrypt"));
async function createAdmin() {
    try {
        await db_source_1.AppDataSource.initialize();
        console.log("DB connected");
        const userRepo = db_source_1.AppDataSource.getRepository(user_model_1.User);
        const email = "admin@gmail.com";
        const existing = await userRepo.findOne({ where: { email } });
        if (existing) {
            console.log("Admin already exists");
            process.exit(0);
        }
        const hashedPassword = await bcrypt_1.default.hash("Admin@123", 10);
        const admin = {
            name: "Admin",
            email: "admin@gmail.com",
            password: hashedPassword,
            role: user_model_1.UserRole.ADMIN,
        };
        const user = userRepo.create(admin);
        await userRepo.save(admin);
        console.log(" Admin created successfully");
        console.log(" Email:", email);
        console.log(" Password: Admin@123");
        process.exit(0);
    }
    catch (error) {
        console.error("Error creating admin:", error);
        process.exit(1);
    }
}
createAdmin();
