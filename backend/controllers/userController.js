const User = require("../models/User");


// GET PROFILE
exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  res.json(user);
};


// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
  const { name, email } = req.body;

  await User.findByIdAndUpdate(req.user._id, {
    name,
    email
  });

  res.json({ message: "Profile updated successfully" });
};
