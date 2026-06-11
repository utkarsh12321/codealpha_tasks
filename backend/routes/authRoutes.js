const express = require("express");
const router = express.Router();

const User = require("../models/User");
const bcrypt = require("bcryptjs");

router.post("/register", async(req,res)=>{

  try{

    const hashedPassword =
      await bcrypt.hash(req.body.password,10);

    const user = new User({
      username:req.body.username,
      email:req.body.email,
      password:hashedPassword
    });

    await user.save();

    res.json({
      message:"User Registered"
    });

  }catch(err){
    res.status(500).json(err);
  }

});

router.post("/login", async(req,res)=>{

  try{

    const user =
      await User.findOne({email:req.body.email});

    if(!user){
      return res.json({
        message:"User Not Found"
      });
    }

    const validPassword =
      await bcrypt.compare(
        req.body.password,
        user.password
      );

    if(!validPassword){
      return res.json({
        message:"Wrong Password"
      });
    }

    res.json({
      message:"Login Success",
      user
    });

  }catch(err){
    res.status(500).json(err);
  }

});

module.exports = router;