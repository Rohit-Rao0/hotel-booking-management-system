const express = require("express");
const router = express.Router();

const { adminStats } = require("../controllers/dashboardController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// ONLY SUPERADMIN
router.get("/", auth, role(["superadmin"]), adminStats);

module.exports = router;
