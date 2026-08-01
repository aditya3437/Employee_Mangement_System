import mongoose from "mongoose";

const employeeSchema=new mongoose.Schema({
  email:{type:String,require:true,unique:true},
  password:{type:String,require:true},
  role:{type:String,enum:["ADMIN","EMPLOYEE"],default:"EMPLOYEE"},

},{timestamps:true})

const Employee= mongoose.models.Employee || mongoose.model("Employee",employeeSchema)

export default Employee