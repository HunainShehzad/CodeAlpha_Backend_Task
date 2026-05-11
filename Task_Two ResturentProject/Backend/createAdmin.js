const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

// ✅ correct env variable
mongoose.connect(process.env.CREATE_ADMIN)
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

const createAdmin = async () => {
  try {
    // check if admin already exists
    const existing = await User.findOne({ username: "admin" });
    if (existing) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = new User({
      username: "admin",
      password: hashedPassword
    });

    await admin.save();

    console.log("Admin created ✅");
    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();