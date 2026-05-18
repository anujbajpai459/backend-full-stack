const express=require("express");
const router =express.Router();
const bcrypt = require("bcrypt");
const jwt =require("jsonwebtoken");
const User =require("../models/User");
const Register =require("../middleware/Register");
const Login =require("../middleware/Login");
const profile =require("../middleware/Profile");

 router.post("/register",Register,async(req,res)=>{
  try{
    const{
      name,
      email,
      password
    }=req.body;
    const hashedPassword= await bcrypt.hash(password,10);
    const newUser = new User({
      name,
      email,
      password:hashedPassword,
    });
    await newUser.save();
    res.status(201).json({
      message:"user Register successfully",
    });
  }catch(error){
    res.status(500).json({
      message:"error"
    });
  }
 });
 router.post(
  "/login",
  Login,
  (req, res) => {

    res.status(200).json({
      message: "Login Success",
      user: req.user,
    });

});
router.get("/profile",profile,async(req,res)=>{
 try{

  const user = await User.findById(req.user.id).select("-password");
   res.status(200).json(user);
 }
 catch(error){
res.status(500).json({message:"error"});
 }
});
 module.exports= router;
