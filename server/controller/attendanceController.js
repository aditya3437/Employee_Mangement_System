import { inngest } from "../inngest/index.js";
import Attendence from "../model/Attendence.js";
import Employee from "../model/Employee.js";

export const checkInOut = async (req, res) => {
  try{
    const session=req.session;
    const employee=await Employee.findOne({ userId: session.userId });

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    if(employee.isDeleted){
      return res.status(403).json({ error: "Your account is deactivated.you cannot clock in or out" });
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set time to midnight for comparison

    const existingAttendance = await Attendence.findOne({ employeeId: employee._id, date: today });

    const now=new Date();

    if(!existingAttendance){
      const isLate=now.getHours() >=9 && now.getMinutes() > 0;

      const attendance = new Attendence({
        employeeId: employee._id,
        date: today,
        checkIn: now,
        status: isLate ?"LATE" : "PRESENT",
      });
      await attendance.save();
      await inngest.send({
        name: "employee/check-out",
        data:{
          employeeId:employee._id,
          attendanceId:attendance._id,
        }
      })
      return res.json({success:true,type:"CHECK_IN",data:attendance});
    }
    else if(!existingAttendance.checkOut){
      const checkInTime = new Date(existingAttendance.checkIn).getTime();
      const diffMs=now.getTime() - checkInTime;
      const diffHours = diffMs / (1000 * 60 * 60);

      existingAttendance.checkOut = now;

      const workingHours = parseFloat(diffHours.toFixed(2));
      let dayType="Half Day";
      if(workingHours >= 8) dayType = "Full Day";
      else if(workingHours >= 6) dayType = "Three Quarter Day";
      else if(workingHours >= 4) dayType = "Half Day";
      else dayType = "Short Day";

      existingAttendance.workingHours = workingHours; 
      existingAttendance.dayType = dayType;
      await existingAttendance.save();
      return res.json({success:true,type:"CHECK_OUT",data:existingAttendance});
    }
    else{
      return res.status(400).json({ error: "You have already checked out for today" });
    }
  }
  catch(err){
    return res.status(500).json({error:"Failed to clock in or out"})
  }
}


export const getAttendance = async (req, res) => {
  try{
    const session=req.session;
    const employee=await Employee.findOne({ userId: session.userId });

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    } 
    const limit = parseInt(req.query.limit) || 30; // Default limit to 30 if not 
    // provided
    const history = await Attendence.find({ employeeId: employee._id }).sort({ date: -1 }).limit(limit);

    return res.json({
      data: history,
      employee: {isDeleted:employee.isDeleted}
    })
  }
  catch(err){
    return res.status(500).json({error:"Failed to get attendance"})
  }
}
