import { DEPARTMENTS } from "../constant/department.js";
import Employee from "../model/Employee.js";
import Attendence from "../model/Attendence.js";
import LeaveApplication from "../model/LeaveApplication.js";
import PaySlip from "../model/PaySlip.js";

export const getDashboard = async (req, res) => {
  try{
    const session = req.session;
    const isAdmin=session.role==="ADMIN";
    if(isAdmin){
      const[totalEmployees,todayAttendance,pendingLeaves]=await Promise.all([
        Employee.countDocuments(),
        Attendence.countDocuments({date:{$gte:new Date(new Date().setHours(0,0,0,0)),$lt:new Date(new Date().setHours(23,59,59,999))}
      }),

        LeaveApplication.countDocuments({status:"Pending"})
      ])
      return res.json({
        role:"ADMIN",
        totalEmployees,
        totalDepartments:DEPARTMENTS.length,
        pendingLeaves,
        todayAttendance,
      });
    }
    else{
      const employee=await Employee.findOne({userId: session.userId}).lean();
      if(!employee){
        return res.status(404).json({message: "Employee not found"});
      }
      const today=new Date();
      const [currentMonthAttendance,pendingLeaves,latestPaySlip]=await Promise.all([
        Attendence.countDocuments({
          employeeId:employee._id,
          date :{$gte:new Date(today.getFullYear(), today.getMonth(), 1),
            $lt:new Date(today.getFullYear(), today.getMonth(), today.getDate()+1 ,1),
          }
        }),
        LeaveApplication.countDocuments({
          employeeId:employee._id,
          status:"Pending",
        }),
        PaySlip.findOne({
          employeeId:employee._id,
        }).sort({createdAt:-1}).lean(),
      ])

      return res.json({
        role:"EMPLOYEE",
        employee:{...employee,id:employee._id.toString()},
        currentMonthAttendance,
        pendingLeaves,
        latestPaySlip : latestPaySlip ? {
          ...latestPaySlip,
          id: latestPaySlip._id.toString(),
        } : null,
      });
     
    }

  }
  catch (error) {
    console.error("Error fetching dashboard data:", error);
    return res.status(500).json({error:"Internal server error"});
  }
}
