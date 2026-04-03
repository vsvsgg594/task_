import { Router } from "express";
import { UserController } from "../controller/user.controller";

const router = Router();
const userController = new UserController();

router.post("/register", userController.userCreate);
router.post("/login",userController.loginUser);
router.post("/logout",userController.logout);
router.post("/refresh-token",userController.regenerateAccessToken);

export default router;