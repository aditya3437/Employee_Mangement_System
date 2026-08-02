import { Inngest } from "inngest";
import Attendence from "../model/Attendence.js";
import Employee from "../model/Employee.js";
import LeaveApplication from "../model/LeaveApplication.js";
import sendEmail from "../config/nodemailer.js";


export const inngest = new Inngest({ id: "fullstack12-ems" });

const autoCheckOut = inngest.createFunction(
  { id: "auto-check-out" ,triggers: [{ event: "employee/check-out" }]},
  async ({ event, step }) => {
    const {employeeId,attendanceId}=event.data;

    await step.sleepUntil("wait-for-the-9-hours",new Date(new Date().getTime() + 9 * 60 * 60 * 1000))

    let attendance=await Attendence.findById(attendanceId)

    if(!attendance.checkOut){
      const employee=await Employee.findById(employeeId)

      await step.sleepUntil("wait-for-the-1-hours",new Date(new Date().getTime() + 60 * 60 * 1000))

      attendance=await Attendence.findById(attendanceId)
      if(!attendance?.checkOut){
        attendance.checkOut=new Date(new Date(attendance.checkIn).getTime() + 4 * 60 * 60 * 1000);
        attendance.workingHours=4;
        attendance.dayType="Half Day";
        attendance.status="LATE";
        await attendance.save();
      }
    }
   
  },
);

const leaveApplicationReminder = inngest.createFunction(
  { id: "leave-application-reminder",triggers: [{event:"leave/pending" }]},
  async ({ event, step }) => {
    const {leaveApplicationId} = event.data;

    await step.sleepUntil("wait-for-the-24-hours",new Date(new Date().getTime() + 24 * 60 * 60 * 1000))

    const leaveApplication=await LeaveApplication.findById(leaveApplicationId)

    if(leaveApplication?.status==="Pending"){
      
      const employee=await Employee.findById(leaveApplication.employeeId)
      const adminEmail = process.env.ADMIN_EMAIL || process.env.SENDER_EMAIL;

      if(adminEmail){
        await sendEmail({
          to:adminEmail,
          subject:"Pending leave application reminder",
          body:`
            <p>A leave application is still pending approval.</p>
            <p><strong>Employee:</strong> ${employee?.firstName || ""} ${employee?.lastName || ""}</p>
            <p><strong>Leave type:</strong> ${leaveApplication.type}</p>
            <p><strong>Dates:</strong> ${leaveApplication.startDate.toDateString()} - ${leaveApplication.endDate.toDateString()}</p>
            <p><strong>Reason:</strong> ${leaveApplication.reason}</p>
          `
        })
      }
    }
  }
);

const attendanceReminderCron = inngest.createFunction(
  { id: "attendance-reminder-cron",triggers: [{cron:"0 0 6 * * *" }]},
  async ({ event, step }) => {
    const today=await step.run("get-today-date",()=>{
      const startUTC=new Date(new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }) + "T00:00:00+05:30");
      const endUTC=new Date(new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }) + "T23:59:59+05:30");
      return {startUTC:startUTC.toISOString(),endUTC:endUTC.toISOString()}

    })

    const activeEmployees=await step.run("get-active-employees",async()=>{
      const employee= await Employee.find({
        isDeleted:false,
        employementStatus:"ACTIVE"
      }).lean();
      return employee.map((e)=>({_id:e._id.toString(),
        firstName:e.firstName,lastName:e.lastName,email:e.email,department:e.department
      }))
    })

    const onLeaveIds=await step.run("get-on-leave-ids",async ()=>{
      const leaves=await LeaveApplication.find({
        status:"Approved",
        startDate:{$lte:new Date(today.endUTC)},
        endDate:{$gte:new Date(today.startUTC)}
      }).lean()

      return leaves.map((l)=>l.employeeId.toString())
    })

    const checkedInIds=await step.run("get-checked-in-ids",async ()=>{
      const attendances=await Attendence.find({
        date:{$lte:new Date(today.endUTC),$gte:new Date(today.startUTC)},
      }).lean()

      return attendances.map((a)=>a.employeeId.toString())
    })

    const absentEmployee = activeEmployees.filter((emp)=> !onLeaveIds.includes(emp._id) && !checkedInIds.includes(emp._id))
    

    if(absentEmployee.length > 0){
      await step.run("send-reminder-emails",async ()=>{
        const emailPromises=absentEmployee.map((emp)=>
          sendEmail({
            to:emp.email,
            subject:"Attendance check-in reminder",
            body:`
              <p>Hi ${emp.firstName},</p>
              <p>Our records show that you have not checked in for attendance today.</p>
              <p>If you are working today, please check in as soon as possible.</p>
            `
          })
        )

        await Promise.all(emailPromises)
        return {sent:emailPromises.length}
      })
    }

    return {
      totalActive:activeEmployees.length,onLeave:onLeaveIds.length,checkedIn:checkedInIds.length,absent:absentEmployee.length
    }


  }

);

export const functions = [autoCheckOut, leaveApplicationReminder, attendanceReminderCron];
