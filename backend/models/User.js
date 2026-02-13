const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
 name:String,
 email:{type:String,unique:true},
 password:String,
 role:{
  type:String,
  enum:["superadmin","manager","receptionist","waiter","cook","user"],
  default:"user"
 }
},{timestamps:true});

module.exports = mongoose.model("User",userSchema);
