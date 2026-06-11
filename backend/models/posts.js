const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({

  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  username:String,

  content:String,

  likes:[
    {
      type:mongoose.Schema.Types.ObjectId,
      ref:"User"
    }
  ],

  comments:[
    {
      username:String,
      text:String
    }
  ]

},
{
  timestamps:true
});

module.exports = mongoose.model("Post", PostSchema);