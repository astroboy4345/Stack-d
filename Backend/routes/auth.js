import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import sendEmail from "../utils/sendEmail.js";

const router = express.Router();


router.post("/verify-email",async (req,res)=>{
  const {email} = req.body;

  if(!email){
    return res.status(400).json({message: "Email is required"});
  }

  try {
    const user = await User.findOne({email});

    if(!user){
      return res.status(404).json({message: "User not found"});
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    await sendEmail(user.email, "Verify your email", `<h2>Your OTP is: ${otp}</h2>`);

    return res.status(200).json({message: "OTP sent to email"});

  } catch (error) {
    console.error(error);
    return res.status(500).json({message: "Internal server error"});
  }
});

router.post("/verify-otp-password",async (req,res)=>{
  const {otp,email} = req.body;

  if(!otp || !email){
    return res.status(400).json({message: "OTP and email are required"});
  }

  try {
    const user = await User.findOne({email});

    if(!user){
      return res.status(404).json({message: "User not found"});
    }

    if(user.otp !== otp){
      return res.status(400).json({message: "Invalid OTP"});
    }

    if(user.otpExpires < Date.now()){
      return res.status(400).json({message: "OTP expired"});
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    return res.status(200).json({message: "Email verified successfully"});

  } catch (error) {
    console.error(error);
    return res.status(500).json({message: "Internal server error"});
  }
});


router.post("/reset-password",async (req,res)=>{
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({message: "Email and password are required"});
    }

    try {
        const user = await User.findOne({email});
        if(!user){
          return res.status(404).json({message: "User not found"});
        }
        
        const hashedPassword = await bcrypt.hash(password,10);

        user.password = hashedPassword;
        await user.save();

        return res.status(200).json({message: "Password reset successfully"});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Internal server error"});
    }
})


router.post("/login", async (req,res)=>{
    const {email, password} = req.body;

    if(!email || !password){
      return res.status(400).json({
        message: "Email and password are required"
      })
    }

    try {
      
       const user = await User.findOne({email});
       if(!user){
         return res.status(401).json({
            message: "Invalid emailId"
         })
       }else{
         if(!user.isVerified){
           return res.status(401).json({
             message: "Email not verified"
           })
         }
         const isMatch = await bcrypt.compare(password,user.password);
         if(isMatch){
            return res.status(200).json({
              message: "Login successful"
            })
         }else{
            return res.status(401).json({
               message: "Invalid password"
            })
         }
       }

    } catch (error) {
       console.error(error);
       return res.status(500).json({
          message: "Internal server error"
       });
    }

})


router.post("/signup", async (req, res) => {
  const { name, college, address, email, password } = req.body;


  if (!name || !college || !address || !email || !password) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser.isVerified) {
      return res.status(409).json({
        message: "User already exists"
      });
    }


    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const user = await User.create({
      name,
      college,
      address,
      email,
      password: hashedPassword,
      otp,
      otpExpires: Date.now() + 10 * 60 * 1000, // 10 minutes 
      isVerified: false
    });


    await sendEmail(user.email, "Verify your email", `<h2>Your OTP is: ${otp}</h2>`);

    res.status(201).json({
      message: "Please verify your email."
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
});


router.post("/verify-email", async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP are required" });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.isVerified) return res.status(400).json({ message: "User already verified" });
    if (user.otpExpires < Date.now()) return res.status(400).json({ message: "OTP has expired" });
    if (user.otp !== otp) return res.status(400).json({ message: "Invalid OTP" });

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    return res.status(200).json({ message: "Email verified successfully" });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
