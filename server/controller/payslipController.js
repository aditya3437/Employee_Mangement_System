import Employee from "../model/Employee.js";
import PaySlip from "../model/PaySlip.js";

export const createPaySlip = async (req, res) => {
  try{
  const {employeeId, month, year, basicSalary, allowances, deductions} = req.body;
  if(!employeeId || !month || !year || !basicSalary) {
    return res.status(400).json({error: "Missing required fields"});
  }
  const netSalary=Number(basicSalary) + Number(allowances || 0) - Number(deductions || 0);
  const paySlip=await PaySlip.create({
    employeeId, 
    month:Number(month), 
    year:Number(year), 
    basicSalary:Number(basicSalary), 
    allowances:Number(allowances || 0), 
    deductions:Number(deductions || 0), 
    netSalary,

  });
  return res.json({success:true, data: paySlip});
  }
  catch (error) {
    console.error("Error creating payslip:", error);
    return res.status(500).json({error:"Internal server error"});
  }


}

export const getPaySlip = async (req, res) => {
  try{
    const session = req.session;
    const isAdmin=session.role==="ADMIN";

    if(isAdmin){
      const paySlips=await PaySlip.find().populate('employeeId').sort({createdAt:-1});
      const data=paySlips.map(payslip=>{
        const obj=payslip.toObject();
        return{
          ...obj,
          id:obj._id.toString(),
          employee:obj.employeeId,
          employeeId:obj.employeeId._id?.toString(),
        }
      });
      return res.json({success:true,data:data});
    }
    else{
      const employee=await Employee.findOne({userId: session.userId});
      if(!employee){
        return res.status(404).json({message: "Employee not found"});
      }
      const paySlips=await PaySlip.find({employeeId: employee._id}).populate('employeeId').sort({createdAt:-1});
      return res.json({success:true,data:paySlips});
    }

  }
  catch (error) {
    console.error("Error fetching payslip:", error);
    return res.status(500).json({error:"Internal server error"});
  }
}

export const getPaySlipById = async (req, res) => {
  try{
    const {id} = req.params;
    const paySlip=await PaySlip.findById(id).populate('employeeId').lean();
    if(!paySlip){
      return res.status(404).json({error:"Payslip not found"});
    }
    const result = {
      ...paySlip,
      id: paySlip._id.toString(),
      employee: paySlip.employeeId,
      employeeId: paySlip.employeeId._id?.toString(),
    };
    return res.json({success:true, data: result});
  }
  catch (error) {
    console.error("Error fetching payslip by id:", error);
    return res.status(500).json({error:"Internal server error"});
  }
}
