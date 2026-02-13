const User = require("../models/User");
const Booking = require("../models/Booking");


// ===== GET ALL USERS =====
exports.getAllUsers = async (req,res)=>{
  try{
    const users = await User.find().select("-password");
    res.json(users);
  }catch(err){
    res.status(500).json({message:err.message});
  }
};


// ===== GET ALL BOOKINGS =====
exports.getAllBookings = async (req,res)=>{
  try{
    const bookings = await Booking.find()
      .populate("user","name email role")
      .populate("hotel","name location");

    res.json(bookings);
  }catch(err){
    res.status(500).json({message:err.message});
  }
};
