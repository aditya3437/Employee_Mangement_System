import "dotenv/config";
import bcrypt from "bcrypt";
import connectDB from "./config/db.js";
import User from "./model/User.js";

const TemporaryPassword = "admin@123";

async function registerAdmin() {
  try {
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;

    if (!ADMIN_EMAIL) {
      console.error("ADMIN_EMAIL is not defined in the environment variables.");
      process.exit(1);
    }

    await connectDB();

    const existingAdmin = await User.findOne({ email: ADMIN_EMAIL });

    if (existingAdmin) {
      console.log("Admin already exists:", existingAdmin.role);
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(TemporaryPassword, 10);

    const admin = await User.create({
      email: ADMIN_EMAIL,
      password: hashedPassword,
      role: "ADMIN",
    });

    console.log("Admin registered successfully.");
    console.log("Admin:", admin);
    console.log("Temporary password:", TemporaryPassword);

    process.exit(0);
  } catch (err) {
    console.error("Error registering admin:", err);
    process.exit(1);
  }
}

registerAdmin();