import {Router} from "express";
import { createEmployee, deletedEmployee, getEmployee, updateEmployee } from "../controller/employeeController.js";
import { protect,protectAdmin } from "../middleware/auth.js";

const employeesRouter = Router();

employeesRouter.get("/",protect,protectAdmin,getEmployee)
employeesRouter.post("/",protect,protectAdmin,createEmployee)
employeesRouter.put("/:id",protect,protectAdmin,updateEmployee)
employeesRouter.delete("/:id",protect,protectAdmin,deletedEmployee)

export default employeesRouter
