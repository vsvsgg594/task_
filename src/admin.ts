import "reflect-metadata";
import { AppDataSource } from "./db/db.source";
import { User, UserRole } from "./models/user.model";
import bcrypt from "bcrypt";
import { generateuuId } from "./utils/generate-uuid";

async function createAdmin() {
  try {
    await AppDataSource.initialize();
    console.log("DB connected");

    const userRepo = AppDataSource.getRepository(User);

    const email = "admin@gmail.com";
    const existing = await userRepo.findOne({ where: { email } });

    if (existing) {
      console.log("Admin already exists");
      process.exit(0);
    }
    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    const admin: Partial<User> = {
      name: "Admin",
      email: "admin@gmail.com",
      password: hashedPassword,
      role: UserRole.ADMIN,
    };

    const user = userRepo.create(admin);

    await userRepo.save(admin);

    console.log(" Admin created successfully");
    console.log(" Email:", email);
    console.log(" Password: Admin@123");

    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
}

createAdmin();
