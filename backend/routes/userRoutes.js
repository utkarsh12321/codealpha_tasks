const express = require("express");
const router = express.Router();

const User = require("../models/User");

router.put("/follow/:id", async(req,res)=>{

  const user =
    await User.findById(req.params.id);

  const currentUser =
    await User.findById(req.body.userId);

  if(
    !user.followers.includes(req.body.userId)
  ){

    user.followers.push(req.body.userId);

    currentUser.following.push(user._id);

    await user.save();
    await currentUser.save();
  }

  res.json({
    message:"Followed"
  });

});

module.exports = router;