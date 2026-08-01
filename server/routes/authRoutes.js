import {Router} from "express";
import { changePassword, login, session } from "../controller/authController.js";
import { protect } from "../middleware/auth.js";


const authRouter = Router();

authRouter.get("/login",login)
authRouter.get("/session",protect ,session)
authRouter.post("/change-password",protect,changePassword)

export default authRouter;
