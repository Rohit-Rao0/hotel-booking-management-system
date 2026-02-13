const router = require("express").Router();
const protect = require("../middleware/authMiddleware");
const User = require("../models/User");

// UPDATE PROFILE
router.put("/profile", protect, async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { name: req.body.name, email: req.body.email },
    { new: true }
  );
  res.json(user);
});

module.exports = router;
