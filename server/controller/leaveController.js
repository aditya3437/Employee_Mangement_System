import { inngest } from "../inngest/index.js";
import Employee from "../model/Employee.js";
import LeaveApplication from "../model/LeaveApplication.js";
export const createLeave=async (req, res) => {
  try{
    const session = req.session;
    const employee=await Employee.findOne({userId: session.userId});

    if(!employee){
      return res.status(404).json({message: "Employee not found"});
    }
    if(employee.isDeleted){
      return res.status(403).json({error:"Your account is deactivated.you cannot apply for leave."});
    }

    const { type, startDate, endDate, reason } = req.body;

    if(!type || !startDate || !endDate || !reason){
      return res.status(400).json({error:"Please provide all required fields"});
    }

    const today=new Date();
    today.setHours(0,0,0,0);
    if(new Date(startDate)<=today || new Date(endDate)<=today){
      return res.status(400).json({error:"Invalid leave dates. Please select future dates."});
    }

    if(new Date(startDate)>new Date(endDate)){
      return res.status(400).json({error:"Invalid leave dates. Start date cannot be after end date."});
    }

    const leave=await LeaveApplication.create({
      employeeId: employee._id,
      type,
      startDate:new Date(startDate),
      endDate:new Date(endDate),
      reason,
      status:"Pending",
    })
    await inngest.send({
      name:"leave/pending",
      data:{leaveApplicationId: leave._id,}
    })
    return res.json({success:true,data:leave});


  } catch (error) {
    console.error("Error creating leave:", error);
    return res.status(500).json({error:"Internal server error"});
  }
}

export const getLeaves=async (req, res) => {
  try{
    const session = req.session;
    const isAdmin=session.role==="ADMIN";
    
    if(isAdmin){
      const status=req.query.status;
      const where=status?{status}:{};
      const leaves=await LeaveApplication.find(where).populate('employeeId').sort({createdAt:-1});
      const data=leaves.map(leave=>{
        return {
          _id:leave._id,
          employeeId:leave.employeeId._id,
          employeeName:[leave.employeeId.firstName, leave.employeeId.lastName].filter(Boolean).join(" "),
          type:leave.type,
          startDate:leave.startDate,
          endDate:leave.endDate,
          reason:leave.reason,
          status:leave.status
        }
      });
      return res.json({success:true,data:data});
    }
    else{
      const employee=await Employee.findOne({userId: session.userId}).lean();
      if(!employee){
        return res.status(404).json({message: "Employee not found"});
      }
      const leaves=await LeaveApplication.find({employeeId: employee._id}).sort({createdAt:-1});
      return res.json({success:true,data:leaves,employee:{...employee,id:employee._id.toString()}
    });
    }
  } catch (error) {
    console.error("Error fetching leaves:", error);
    return res.status(500).json({error:"Internal server error"});
  }
}

export const updateLeaveStatus=async (req, res) => {
  try{
    const {status}=req.body;
    if(!["Approved","Rejected","Pending"].includes(status)){
      return res.status(400).json({error:"Invalid status. Please provide a valid status."});
    }
    const leave=await LeaveApplication.findByIdAndUpdate(req.params.id,{status},{returnDocument:"after"});
    if(!leave){
      return res.status(404).json({error:"Leave application not found"});
    }
    return res.json({success:true,data:leave});
  }
  catch (error) {
    console.error("Error updating leave status:", error);
    return res.status(500).json({error:"Internal server error"});
  }
}
