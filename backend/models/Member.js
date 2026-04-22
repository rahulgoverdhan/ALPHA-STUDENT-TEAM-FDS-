const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    role: {
      type: String,
      required: [true, "Role is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    details: {
      type: String,
      default: "",
      trim: true,
    },
    image: {
      type: String,
      required: [true, "Profile image is required"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Member", memberSchema);
