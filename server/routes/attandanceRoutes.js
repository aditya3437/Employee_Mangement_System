import {Router} from "express";
import { checkInOut, getAttendance } from "../controller/attendanceController.js";
import {protect} from "../middleware/auth.js"

const attandanceRouter=Router()
attandanceRouter.post("/",protect,checkInOut)
attandanceRouter.get("/",protect,getAttendance)

export default attandanceRouter
