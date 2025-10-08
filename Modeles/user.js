const mongoose=require('mongoose');

const userSchema=new mongoose.Schema({
  Name:{
  type:String,
    required:true,
    unique:true
  }
  ,
  city:{
    type:String,
    required:true,
    unique:true
  },
  contact:{
    type:String,
    required:true,
    // enum:["mobile","media_url"],
    // default:"mobile"
  }
})
const User=mongoose.model('Username',userSchema);

module.exports=User;