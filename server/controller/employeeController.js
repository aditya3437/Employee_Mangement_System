import Employee from "../model/Employee.js";
import User from "../model/User.js";
import bcrypt from "bcrypt";

export const getEmployee = async (req, res) => {
  try {
    const { department } = req.query;
    const where = {};
    if (department) where.department = department;

    const employees = await Employee.find(where)
      .sort({ createdAt: -1 })
      .populate("userId", "email role")
      .lean();

    const result = employees.map((emp) => ({
      ...emp,
      id: emp._id.toString(),
      user: emp.userId ? { email: emp.userId.email, role: emp.userId.role } : null,
    }));

    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch employees" });
  }
};

export const createEmployee = async (req, res) => {
  try {
    const {firstName,lastName,email,phone,position,department,basicSalary,allownaces,deductions,joinDate,bio,role,password} = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const hashed=await bcrypt.hash(password,10)
    const user=await User.create({
      email,
      password:hashed,
      role:role || "EMPLOYEE"
    })

    const employee = await Employee.create({
      userId:user._id,
      firstName,
      lastName,
      email,phone,
      position,
      department:department || "Engineering",
      basicSalary: Number(basicSalary) || 0,
      allownaces:Number(allownaces) || 0,
      deductions:Number(deductions) || 0,
      joinDate:new Date(joinDate),
      bio:bio || "",
    });

    return res.status(201).json({success:true,employee});
  } catch (error) {
    if(error.code === 11000){
      return res.status(400).json({ error: "Email is already exists" });
    }
    return res.status(500).json({ error: "Failed to create employee" });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const {firstName,lastName,email,phone,position,department,basicSalary,allownaces,deductions,bio,role,password,employementStatus} = req.body;

    const employee = await Employee.findByIdAndUpdate(id,{
      firstName,
      lastName,
      email,
      phone,
      position,
      department:department || "Engineering",
      basicSalary: Number(basicSalary) || 0,
      allownaces:Number(allownaces) || 0,
      deductions:Number(deductions) || 0,
      employementStatus:employementStatus || "ACTIVE",
      bio:bio || "",
    },{new:true});

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const userUpdate = {email}
    if(role) userUpdate.role=role;
    if(password) userUpdate.password=await bcrypt.hash(password,10);
    await User.findByIdAndUpdate(employee.userId,userUpdate)

    return res.status(201).json({success:true})
  } catch (error) {
    console.error("Update employee failed:", error.message);
    return res.status(500).json({ message: "Failed to update employee" });
  }
};

export const deletedEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    employee.isDeleted=true;
    employee.employementStatus="INACTIVE";
    await employee.save();

    return res.json({success:true});
  } catch (error) {
    console.error("Delete employee failed:", error.message);
    return res.status(500).json({ message: "Failed to delete employee" });
  }
};
