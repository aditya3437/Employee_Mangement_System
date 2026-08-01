import mongoose from "mongoose";

const attendenceSchema=new mongoose.Schema({
  employeeId:{type:mongoose.Schema.Types.ObjectId,required:true,ref:"Employee"},
  date:{type:Date,required:true},
  checkIn:{type:Date,required:true},
  checkOut:{type:Date,required:true},
  status:{type:String,enum:["PRESENT","ABSENT","LATE"],default:"PRESENT"}, 
  workingHours:{type:Number,default:null},
  dayType:{type:String,enum:["Full Day","Three Quarter Day","Short Day","Half Day"],default:null},
},{timestamps:true})

attendenceSchema.index({ employeeId: 1, date: 1 }, { unique: true });

const Attendence= mongoose.models.attendence || mongoose.model("Attendence",attendenceSchema)

export default Attendence