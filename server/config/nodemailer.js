import { createTransport } from "nodemailer";

// Create a transporter using SMTP
const transporter = createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendEmail=async ({to,subject,body})=>{
  const response=await transporter.sendMail({
    from: process.env.SENDER_EMAIL,
    to,
    subject,
    html:body
  })
  return response;
}

export default sendEmail
