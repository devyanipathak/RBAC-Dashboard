const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["admin", "student"],
    default: "student",
  },
  isVerified: { type: Boolean, default: true }, // for bonus
});

module.exports = mongoose.model("User", userSchema);
