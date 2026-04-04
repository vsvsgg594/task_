import { Router } from "express";
import { UserController } from "../controller/user.controller";
import { authAdmin } from "../middleware/auth.middleware";

const router = Router();
const userController = new UserController();

router.post("/register", userController.userCreate);
router.post("/login",userController.loginUser);
router.post("/logout",userController.logout);
router.post("/refresh-token",userController.regenerateAccessToken);
router.post("/users",authAdmin,userController.getAllUser);

export default router;