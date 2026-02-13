const express = require("express");
const router = express.Router();

const { getAllUsers, getAllBookings } = require("../controllers/adminController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// ONLY SUPERADMIN
router.get("/users", auth, role(["superadmin"]), getAllUsers);
router.get("/bookings", auth, role(["superadmin"]), getAllBookings);

module.exports = router;
