import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    college: {
      type: String,
      required: true,
      trim: true
    },
    address: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true
    },

    //OTP Based Verification 

    otp:{
      type: String,
    },

    otpExpires: {
      type: Date,
    },

    isVerified:{
      type: Boolean,
      default: false
    }

  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
